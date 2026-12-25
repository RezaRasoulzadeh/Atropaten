package application

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"strconv"
	"strings"
	"time"

	"Atropaten/internal/domain"
)

type ServiceRepository interface {
	ListServices(context.Context, bool) ([]domain.Service, error)
	GetService(context.Context, string) (domain.Service, error)
	SaveServiceDefinition(context.Context, domain.Service) error
}

type MaterialLookup interface {
	Get(context.Context, string) (domain.Material, error)
}

type MachineLookup interface {
	GetMachine(context.Context, string) (domain.Machine, error)
}

type ParameterInput struct {
	ID             string
	Key            string
	Label          string
	Type           string
	Required       bool
	DefaultValue   string
	Options        []string
	MinValue       *string
	MaxValue       *string
	Unit           string
	PredefinedKey  string
	MaterialSource *domain.MaterialParameterSource
}

type ServiceInput struct {
	Name                          string
	Code                          string
	Category                      string
	Description                   string
	ImagePath                     string
	DefaultUnit                   string
	DefaultPriority               string
	FulfillmentMode               string
	DefaultOutsourcedCostRial     int64
	DefaultOutsourcedShippingRial int64
	Parameters                    []ParameterInput
	Components                    []CostComponentInput
	PricingRule                   *PricingRuleInput
	FinishedSize                  *domain.ServiceFinishedSizeDefinition
	MaterialVariants              []domain.ServiceMaterialVariant
}

type CostComponentInput struct {
	ID               string
	Name             string
	Type             string
	ReferenceID      string
	UsageMode        string
	ParameterKey     string
	RateID           string
	RateParameterKey string
	UsageQuantity    string
	Multiplier       string
	RateRial         int64
	Percentage       string
	RateBasis        string
	Enabled          bool
	Notes            string
}

type PricingRuleInput struct {
	ID                  string
	Type                string
	FixedPriceRial      int64
	MarkupPercentage    string
	FixedMarginRial     int64
	PerUnitRateRial     int64
	PrintedAreaRateRial int64
	WasteAreaRateRial   int64
	ParameterKey        string
	Tiers               []PricingTierInput
	Variations          []PricingVariationInput
}

type PricingTierInput struct {
	Position        int
	MinimumQuantity string
	PriceRial       int64
}

type PricingVariationInput struct {
	ID        string
	Values    map[string]string
	PriceRial int64
	Tiers     []PricingTierInput
	Position  int
	Active    bool
}

type ParameterView struct {
	ID                string
	Key               string
	Label             string
	Type              string
	Required          bool
	Position          int
	DefaultValue      string
	Options           []string
	MinValue          *string
	MaxValue          *string
	Unit              string
	PredefinedKey     string
	PredefinedOptions []domain.PredefinedParameterOption
	MaterialSource    *domain.MaterialParameterSource
	Active            bool
}

type ServiceView struct {
	ID                            string
	Name                          string
	Code                          string
	Category                      string
	Description                   string
	ImagePath                     string
	DefaultUnit                   string
	DefaultPriority               string
	FulfillmentMode               string
	DefaultOutsourcedCostRial     int64
	DefaultOutsourcedShippingRial int64
	Active                        bool
	CreatedAt                     string
	UpdatedAt                     string
	Parameters                    []ParameterView
	Components                    []CostComponentView
	PricingRule                   *PricingRuleView
	FinishedSize                  *domain.ServiceFinishedSizeDefinition
	MaterialVariants              []domain.ServiceMaterialVariant
}

type CostComponentView struct {
	ID               string
	Name             string
	Type             string
	ReferenceID      string
	UsageMode        string
	ParameterKey     string
	RateID           string
	RateParameterKey string
	UsageQuantity    string
	Multiplier       string
	RateRial         int64
	Percentage       string
	RateBasis        string
	Enabled          bool
	Position         int
	Notes            string
}

type PricingRuleView struct {
	ID                  string
	Type                string
	FixedPriceRial      int64
	MarkupPercentage    string
	FixedMarginRial     int64
	PerUnitRateRial     int64
	PrintedAreaRateRial int64
	WasteAreaRateRial   int64
	ParameterKey        string
	Tiers               []PricingTierView
	Variations          []PricingVariationView
}

type PricingTierView struct {
	Position        int
	MinimumQuantity string
	PriceRial       int64
}

type PricingVariationView struct {
	ID        string
	Values    map[string]string
	PriceRial int64
	Tiers     []PricingTierView
	Position  int
	Active    bool
}

type ServicesService struct {
	repository ServiceRepository
	material   MaterialLookup
	machine    MachineLookup
	now        func() time.Time
}

type ServiceMaterialOptions struct {
	ParameterKey string
	Options      []domain.MaterialOption
	Message      string
}

func NewServicesService(repository ServiceRepository, material MaterialLookup, machine MachineLookup) *ServicesService {
	return &ServicesService{repository: repository, material: material, machine: machine, now: time.Now}
}

func (s *ServicesService) List(ctx context.Context, includeArchived bool) ([]ServiceView, error) {
	services, err := s.repository.ListServices(ctx, includeArchived)
	if err != nil {
		return nil, err
	}
	views := make([]ServiceView, 0, len(services))
	for _, service := range services {
		views = append(views, serviceView(service))
	}
	return views, nil
}

func (s *ServicesService) Get(ctx context.Context, id string) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(id))
	if err != nil {
		return ServiceView{}, err
	}
	return serviceView(service), nil
}

