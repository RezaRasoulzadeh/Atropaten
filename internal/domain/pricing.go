package domain

import (
	"fmt"
	"math/big"
	"sort"
	"strings"
)

// ResolvedParameter is the canonical, validated value used by the pricing engine.
// Value remains textual so booleans, choices, and material IDs do not lose meaning.
type ResolvedParameter struct {
	Key                string
	Type               ParameterType
	Value              string
	Quantity           Quantity
	MaterialID         string
	MachineID          string
	PredefinedKey      string
	DynamicMachineRate bool
}

type PricingInput struct {
	BatchQuantity            Quantity
	Service                  Service
	Parameters               map[string]ResolvedParameter
	Materials                map[string]Material
	Machines                 map[string]Machine
	ServiceCosts             map[string]int64
	ManualCosts              map[string]int64
	SellingPriceOverrideRial *int64
	MonetaryRoundingStepRial int64
}

type PricingComponentResult struct {
	ID            string
	Name          string
	Type          CostComponentType
	ReferenceID   string
	MaterialID    string
	ParameterKey  string
	Enabled       bool
	UsageQuantity Quantity
	RateRial      int64
	Percentage    Quantity
	AmountRial    int64
	Explanation   string
}

type PricingResult struct {
	ServiceID                   string
	ServiceName                 string
	Parameters                  []ResolvedParameter
	Components                  []PricingComponentResult
	EstimatedCostRial           int64
	SuggestedSellingPriceRial   int64
	EffectiveSellingPriceRial   int64
	ProfitRial                  int64
	MarginPercentage            Quantity
	Warnings                    []string
	BelowCost                   bool
	PrintedAreaSellingPriceRial int64
	WasteAreaSellingPriceRial   int64
}