func (s *ServicesService) MaterialOptions(ctx context.Context, serviceID string, selected map[string]string) ([]ServiceMaterialOptions, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return nil, err
	}
	// Keep dependent material options aligned with the read-time compatibility
	// projection used by service views and pricing. In particular, legacy roll
	// services may still have a predefined print-size definition.
	service = service.WithRollSizeDefaults()
	lookup, ok := s.material.(interface {
		List(context.Context, bool) ([]domain.Material, error)
	})
	if !ok {
		return nil, fmt.Errorf("material list lookup is not available")
	}
	materials, err := lookup.List(ctx, false)
	if err != nil {
		return nil, err
	}
	result := make([]ServiceMaterialOptions, 0)
	for _, parameter := range service.Parameters {
		if parameter.MaterialSource == nil {
			continue
		}
		options, err := domain.MaterialOptionsForParameter(service, parameter.Key, materials, selected)
		if err != nil {
			return nil, err
		}
		message := ""
		if len(options) == 0 {
			message = fmt.Sprintf("No active material matches the current selections for %q", parameter.Label)
		}
		result = append(result, ServiceMaterialOptions{ParameterKey: parameter.Key, Options: options, Message: message})
	}
	return result, nil
}

func (s *ServicesService) Create(ctx context.Context, input ServiceInput) (ServiceView, error) {
	id, err := newID("SVC-")
	if err != nil {
		return ServiceView{}, fmt.Errorf("create service id: %w", err)
	}
	draft, err := s.parseDraft(ctx, input, id, nil, nil)
	if err != nil {
		return ServiceView{}, err
	}
	service, err := domain.NewService(id, draft, s.now())
	if err != nil {
		return ServiceView{}, err
	}
	if err := s.validateReferences(ctx, service); err != nil {
		return ServiceView{}, err
	}
	if err := s.repository.SaveServiceDefinition(ctx, service); err != nil {
		return ServiceView{}, err
	}
	return serviceView(service), nil
}

func (s *ServicesService) Update(ctx context.Context, id string, input ServiceInput) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(id))
	if err != nil {
		return ServiceView{}, err
	}
	draft, err := s.parseDraft(ctx, input, service.ID, service.Parameters, service.PricingRule)
	if err != nil {
		return ServiceView{}, err
	}
	if err := service.Update(draft, s.now()); err != nil {
		return ServiceView{}, err
	}
	if err := s.validateReferences(ctx, service); err != nil {
		return ServiceView{}, err
	}
	if err := s.repository.SaveServiceDefinition(ctx, service); err != nil {
		return ServiceView{}, err
	}
	return serviceView(service), nil
}

func (s *ServicesService) Archive(ctx context.Context, id string) (ServiceView, error) {
	return s.setActive(ctx, id, false)
}

func (s *ServicesService) Reactivate(ctx context.Context, id string) (ServiceView, error) {
	return s.setActive(ctx, id, true)
}
func (s *ServicesService) Delete(ctx context.Context, id string) error {
	repository, ok := s.repository.(interface {
		DeleteService(context.Context, string) error
	})
	if !ok {
		return fmt.Errorf("service deletion is not supported")
	}
	return repository.DeleteService(ctx, strings.TrimSpace(id))
}

func (s *ServicesService) setActive(ctx context.Context, id string, active bool) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(id))
	if err != nil {
		return ServiceView{}, err
	}
	service.Active = active
	service.UpdatedAt = s.now().UTC()
	if lifecycle, ok := s.repository.(interface {
		SetServiceActive(context.Context, string, bool, time.Time) error
	}); ok {
		err = lifecycle.SetServiceActive(ctx, service.ID, active, service.UpdatedAt)
	} else {
		err = s.repository.SaveServiceDefinition(ctx, service)
	}
	if err != nil {
		return ServiceView{}, err
	}
	return serviceView(service), nil
}