// EvaluatePricing evaluates the persisted definition in display order. All
// fractional work uses integers and big.Int. Component arithmetic remains
// exact until the configured calculation boundary; the calculated aggregate
// cost and selling prices are rounded up consistently at that boundary.
func EvaluatePricing(input PricingInput) (PricingResult, error) {
	if err := input.Service.Validate(); err != nil {
		return PricingResult{}, err
	}
	parameters := make([]ResolvedParameter, 0, len(input.Parameters))
	for _, parameter := range input.Parameters {
		parameters = append(parameters, parameter)
	}
	sort.SliceStable(parameters, func(left, right int) bool { return parameters[left].Key < parameters[right].Key })
	result := PricingResult{ServiceID: input.Service.ID, ServiceName: input.Service.Name, Parameters: parameters, Warnings: []string{}}
	manualComponents := make(map[string]bool)
	components := collapseGroupedMaterialComponents(input.Service)
	for _, component := range components {
		if component.Type == CostManual {
			manualComponents[component.ID] = true
		}
	}
	for id, amount := range input.ManualCosts {
		if !manualComponents[id] {
			return PricingResult{}, fmt.Errorf("manual cost %q does not reference a manual component", id)
		}
		if amount < 0 {
			return PricingResult{}, fmt.Errorf("manual cost %q cannot be negative", id)
		}
	}
	var total int64
	for _, component := range components {
		item := PricingComponentResult{ID: component.ID, Name: component.Name, Type: component.Type, ReferenceID: component.ReferenceID, ParameterKey: component.ParameterKey, Enabled: component.Enabled, UsageQuantity: component.UsageQuantity, RateRial: component.RateRial, Percentage: component.Percentage}
		if !component.Enabled {
			item.Explanation = "Disabled component"
			result.Components = append(result.Components, item)
			continue
		}
		var amount int64
		var err error
		switch component.Type {
		case CostOverhead, CostWaste:
			amount, err = percentageAmount(total, component.Percentage)
			item.Explanation = fmt.Sprintf("%s of accumulated cost before this component", component.Percentage.String())
		default:
			var usage Quantity
			if (component.Type == CostMaterial || component.Type == CostMachine) && component.UsageMode == UsageParameter && component.ReferenceID == "" {
				usage, err = quantityProduct(component.UsageQuantity, component.Multiplier)
			} else {
				usage, err = componentUsage(component, input.Parameters)
			}
			if err != nil {
				return PricingResult{}, err
			}
			if input.BatchQuantity > 0 && component.Type != CostFixed && component.Type != CostManual && !(component.UsageMode == UsageParameter && input.Service.FinishedSize != nil && component.ParameterKey == input.Service.FinishedSize.QuantityParameterKey) {
				usage, err = quantityProduct(usage, input.BatchQuantity)
				if err != nil {
					return PricingResult{}, err
				}
			}
			item.UsageQuantity = usage
			switch component.Type {
			case CostMaterial:
				materialID := component.ReferenceID
				if component.UsageMode == UsageParameter && component.ReferenceID == "" {
					parameter, exists := input.Parameters[component.ParameterKey]
					if !exists || parameter.MaterialID == "" {
						return PricingResult{}, fmt.Errorf("component %q: material parameter %q has no selected material", component.Name, component.ParameterKey)
					}
					materialID = parameter.MaterialID
				}
				material, exists := input.Materials[materialID]
				if !exists {
					return PricingResult{}, fmt.Errorf("component %q: material %q not found", component.Name, materialID)
				}
				_, layoutSupported := ConsumptionStrategyForMaterialKind(material.Kind)
				if layoutSupported && input.Service.FinishedSize != nil && input.Service.FinishedSize.QuantityParameterKey != "" {
					usage, err = CalculateMaterialConsumption(material, input.Service, input.Parameters)
					if err != nil {
						return PricingResult{}, fmt.Errorf("component %q: material consumption: %w", component.Name, err)
					}
					item.UsageQuantity = usage
				}
				materialUnitCost := material.HighestPurchaseUnitCostRial
				item.MaterialID = materialID
				costBasis := "highest posted purchase unit cost"
				if materialUnitCost <= 0 {
					materialUnitCost = material.AverageUnitCostRial
					costBasis = "opening/average unit cost"
				}
				amount, err = scaledMoney(usage, materialUnitCost)
				item.RateRial = materialUnitCost
				item.Explanation = fmt.Sprintf("%s × %d Rial %s", usage.String(), materialUnitCost, costBasis)
			case CostMachine:
				machineID := component.ReferenceID
				if component.UsageMode == UsageParameter && component.ReferenceID == "" {
					parameter, exists := input.Parameters[component.ParameterKey]
					if !exists || parameter.MachineID == "" {
						return PricingResult{}, fmt.Errorf("component %q: machine parameter %q has no selected machine", component.Name, component.ParameterKey)
					}
					machineID = parameter.MachineID
				}
				machine, exists := input.Machines[machineID]
				if !exists {
					return PricingResult{}, fmt.Errorf("component %q: machine %q not found", component.Name, component.ReferenceID)
				}
				rate, rateExists := machineRateFor(machine, component, input.Parameters)
				if !rateExists {
					return PricingResult{}, fmt.Errorf("component %q: machine rate is not configured for the selected option", component.Name)
				}
				layoutBasis := component.RateBasis
				// A machine profile can define its own roll/sheet charging basis.
				// For layout-enabled services that basis is authoritative when the
				// service component has no explicit override.
				if layoutBasis == "" && input.Service.FinishedSize != nil && input.Service.FinishedSize.QuantityParameterKey != "" {
					if rate.RateBasis == RatePerMeter || rate.RateBasis == RatePerSquareMeter {
						layoutBasis = rate.RateBasis
					}
				}
				if layoutBasis == RatePerMeter || layoutBasis == RatePerSquareMeter || layoutBasis == "sheet" {
					if rate.RateBasis != RatePerUnit && rate.RateBasis != layoutBasis {
						return PricingResult{}, fmt.Errorf("component %q: layout basis %q does not match machine profile basis %q", component.Name, layoutBasis, rate.RateBasis)
					}
					var layout *PrintLayout
					for _, stock := range input.Materials {
						if _, ok := ConsumptionStrategyForMaterialKind(stock.Kind); !ok {
							continue
						}
						if layout != nil {
							return PricingResult{}, fmt.Errorf("machine layout rate requires exactly one layout material")
						}
						plan, e := CalculatePrintLayout(stock, input.Service, input.Parameters)
						if e != nil {
							return PricingResult{}, e
						}
						layout = &plan
					}
					if layout == nil {
						return PricingResult{}, fmt.Errorf("machine layout rate requires a material layout")
					}
					switch layoutBasis {
					case "sheet":
						usage, err = ParseQuantity(layout.Sheets)
					case RatePerSquareMeter:
						area := layout.AreaM2
						if layout.Kind == string(MaterialKindRollMedia) || layout.Kind == string(MaterialKindFabric) {
							area = layout.PrintedAreaM2
						}
						usage, err = ParseQuantity(area)
					case "meter":
						var length Quantity
						length, err = ParseQuantity(layout.LengthMM)
						if err == nil {
							usage, err = rollQuantity(length, QuantityScale, "meter")
						}
					}
					if err != nil || usage <= 0 {
						return PricingResult{}, fmt.Errorf("machine rate basis does not match material layout")
					}
					item.UsageQuantity = usage
				}
				amount, err = scaledMoney(usage, rate.RateRial)
				item.RateRial = rate.RateRial
				basis := rate.RateBasis
				if layoutBasis != "" {
					basis = layoutBasis
				}
				item.Explanation = fmt.Sprintf("%s × %d Rial %s rate (%s)", usage.String(), rate.RateRial, basis, rate.Name)
				if input.BatchQuantity > 0 && rate.SetupCostRial > 0 && err == nil {
					amount, err = addMoney(amount, rate.SetupCostRial)
					item.Explanation += fmt.Sprintf(" + %d Rial batch setup", rate.SetupCostRial)
				}
			case CostService:
				serviceCost, exists := input.ServiceCosts[component.ReferenceID]
				if !exists {
					return PricingResult{}, fmt.Errorf("component %q: service %q cost is not available", component.Name, component.ReferenceID)
				}
				amount, err = scaledMoney(usage, serviceCost)
				item.RateRial = serviceCost
				item.Explanation = fmt.Sprintf("%s × %d Rial service cost", usage.String(), serviceCost)
			case CostLabor, CostOutsourced, CostFixed:
				amount, err = scaledMoney(usage, component.RateRial)
				item.Explanation = fmt.Sprintf("%s × %d Rial rate", usage.String(), component.RateRial)
			case CostManual:
				amount = component.RateRial
				if manual, exists := input.ManualCosts[component.ID]; exists {
					amount = manual
				}
				if amount == 0 {
					result.Warnings = append(result.Warnings, fmt.Sprintf("Manual component %q has no entered amount", component.Name))
				}
				item.Explanation = "Manual amount"
			default:
				return PricingResult{}, fmt.Errorf("component %q: unsupported type %q", component.Name, component.Type)
			}
		}
		if err != nil {
			return PricingResult{}, fmt.Errorf("component %q: %w", component.Name, err)
		}
		item.AmountRial = amount
		total, err = addMoney(total, amount)
		if err != nil {
			return PricingResult{}, err
		}
		result.Components = append(result.Components, item)
	}
	roundedCost, roundErr := RoundCalculatedMoney(total, input.MonetaryRoundingStepRial)
	if roundErr != nil {
		return PricingResult{}, roundErr
	}
	calculatedCost := roundedCost
	total = roundedCost
	result.EstimatedCostRial = total
	suggested, warnings, err := suggestedPrice(input.Service.PricingRule, input.Service, input.Parameters, calculatedCost)
	if err != nil {
		return PricingResult{}, err
	}
	if input.Service.PricingRule != nil && input.Service.PricingRule.Type == PricingRollArea {
		var selected *Material
		parameterKeys := make([]string, 0, len(input.Parameters))
		for key := range input.Parameters {
			parameterKeys = append(parameterKeys, key)
		}
		sort.Strings(parameterKeys)
		for _, key := range parameterKeys {
			parameter := input.Parameters[key]
			if parameter.MaterialID == "" {
				continue
			}
			material, ok := input.Materials[parameter.MaterialID]
			if ok && (material.Kind == MaterialKindRollMedia || material.Kind == MaterialKindFabric) {
				if selected != nil {
					return PricingResult{}, fmt.Errorf("roll-area pricing requires exactly one selected roll material")
				}
				copy := material
				selected = &copy
			}
		}
		if selected == nil {
			return PricingResult{}, fmt.Errorf("roll-area pricing requires a selected roll material")
		}
		layout, e := CalculatePrintLayout(*selected, input.Service, input.Parameters)
		if e != nil {
			return PricingResult{}, e
		}
		printedArea, e := ParseQuantity(layout.PrintedAreaM2)
		if e != nil {
			return PricingResult{}, e
		}
		wasteArea, e := ParseQuantity(layout.WasteAreaM2)
		if e != nil {
			return PricingResult{}, e
		}
		result.PrintedAreaSellingPriceRial, e = scaledMoneyCeil(printedArea, input.Service.PricingRule.PrintedAreaRateRial)
		if e != nil {
			return PricingResult{}, e
		}
		result.WasteAreaSellingPriceRial, e = scaledMoneyCeil(wasteArea, input.Service.PricingRule.WasteAreaRateRial)
		if e != nil {
			return PricingResult{}, e
		}
		suggested, e = addMoney(result.PrintedAreaSellingPriceRial, result.WasteAreaSellingPriceRial)
		if e != nil {
			return PricingResult{}, e
		}
	}
	step := EffectiveMonetaryRoundingStep(input.MonetaryRoundingStepRial)
	suggested, err = MulQuantitySellingPriceRialWithStep(QuantityScale, suggested, step)
	if err != nil {
		return PricingResult{}, err
	}
	result.SuggestedSellingPriceRial = suggested
	result.Warnings = append(result.Warnings, warnings...)
	result.EffectiveSellingPriceRial = suggested
	if input.SellingPriceOverrideRial != nil {
		if *input.SellingPriceOverrideRial < 0 {
			return PricingResult{}, fmt.Errorf("selling price override cannot be negative")
		}
		// An explicitly entered selling-price override is authoritative at the
		// service boundary. Quantity-based order totals still round once when
		// their product is calculated.
		result.EffectiveSellingPriceRial = *input.SellingPriceOverrideRial
	}
	result.ProfitRial, err = subtractMoney(result.EffectiveSellingPriceRial, total)
	if err != nil {
		return PricingResult{}, err
	}
	if result.EffectiveSellingPriceRial > 0 {
		result.MarginPercentage, err = ratioQuantity(result.ProfitRial, result.EffectiveSellingPriceRial, 100)
		if err != nil {
			return PricingResult{}, err
		}
	} else {
		result.Warnings = append(result.Warnings, "Selling price is zero; margin cannot be calculated")
	}
	result.BelowCost = result.EffectiveSellingPriceRial < total
	if result.BelowCost {
		result.Warnings = append(result.Warnings, "Selling price is below estimated cost")
	}
	return result, nil
}

func collapseGroupedMaterialComponents(service Service) []ServiceCostComponent {
	groupedKeys := make(map[string]struct{})
	for _, parameter := range service.Parameters {
		if parameter.MaterialSource != nil && !parameter.MaterialSource.SelectMaterial {
			groupedKeys[parameter.Key] = struct{}{}
		}
	}
	if len(groupedKeys) == 0 {
		return service.Components
	}
	keepIndex := -1
	for index, component := range service.Components {
		if component.Type == CostMaterial && component.UsageMode == UsageParameter {
			if _, grouped := groupedKeys[component.ParameterKey]; grouped && (keepIndex < 0 || (!service.Components[keepIndex].Enabled && component.Enabled)) {
				keepIndex = index
			}
		}
	}
	if keepIndex < 0 {
		for index, component := range service.Components {
			if component.Type == CostMaterial && component.UsageMode == UsageParameter {
				keepIndex = index
				break
			}
		}
	}
	if keepIndex < 0 {
		for index, component := range service.Components {
			if component.Type == CostMaterial {
				keepIndex = index
				break
			}
		}
	}
	if keepIndex < 0 {
		return service.Components
	}
	result := make([]ServiceCostComponent, 0, len(service.Components))
	for index, component := range service.Components {
		if component.Type == CostMaterial && index != keepIndex {
			continue
		}
		result = append(result, component)
	}
	return result
}