func (s *ServicesService) AddParameter(ctx context.Context, serviceID string, input ParameterInput) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	draft, err := s.parseParameter(ctx, input, service.ID, nil)
	if err != nil {
		return ServiceView{}, err
	}
	parameter := parameterFromDraft(service.ID, draft, len(service.Parameters), s.now())
	service.Parameters = append(service.Parameters, parameter)
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) UpdateParameter(ctx context.Context, serviceID, parameterID string, input ParameterInput) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	parameterIndex := -1
	for index, parameter := range service.Parameters {
		if parameter.ID == parameterID {
			parameterIndex = index
			break
		}
	}
	if parameterIndex < 0 {
		return ServiceView{}, domain.ErrParameterNotFound
	}
	input.ID = parameterID
	draft, err := s.parseParameter(ctx, input, service.ID, service.Parameters)
	if err != nil {
		return ServiceView{}, err
	}
	service.Parameters[parameterIndex] = parameterFromDraft(service.ID, draft, service.Parameters[parameterIndex].Position, s.now())
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) RemoveParameter(ctx context.Context, serviceID, parameterID string) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	filtered := service.Parameters[:0]
	found := false
	for _, parameter := range service.Parameters {
		if parameter.ID == parameterID {
			found = true
			continue
		}
		filtered = append(filtered, parameter)
	}
	if !found {
		return ServiceView{}, domain.ErrParameterNotFound
	}
	service.Parameters = filtered
	domain.NormalizeParameterOrder(service.Parameters)
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) ReorderParameters(ctx context.Context, serviceID string, parameterIDs []string) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	if len(parameterIDs) != len(service.Parameters) {
		return ServiceView{}, domain.ValidationError{Field: "parameterIDs", Message: "must include every parameter exactly once"}
	}
	byID := make(map[string]domain.ServiceParameter, len(service.Parameters))
	for _, parameter := range service.Parameters {
		byID[parameter.ID] = parameter
	}
	reordered := make([]domain.ServiceParameter, 0, len(parameterIDs))
	for _, id := range parameterIDs {
		parameter, exists := byID[id]
		if !exists {
			return ServiceView{}, domain.ValidationError{Field: "parameterIDs", Message: "contains an unknown parameter"}
		}
		if len(reordered) > 0 && reordered[len(reordered)-1].ID == id {
			return ServiceView{}, domain.ValidationError{Field: "parameterIDs", Message: "must not contain duplicates"}
		}
		reordered = append(reordered, parameter)
		delete(byID, id)
	}
	if len(byID) != 0 {
		return ServiceView{}, domain.ValidationError{Field: "parameterIDs", Message: "must include every parameter exactly once"}
	}
	service.Parameters = reordered
	domain.NormalizeParameterOrder(service.Parameters)
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) AddCostComponent(ctx context.Context, serviceID string, input CostComponentInput) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	draft, err := s.parseComponent(input)
	if err != nil {
		return ServiceView{}, err
	}
	service.Components = append(service.Components, componentFromDraft(service.ID, draft, len(service.Components), s.now()))
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) UpdateCostComponent(ctx context.Context, serviceID, componentID string, input CostComponentInput) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	componentIndex := -1
	for index, component := range service.Components {
		if component.ID == componentID {
			componentIndex = index
			break
		}
	}
	if componentIndex < 0 {
		return ServiceView{}, domain.ErrCostComponentNotFound
	}
	draft, err := s.parseComponent(input)
	if err != nil {
		return ServiceView{}, err
	}
	draft.ID = componentID
	service.Components[componentIndex] = componentFromDraft(service.ID, draft, service.Components[componentIndex].Position, s.now())
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) RemoveCostComponent(ctx context.Context, serviceID, componentID string) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	filtered := service.Components[:0]
	found := false
	for _, component := range service.Components {
		if component.ID == componentID {
			found = true
			continue
		}
		filtered = append(filtered, component)
	}
	if !found {
		return ServiceView{}, domain.ErrCostComponentNotFound
	}
	service.Components = filtered
	domain.NormalizeComponentOrder(service.Components)
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) ReorderCostComponents(ctx context.Context, serviceID string, componentIDs []string) (ServiceView, error) {
	service, err := s.repository.GetService(ctx, strings.TrimSpace(serviceID))
	if err != nil {
		return ServiceView{}, err
	}
	if len(componentIDs) != len(service.Components) {
		return ServiceView{}, domain.ValidationError{Field: "componentIDs", Message: "must include every component exactly once"}
	}
	byID := make(map[string]domain.ServiceCostComponent, len(service.Components))
	for _, component := range service.Components {
		byID[component.ID] = component
	}
	reordered := make([]domain.ServiceCostComponent, 0, len(componentIDs))
	for _, id := range componentIDs {
		component, exists := byID[id]
		if !exists {
			return ServiceView{}, domain.ValidationError{Field: "componentIDs", Message: "contains an unknown component"}
		}
		reordered = append(reordered, component)
		delete(byID, id)
	}
	if len(byID) != 0 {
		return ServiceView{}, domain.ValidationError{Field: "componentIDs", Message: "must include every component exactly once"}
	}
	service.Components = reordered
	domain.NormalizeComponentOrder(service.Components)
	return s.saveDefinition(ctx, service)
}

func (s *ServicesService) saveDefinition(ctx context.Context, service domain.Service) (ServiceView, error) {
	service.UpdatedAt = s.now().UTC()
	if err := service.Validate(); err != nil {
		return ServiceView{}, err
	}
	if err := s.validateReferences(ctx, service); err != nil {
		return ServiceView{}, err
	}
	if err := s.repository.SaveServiceDefinition(ctx, service); err != nil {
		return ServiceView{}, err
	}
	return serviceView(service), nil
}