func machineRateFor(machine Machine, component ServiceCostComponent, parameters map[string]ResolvedParameter) (MachineRate, bool) {
	if component.RateID != "" {
		return machine.Rate(component.RateID)
	}
	if component.RateParameterKey != "" {
		parameter, exists := parameters[component.RateParameterKey]
		if !exists || strings.TrimSpace(parameter.Value) == "" {
			return MachineRate{}, false
		}
		wanted := normalizeRateSelector(parameter.Value)
		for _, rate := range machine.Rates {
			if rate.Active && wanted != "" && (parameter.DynamicMachineRate || rate.SelectorPredefinedKey == "" || rate.SelectorPredefinedKey == parameter.PredefinedKey) && (wanted == normalizeRateSelector(rate.SelectorValue) || wanted == normalizeRateSelector(rate.Name) || wanted == normalizeRateSelector(rate.ID)) {
				return rate, true
			}
		}
		return MachineRate{}, false
	}
	return machine.Rate("")
}

func normalizeRateSelector(value string) string {
	return strings.ToLower(strings.Join(strings.Fields(strings.TrimSpace(value)), " "))
}

func componentUsage(component ServiceCostComponent, parameters map[string]ResolvedParameter) (Quantity, error) {
	base := component.UsageQuantity
	if base == 0 {
		base = Quantity(QuantityScale)
	}
	if component.UsageMode == UsageParameter {
		parameter, exists := parameters[component.ParameterKey]
		if !exists {
			return 0, fmt.Errorf("component %q: parameter %q is not resolved", component.Name, component.ParameterKey)
		}
		base = parameter.Quantity
	}
	return quantityProduct(base, component.Multiplier)
}