func (s *ServicesService) validateReferences(ctx context.Context, service domain.Service) error {
	hasMaterialSource := false
	for _, parameter := range service.Parameters {
		if parameter.MaterialSource != nil {
			hasMaterialSource = true
			break
		}
	}
	if hasMaterialSource || len(service.MaterialVariants) > 0 {
		materials, ok := s.material.(interface {
			List(context.Context, bool) ([]domain.Material, error)
		})
		if !ok {
			return fmt.Errorf("material-backed service setup requires material list lookup")
		}
		items, err := materials.List(ctx, false)
		if err != nil {
			return fmt.Errorf("validate material-backed service: %w", err)
		}
		defaults := make(map[string]string, len(service.Parameters))
		for _, parameter := range service.Parameters {
			defaults[parameter.Key] = parameter.DefaultValue
		}
		if len(service.MaterialVariants) > 0 {
			for index, variant := range service.MaterialVariants {
				var matched *domain.Material
				for itemIndex := range items {
					if items[itemIndex].ID == variant.MaterialID {
						matched = &items[itemIndex]
						break
					}
				}
				if matched == nil || !matched.Active {
					return fmt.Errorf("material variant %d references an unavailable material", index+1)
				}
				compatibleVariant, variantErr := domain.CompatibleMaterials(service, items, variant.Values)
				if variantErr != nil {
					return variantErr
				}
				found := false
				for _, candidate := range compatibleVariant {
					if candidate.ID == variant.MaterialID {
						found = true
						break
					}
				}
				if !found {
					return fmt.Errorf("material variant %d does not match its configured material", index+1)
				}
			}
			// Explicit mappings are authoritative. The editor may briefly carry
			// an old or incomplete default while a grouped option is being edited;
			// that must not invalidate otherwise-correct material combinations.
		} else if hasMaterialSource {
			compatible, err := domain.CompatibleMaterials(service, items, defaults)
			if err != nil {
				return err
			}
			if len(compatible) == 0 {
				// Legacy source-only services have no explicit mapping to repair a
				// stale default. Confirm that the source itself still has an active
				// candidate before rejecting the definition; option values can be
				// normalized the next time the editor opens.
				withoutDefaults := make(map[string]string, len(defaults))
				for _, parameter := range service.Parameters {
					if parameter.MaterialSource == nil && parameter.Type != domain.ParameterMaterialReference {
						withoutDefaults[parameter.Key] = defaults[parameter.Key]
					}
				}
				compatible, err = domain.CompatibleMaterials(service, items, withoutDefaults)
				if err != nil {
					return err
				}
				if len(compatible) == 0 {
					return fmt.Errorf("service material-backed setup has no compatible active material")
				}
			}
		}
	}
	for _, parameter := range service.Parameters {
		if parameter.Type == domain.ParameterMachineReference && len(parameter.Options) > 0 {
			if s.machine == nil {
				return fmt.Errorf("parameter %q: machine options cannot be checked", parameter.Key)
			}
			seen := make(map[string]struct{}, len(parameter.Options))
			for _, option := range parameter.Options {
				option = strings.TrimSpace(option)
				if _, exists := seen[option]; exists {
					return fmt.Errorf("parameter %q: machine options must be unique", parameter.Key)
				}
				seen[option] = struct{}{}
				machine, err := s.machine.GetMachine(ctx, option)
				if err != nil {
					return fmt.Errorf("parameter %q: machine option %q: %w", parameter.Key, option, err)
				}
				if !machine.Active {
					return fmt.Errorf("parameter %q: machine option %q must be active", parameter.Key, option)
				}
			}
		}
		if parameter.DefaultValue == "" {
			continue
		}
		switch parameter.Type {
		case domain.ParameterMaterialReference:
			if s.material == nil {
				return fmt.Errorf("material-reference default cannot be checked")
			}
			material, err := s.material.Get(ctx, parameter.DefaultValue)
			if err != nil {
				return fmt.Errorf("parameter %q: material reference: %w", parameter.Key, err)
			}
			if !material.Active {
				return fmt.Errorf("parameter %q: material reference must be active", parameter.Key)
			}
		case domain.ParameterMachineReference:
			if s.machine == nil {
				return fmt.Errorf("machine-reference default cannot be checked")
			}
			machine, err := s.machine.GetMachine(ctx, parameter.DefaultValue)
			if err != nil {
				return fmt.Errorf("parameter %q: machine reference: %w", parameter.Key, err)
			}
			if !machine.Active {
				return fmt.Errorf("parameter %q: machine reference must be active", parameter.Key)
			}
		}
	}
	for _, component := range service.Components {
		if component.Type == domain.CostMaterial {
			if component.UsageMode == domain.UsageParameter && component.ReferenceID == "" {
				validParameter := false
				for _, parameter := range service.Parameters {
					if parameter.Key == component.ParameterKey && (parameter.Type == domain.ParameterMaterialReference || (parameter.Type == domain.ParameterChoice && parameter.MaterialSource != nil)) {
						validParameter = true
						break
					}
				}
				if !validParameter {
					return fmt.Errorf("component %q: material parameter reference is invalid", component.Name)
				}
				continue
			}
			if s.material == nil {
				return fmt.Errorf("material component reference cannot be checked")
			}
			material, err := s.material.Get(ctx, component.ReferenceID)
			if err != nil {
				return fmt.Errorf("component %q: material reference: %w", component.Name, err)
			}
			if !material.Active {
				return fmt.Errorf("component %q: material reference must be active", component.Name)
			}
		}
		if component.Type == domain.CostMachine {
			if component.RateParameterKey != "" {
				validRateParameter := false
				for _, parameter := range service.Parameters {
					if parameter.Key == component.RateParameterKey && parameter.Type == domain.ParameterChoice {
						validRateParameter = true
						break
					}
				}
				if !validRateParameter {
					return fmt.Errorf("component %q: machine rate parameter is invalid", component.Name)
				}
			}
			if component.UsageMode == domain.UsageParameter && component.ReferenceID == "" {
				validParameter := false
				for _, parameter := range service.Parameters {
					if parameter.Key == component.ParameterKey && parameter.Type == domain.ParameterMachineReference {
						validParameter = true
						break
					}
				}
				if !validParameter {
					return fmt.Errorf("component %q: machine parameter reference is invalid", component.Name)
				}
				continue
			}
			if s.machine == nil {
				return fmt.Errorf("machine component reference cannot be checked")
			}
			machine, err := s.machine.GetMachine(ctx, component.ReferenceID)
			if err != nil {
				return fmt.Errorf("component %q: machine reference: %w", component.Name, err)
			}
			if !machine.Active {
				return fmt.Errorf("component %q: machine reference must be active", component.Name)
			}
			if component.RateID != "" {
				if _, exists := machine.Rate(component.RateID); !exists {
					return fmt.Errorf("component %q: machine rate %q was not found", component.Name, component.RateID)
				}
			}
		}
		if component.Type == domain.CostService {
			referenceID := strings.TrimSpace(component.ReferenceID)
			if referenceID == service.ID {
				return fmt.Errorf("component %q: a service cannot include itself", component.Name)
			}
			referenced, err := s.repository.GetService(ctx, referenceID)
			if err != nil {
				return fmt.Errorf("component %q: service reference: %w", component.Name, err)
			}
			if !referenced.Active {
				return fmt.Errorf("component %q: referenced service is archived", component.Name)
			}
			if err := s.validateServiceDependency(ctx, service.ID, referenceID, map[string]bool{}); err != nil {
				return fmt.Errorf("component %q: %w", component.Name, err)
			}
		}
	}
	return nil
}

func (s *ServicesService) validateServiceDependency(ctx context.Context, rootID, serviceID string, visited map[string]bool) error {
	if serviceID == rootID || visited[serviceID] {
		return fmt.Errorf("service dependency cycle detected")
	}
	visited[serviceID] = true
	defer delete(visited, serviceID)
	service, err := s.repository.GetService(ctx, serviceID)
	if err != nil {
		return err
	}
	if !service.Active {
		return fmt.Errorf("referenced service is archived")
	}
	for _, component := range service.Components {
		if component.Type != domain.CostService {
			continue
		}
		if err := s.validateServiceDependency(ctx, rootID, strings.TrimSpace(component.ReferenceID), visited); err != nil {
			return err
		}
	}
	return nil
}

func (s *ServicesService) parseDraft(ctx context.Context, input ServiceInput, serviceID string, existing []domain.ServiceParameter, existingRule *domain.ServicePricingRule) (domain.ServiceDraft, error) {
	existingIDs := make(map[string]struct{}, len(existing))
	for _, parameter := range existing {
		existingIDs[parameter.ID] = struct{}{}
	}
	machineRateParameters := make(map[string]struct{})
	for _, component := range input.Components {
		if strings.TrimSpace(component.Type) == string(domain.CostMachine) && strings.TrimSpace(component.RateParameterKey) != "" {
			machineRateParameters[strings.TrimSpace(component.RateParameterKey)] = struct{}{}
		}
	}
	parameters := make([]domain.ServiceParameterDraft, 0, len(input.Parameters))
	for _, parameterInput := range input.Parameters {
		if _, dynamic := machineRateParameters[strings.TrimSpace(parameterInput.Key)]; dynamic {
			// Machine-rate choices are generated from the selected machine's
			// profiles and must not inherit a stale predefined catalog key.
			parameterInput.PredefinedKey = ""
		}
		if parameterInput.ID != "" {
			if _, exists := existingIDs[parameterInput.ID]; !exists && len(existing) > 0 {
				// A client-side draft parameter has no persisted identity yet.
				parameterInput.ID = ""
			}
		}
		parameter, err := s.parseParameter(ctx, parameterInput, serviceID, existing)
		if err != nil {
			return domain.ServiceDraft{}, err
		}
		parameters = append(parameters, parameter)
	}
	components := make([]domain.ServiceCostComponentDraft, 0, len(input.Components))
	for _, input := range input.Components {
		component, err := s.parseComponent(input)
		if err != nil {
			return domain.ServiceDraft{}, err
		}
		components = append(components, component)
	}
	pricingRule, err := s.parsePricingRule(input.PricingRule, serviceID, existingRule)
	if err != nil {
		return domain.ServiceDraft{}, err
	}
	parameterKeys := make(map[string]struct{}, len(parameters))
	for _, parameter := range parameters {
		parameterKeys[parameter.Key] = struct{}{}
	}
	variants := make([]domain.ServiceMaterialVariant, 0, len(input.MaterialVariants))
	for _, variant := range input.MaterialVariants {
		values := make(map[string]string, len(variant.Values))
		for key, value := range variant.Values {
			if _, exists := parameterKeys[key]; exists && strings.TrimSpace(value) != "" {
				values[key] = strings.TrimSpace(value)
			}
		}
		if len(values) == 0 {
			continue
		}
		variant.Values = values
		variant.Position = len(variants)
		variants = append(variants, variant)
	}
	return domain.ServiceDraft{Name: input.Name, Code: input.Code, Category: input.Category, Description: input.Description, ImagePath: input.ImagePath, DefaultUnit: input.DefaultUnit, DefaultPriority: domain.Priority(strings.TrimSpace(input.DefaultPriority)), FulfillmentMode: strings.TrimSpace(input.FulfillmentMode), DefaultOutsourcedCostRial: input.DefaultOutsourcedCostRial, DefaultOutsourcedShippingRial: input.DefaultOutsourcedShippingRial, Parameters: parameters, Components: components, PricingRule: pricingRule, FinishedSize: input.FinishedSize, MaterialVariants: variants}, nil
}