func quantityProduct(left, right Quantity) (Quantity, error) {
	value, err := roundBig(new(big.Int).Mul(big.NewInt(int64(left)), big.NewInt(int64(right))), big.NewInt(QuantityScale))
	if err != nil {
		return 0, err
	}
	return Quantity(value), nil
}

func scaledMoney(quantity Quantity, rate int64) (int64, error) {
	return roundBig(new(big.Int).Mul(big.NewInt(int64(quantity)), big.NewInt(rate)), big.NewInt(QuantityScale))
}

func scaledMoneyCeil(quantity Quantity, rate int64) (int64, error) {
	return ceilBig(new(big.Int).Mul(big.NewInt(int64(quantity)), big.NewInt(rate)), big.NewInt(QuantityScale))
}

// Calculated customer charges round upward in the configured monetary step.
// Round the exact quantity product once; stock arithmetic remains exact.
func MulQuantitySellingPriceRial(quantity Quantity, rate int64) (int64, error) {
	return MulQuantitySellingPriceRialWithStep(quantity, rate, DefaultMonetaryRoundingStepRial)
}

func MulQuantitySellingPriceRialWithStep(quantity Quantity, rate, stepRial int64) (int64, error) {
	if quantity < 0 || rate < 0 {
		return 0, fmt.Errorf("selling price and quantity cannot be negative")
	}
	n := new(big.Int).Mul(big.NewInt(int64(quantity)), big.NewInt(rate))
	units, err := ceilBig(n, big.NewInt(QuantityScale))
	if err != nil {
		return 0, err
	}
	return RoundMoneyUp(units, stepRial)
}

func percentageAmount(base int64, percentage Quantity) (int64, error) {
	denominator := big.NewInt(100 * QuantityScale)
	return roundBig(new(big.Int).Mul(big.NewInt(base), big.NewInt(int64(percentage))), denominator)
}

func percentageAmountCeil(base int64, percentage Quantity) (int64, error) {
	denominator := big.NewInt(100 * QuantityScale)
	return ceilBig(new(big.Int).Mul(big.NewInt(base), big.NewInt(int64(percentage))), denominator)
}