func (s *ServicesService) parseComponent(input CostComponentInput) (domain.ServiceCostComponentDraft, error) {
	id := strings.TrimSpace(input.ID)
	if id == "" {
		var err error
		id, err = newID("CMP-")
		if err != nil {
			return domain.ServiceCostComponentDraft{}, fmt.Errorf("create component id: %w", err)
		}
	}
	multiplier := domain.Quantity(domain.QuantityScale)
	if strings.TrimSpace(input.Multiplier) != "" {
		parsed, err := domain.ParseQuantity(input.Multiplier)
		if err != nil {
			return domain.ServiceCostComponentDraft{}, domain.ValidationError{Field: "multiplier", Message: "must be a positive decimal with at most six fractional digits"}
		}
		multiplier = parsed
	}
	percentage := domain.Quantity(0)
	if strings.TrimSpace(input.Percentage) != "" {
		parsed, err := domain.ParseQuantity(input.Percentage)
		if err != nil {
			return domain.ServiceCostComponentDraft{}, domain.ValidationError{Field: "percentage", Message: "must be a non-negative decimal with at most six fractional digits"}
		}
		percentage = parsed
	}
	usageQuantity := domain.Quantity(domain.QuantityScale)
	if strings.TrimSpace(input.UsageQuantity) != "" {
		parsed, err := domain.ParseQuantity(input.UsageQuantity)
		if err != nil {
			return domain.ServiceCostComponentDraft{}, domain.ValidationError{Field: "usageQuantity", Message: "must be a positive decimal with at most six fractional digits"}
		}
		usageQuantity = parsed
	}
	usageMode := domain.UsageMode(strings.ToLower(strings.TrimSpace(input.UsageMode)))
	if usageMode == "" {
		usageMode = domain.UsageFixed
	}
	return domain.ServiceCostComponentDraft{ID: id, Name: input.Name, Type: domain.CostComponentType(strings.ToLower(strings.TrimSpace(input.Type))), ReferenceID: input.ReferenceID, UsageMode: usageMode, ParameterKey: input.ParameterKey, RateID: strings.TrimSpace(input.RateID), RateParameterKey: strings.TrimSpace(input.RateParameterKey), UsageQuantity: usageQuantity, Multiplier: multiplier, RateRial: input.RateRial, Percentage: percentage, RateBasis: input.RateBasis, Enabled: input.Enabled, Notes: input.Notes}, nil
}

func (s *ServicesService) parsePricingRule(input *PricingRuleInput, serviceID string, existing *domain.ServicePricingRule) (*domain.ServicePricingRuleDraft, error) {
	if input == nil {
		return nil, nil
	}
	id := strings.TrimSpace(input.ID)
	if id == "" && existing != nil {
		id = existing.ID
	}
	if id == "" {
		id = "pricing-" + serviceID
	}
	markup := domain.Quantity(0)
	if strings.TrimSpace(input.MarkupPercentage) != "" {
		parsed, err := domain.ParseQuantity(input.MarkupPercentage)
		if err != nil {
			return nil, domain.ValidationError{Field: "markupPercentage", Message: "must be a non-negative decimal with at most six fractional digits"}
		}
		markup = parsed
	}
	tiers := make([]domain.ServicePricingTierDraft, 0, len(input.Tiers))
	for index, tier := range input.Tiers {
		minimum, err := domain.ParseQuantity(strings.TrimSpace(tier.MinimumQuantity))
		if err != nil {
			return nil, domain.ValidationError{Field: fmt.Sprintf("tiers[%d].minimumQuantity", index), Message: "must be a non-negative fixed-scale quantity"}
		}
		tiers = append(tiers, domain.ServicePricingTierDraft{Position: index, MinimumQuantity: minimum, PriceRial: tier.PriceRial})
	}
	variations := make([]domain.ServicePricingVariationDraft, 0, len(input.Variations))
	for index, variation := range input.Variations {
		variationTiers := make([]domain.ServicePricingTierDraft, 0, len(variation.Tiers))
		for tierIndex, tier := range variation.Tiers {
			minimum, err := domain.ParseQuantity(strings.TrimSpace(tier.MinimumQuantity))
			if err != nil {
				return nil, domain.ValidationError{Field: fmt.Sprintf("variations[%d].tiers[%d].minimumQuantity", index, tierIndex), Message: "must be a non-negative fixed-scale quantity"}
			}
			variationTiers = append(variationTiers, domain.ServicePricingTierDraft{Position: tierIndex, MinimumQuantity: minimum, PriceRial: tier.PriceRial})
		}
		values := make(map[string]string, len(variation.Values))
		for key, value := range variation.Values {
			values[key] = value
		}
		variations = append(variations, domain.ServicePricingVariationDraft{ID: variation.ID, Values: values, PriceRial: variation.PriceRial, Tiers: variationTiers, Position: index, Active: variation.Active})
	}
	return &domain.ServicePricingRuleDraft{ID: id, Type: domain.PricingRuleType(strings.ToLower(strings.TrimSpace(input.Type))), FixedPriceRial: input.FixedPriceRial, MarkupPercentage: markup, FixedMarginRial: input.FixedMarginRial, PerUnitRateRial: input.PerUnitRateRial, PrintedAreaRateRial: input.PrintedAreaRateRial, WasteAreaRateRial: input.WasteAreaRateRial, ParameterKey: input.ParameterKey, Tiers: tiers, Variations: variations}, nil
}

func componentFromDraft(serviceID string, draft domain.ServiceCostComponentDraft, position int, now time.Time) domain.ServiceCostComponent {
	usageMode := domain.UsageMode(strings.ToLower(strings.TrimSpace(string(draft.UsageMode))))
	if usageMode == "" {
		usageMode = domain.UsageFixed
	}
	usageQuantity := draft.UsageQuantity
	if usageQuantity == 0 {
		usageQuantity = domain.Quantity(domain.QuantityScale)
	}
	return domain.ServiceCostComponent{ID: draft.ID, ServiceID: serviceID, Name: strings.TrimSpace(draft.Name), Type: domain.CostComponentType(strings.ToLower(strings.TrimSpace(string(draft.Type)))), ReferenceID: strings.TrimSpace(draft.ReferenceID), UsageMode: usageMode, ParameterKey: strings.TrimSpace(draft.ParameterKey), RateID: strings.TrimSpace(draft.RateID), RateParameterKey: strings.TrimSpace(draft.RateParameterKey), UsageQuantity: usageQuantity, Multiplier: draft.Multiplier, RateRial: draft.RateRial, Percentage: draft.Percentage, RateBasis: strings.TrimSpace(draft.RateBasis), Enabled: draft.Enabled, Position: position, Notes: strings.TrimSpace(draft.Notes), CreatedAt: now.UTC(), UpdatedAt: now.UTC()}
}

func (s *ServicesService) parseParameter(ctx context.Context, input ParameterInput, _ string, _ []domain.ServiceParameter) (domain.ServiceParameterDraft, error) {
	id := strings.TrimSpace(input.ID)
	if id == "" {
		var err error
		id, err = newID("PAR-")
		if err != nil {
			return domain.ServiceParameterDraft{}, fmt.Errorf("create parameter id: %w", err)
		}
	}
	minimum, err := parseOptionalQuantity(input.MinValue)
	if err != nil {
		return domain.ServiceParameterDraft{}, fmt.Errorf("minValue: %w", err)
	}
	maximum, err := parseOptionalQuantity(input.MaxValue)
	if err != nil {
		return domain.ServiceParameterDraft{}, fmt.Errorf("maxValue: %w", err)
	}
	defaultValue := strings.TrimSpace(input.DefaultValue)
	options := append([]string(nil), input.Options...)
	var predefinedOptions []domain.PredefinedParameterOption
	predefinedKey := strings.TrimSpace(input.PredefinedKey)
	if predefinedKey != "" {
		catalog, ok := s.repository.(interface {
			ListPredefinedParameters(context.Context) ([]domain.PredefinedParameterDefinition, error)
		})
		if !ok {
			return domain.ServiceParameterDraft{}, fmt.Errorf("predefined parameter catalog is not available")
		}
		definitions, err := catalog.ListPredefinedParameters(ctx)
		if err != nil {
			return domain.ServiceParameterDraft{}, err
		}
		found := false
		for _, definition := range definitions {
			if definition.Key == predefinedKey && definition.Active {
				predefinedOptions = definition.Options
				found = true
				break
			}
		}
		if !found {
			return domain.ServiceParameterDraft{}, domain.ValidationError{Field: "predefinedKey", Message: "does not reference an active predefined parameter"}
		}
		options = nil
	}
	typeName := domain.ParameterType(strings.ToLower(strings.TrimSpace(input.Type)))
	switch typeName {
	case domain.ParameterInteger:
		if defaultValue != "" {
			parsed, parseErr := strconv.ParseInt(defaultValue, 10, 64)
			if parseErr != nil || parsed < 0 {
				return domain.ServiceParameterDraft{}, domain.ValidationError{Field: "defaultValue", Message: "must be a non-negative whole number"}
			}
			defaultValue = strconv.FormatInt(parsed, 10)
		}
		minimum, maximum, err = normalizeIntegerBounds(minimum, maximum)
		if err != nil {
			return domain.ServiceParameterDraft{}, err
		}
	case domain.ParameterDecimal:
		if defaultValue != "" {
			parsed, parseErr := domain.ParseQuantity(defaultValue)
			if parseErr != nil {
				return domain.ServiceParameterDraft{}, domain.ValidationError{Field: "defaultValue", Message: "must be a non-negative decimal with at most six fractional digits"}
			}
			defaultValue = parsed.String()
		}
	case domain.ParameterBoolean:
		if defaultValue != "" && defaultValue != "true" && defaultValue != "false" {
			return domain.ServiceParameterDraft{}, domain.ValidationError{Field: "defaultValue", Message: "must be true or false"}
		}
		minimum, maximum = nil, nil
	case domain.ParameterChoice, domain.ParameterMaterialReference, domain.ParameterMachineReference:
		minimum, maximum = nil, nil
	default:
		options = nil
	}
	if typeName != domain.ParameterChoice && typeName != domain.ParameterMachineReference {
		options = nil
	}
	return domain.ServiceParameterDraft{
		ID: id, Key: input.Key, Label: input.Label, Type: typeName, Required: input.Required,
		DefaultValue: defaultValue, Options: options, MinValue: minimum, MaxValue: maximum, Unit: input.Unit, PredefinedKey: predefinedKey, PredefinedOptions: predefinedOptions,
		MaterialSource: input.MaterialSource,
	}, nil
}

func parseOptionalQuantity(value *string) (*domain.Quantity, error) {
	if value == nil || strings.TrimSpace(*value) == "" {
		return nil, nil
	}
	quantity, err := domain.ParseQuantity(*value)
	if err != nil {
		return nil, err
	}
	return &quantity, nil
}

func normalizeIntegerBounds(minimum, maximum *domain.Quantity) (*domain.Quantity, *domain.Quantity, error) {
	if minimum != nil && *minimum%domain.QuantityScale != 0 {
		return nil, nil, domain.ValidationError{Field: "minValue", Message: "must be a whole number for integer parameters"}
	}
	if maximum != nil && *maximum%domain.QuantityScale != 0 {
		return nil, nil, domain.ValidationError{Field: "maxValue", Message: "must be a whole number for integer parameters"}
	}
	return minimum, maximum, nil
}