func suggestedPrice(rule *ServicePricingRule, service Service, parameters map[string]ResolvedParameter, cost int64) (int64, []string, error) {
	if rule == nil || rule.Type == PricingManual {
		return 0, []string{"No automatic selling-price rule is configured"}, nil
	}
	switch rule.Type {
	case PricingFixed:
		return rule.FixedPriceRial, nil, nil
	case PricingMarkup:
		markup, err := percentageAmountCeil(cost, rule.MarkupPercentage)
		if err != nil {
			return 0, nil, err
		}
		total, err := addMoney(cost, markup)
		return total, nil, err
	case PricingFixedMargin:
		total, err := addMoney(cost, rule.FixedMarginRial)
		return total, nil, err
	case PricingVariation:
		if len(rule.Variations) == 0 {
			selected := make(map[string]string, len(parameters))
			for key, parameter := range parameters {
				selected[key] = parameter.Value
			}
			variant, ok := service.ResolveMaterialVariant(selected)
			if !ok {
				return 0, nil, fmt.Errorf("selected pricing variation is not configured")
			}
			return variant.SellingPriceRial, nil, nil
		}
		variation, ok := resolvePricingVariation(rule.Variations, parameters)
		if !ok || !variation.Active {
			return 0, nil, fmt.Errorf("selected pricing variation is not configured")
		}
		return variation.PriceRial, nil, nil
	case PricingPerUnit:
		parameter, exists := parameters[rule.ParameterKey]
		if !exists {
			return 0, nil, fmt.Errorf("pricing rule parameter %q is not resolved", rule.ParameterKey)
		}
		price, err := scaledMoneyCeil(parameter.Quantity, rule.PerUnitRateRial)
		return price, nil, err
	case PricingRollArea:
		return 0, nil, nil
	case PricingTiers:
		parameter, exists := parameters[rule.ParameterKey]
		if !exists {
			return 0, nil, fmt.Errorf("pricing tier parameter %q is not resolved", rule.ParameterKey)
		}
		tiers := rule.Tiers
		if len(rule.Variations) > 0 {
			variation, ok := resolvePricingVariation(rule.Variations, parameters)
			if !ok || !variation.Active {
				return 0, nil, fmt.Errorf("selected pricing variation is not configured")
			}
			tiers = variation.Tiers
		}
		var selected *ServicePricingTier
		for index := range tiers {
			if parameter.Quantity >= tiers[index].MinimumQuantity {
				selected = &tiers[index]
			}
		}
		if selected == nil {
			return 0, []string{"No quantity tier matches the resolved quantity"}, nil
		}
		return selected.PriceRial, nil, nil
	default:
		return 0, nil, fmt.Errorf("unsupported pricing rule %q", rule.Type)
	}
}

func resolvePricingVariation(variations []ServicePricingVariation, parameters map[string]ResolvedParameter) (*ServicePricingVariation, bool) {
	for index := range variations {
		variation := &variations[index]
		matched := true
		for key, wanted := range variation.Values {
			parameter, exists := parameters[key]
			if !exists || parameter.Value != wanted {
				matched = false
				break
			}
		}
		if matched {
			return variation, true
		}
	}
	return nil, false
}

func ratioQuantity(numerator, denominator int64, multiplier int64) (Quantity, error) {
	n := new(big.Int).Mul(big.NewInt(numerator), big.NewInt(multiplier*QuantityScale))
	value, err := roundBig(n, big.NewInt(denominator))
	return Quantity(value), err
}

func roundBig(numerator, denominator *big.Int) (int64, error) {
	if denominator.Sign() <= 0 {
		return 0, fmt.Errorf("pricing denominator must be positive")
	}
	negative := numerator.Sign() < 0
	absolute := new(big.Int).Abs(numerator)
	quotient, remainder := new(big.Int), new(big.Int)
	quotient.QuoRem(absolute, denominator, remainder)
	if new(big.Int).Mul(remainder, big.NewInt(2)).Cmp(denominator) >= 0 {
		quotient.Add(quotient, big.NewInt(1))
	}
	if negative {
		quotient.Neg(quotient)
	}
	if !quotient.IsInt64() {
		return 0, fmt.Errorf("pricing result exceeds Rial range")
	}
	return quotient.Int64(), nil
}

func ceilBig(numerator, denominator *big.Int) (int64, error) {
	if denominator.Sign() <= 0 {
		return 0, fmt.Errorf("pricing denominator must be positive")
	}
	quotient, remainder := new(big.Int), new(big.Int)
	quotient.QuoRem(numerator, denominator, remainder)
	if numerator.Sign() > 0 && remainder.Sign() != 0 {
		quotient.Add(quotient, big.NewInt(1))
	}
	if !quotient.IsInt64() {
		return 0, fmt.Errorf("pricing result exceeds Rial range")
	}
	return quotient.Int64(), nil
}

func addMoney(left, right int64) (int64, error) {
	return roundBig(new(big.Int).Add(big.NewInt(left), big.NewInt(right)), big.NewInt(1))
}

func subtractMoney(left, right int64) (int64, error) {
	return roundBig(new(big.Int).Sub(big.NewInt(left), big.NewInt(right)), big.NewInt(1))
}