func parameterFromDraft(serviceID string, draft domain.ServiceParameterDraft, position int, now time.Time) domain.ServiceParameter {
	return domain.ServiceParameter{
		ID: draft.ID, ServiceID: serviceID, Key: strings.TrimSpace(draft.Key), Label: strings.TrimSpace(draft.Label),
		Type: domain.ParameterType(strings.ToLower(strings.TrimSpace(string(draft.Type)))), Required: draft.Required,
		Position: position, DefaultValue: strings.TrimSpace(draft.DefaultValue), Options: append([]string(nil), draft.Options...),
		MinValue: draft.MinValue, MaxValue: draft.MaxValue, Unit: strings.TrimSpace(draft.Unit), Active: true,
		PredefinedKey: strings.TrimSpace(draft.PredefinedKey), PredefinedOptions: append([]domain.PredefinedParameterOption(nil), draft.PredefinedOptions...), MaterialSource: draft.MaterialSource,
		CreatedAt: now.UTC(), UpdatedAt: now.UTC(),
	}
}

func serviceView(service domain.Service) ServiceView {
	service = service.WithRollSizeDefaults()
	parameters := make([]ParameterView, 0, len(service.Parameters))
	for _, parameter := range service.Parameters {
		view := ParameterView{ID: parameter.ID, Key: parameter.Key, Label: parameter.Label, Type: string(parameter.Type), Required: parameter.Required, Position: parameter.Position, DefaultValue: parameter.DefaultValue, Options: append([]string(nil), parameter.Options...), Unit: parameter.Unit, PredefinedKey: parameter.PredefinedKey, PredefinedOptions: append([]domain.PredefinedParameterOption(nil), parameter.PredefinedOptions...), MaterialSource: parameter.MaterialSource, Active: parameter.Active}
		if parameter.MinValue != nil {
			value := parameter.MinValue.String()
			view.MinValue = &value
		}
		if parameter.MaxValue != nil {
			value := parameter.MaxValue.String()
			view.MaxValue = &value
		}
		parameters = append(parameters, view)
	}
	components := make([]CostComponentView, 0, len(service.Components))
	for _, component := range service.Components {
		components = append(components, CostComponentView{ID: component.ID, Name: component.Name, Type: string(component.Type), ReferenceID: component.ReferenceID, UsageMode: string(component.UsageMode), ParameterKey: component.ParameterKey, RateID: component.RateID, RateParameterKey: component.RateParameterKey, UsageQuantity: component.UsageQuantity.String(), Multiplier: component.Multiplier.String(), RateRial: component.RateRial, Percentage: component.Percentage.String(), RateBasis: component.RateBasis, Enabled: component.Enabled, Position: component.Position, Notes: component.Notes})
	}
	var pricingRule *PricingRuleView
	if service.PricingRule != nil {
		rule := service.PricingRule
		pricingRule = &PricingRuleView{ID: rule.ID, Type: string(rule.Type), FixedPriceRial: rule.FixedPriceRial, MarkupPercentage: rule.MarkupPercentage.String(), FixedMarginRial: rule.FixedMarginRial, PerUnitRateRial: rule.PerUnitRateRial, PrintedAreaRateRial: rule.PrintedAreaRateRial, WasteAreaRateRial: rule.WasteAreaRateRial, ParameterKey: rule.ParameterKey}
		for _, tier := range rule.Tiers {
			pricingRule.Tiers = append(pricingRule.Tiers, PricingTierView{Position: tier.Position, MinimumQuantity: tier.MinimumQuantity.String(), PriceRial: tier.PriceRial})
		}
		for _, variation := range rule.Variations {
			item := PricingVariationView{ID: variation.ID, Values: variation.Values, PriceRial: variation.PriceRial, Position: variation.Position, Active: variation.Active}
			for _, tier := range variation.Tiers {
				item.Tiers = append(item.Tiers, PricingTierView{Position: tier.Position, MinimumQuantity: tier.MinimumQuantity.String(), PriceRial: tier.PriceRial})
			}
			pricingRule.Variations = append(pricingRule.Variations, item)
		}
	}
	variants := make([]domain.ServiceMaterialVariant, 0, len(service.MaterialVariants))
	for _, variant := range service.MaterialVariants {
		values := make(map[string]string, len(variant.Values))
		for key, value := range variant.Values {
			values[key] = value
		}
		variant.Values = values
		variants = append(variants, variant)
	}
	return ServiceView{ID: service.ID, Name: service.Name, Code: service.Code, Category: service.Category, Description: service.Description, ImagePath: service.ImagePath, DefaultUnit: service.DefaultUnit, DefaultPriority: string(service.DefaultPriority), FulfillmentMode: service.FulfillmentMode, DefaultOutsourcedCostRial: service.DefaultOutsourcedCostRial, DefaultOutsourcedShippingRial: service.DefaultOutsourcedShippingRial, Active: service.Active, CreatedAt: service.CreatedAt.UTC().Format(time.RFC3339Nano), UpdatedAt: service.UpdatedAt.UTC().Format(time.RFC3339Nano), Parameters: parameters, Components: components, PricingRule: pricingRule, FinishedSize: service.FinishedSize, MaterialVariants: variants}
}

func newID(prefix string) (string, error) {
	bytes := make([]byte, 16)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}
	return prefix + hex.EncodeToString(bytes), nil
}
