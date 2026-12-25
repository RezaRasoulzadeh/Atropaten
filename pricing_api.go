package main

import (
	"fmt"

	"Atropaten/internal/application"
	"Atropaten/internal/domain"
)

type PricingRequest struct {
	Quantity                 string            `json:"quantity"`
	ServiceID                string            `json:"serviceId"`
	Parameters               map[string]string `json:"parameters"`
	ManualCosts              map[string]int64  `json:"manualCosts"`
	SellingPriceOverrideRial *int64            `json:"sellingPriceOverrideRial"`
}

type ResolvedParameterDTO struct {
	Key        string `json:"key"`
	Label      string `json:"label"`
	Type       string `json:"type"`
	Value      string `json:"value"`
	Quantity   string `json:"quantity"`
	MaterialID string `json:"materialId"`
	Unit       string `json:"unit"`
}

type PricingComponentDTO struct {
	ID            string `json:"id"`
	Name          string `json:"name"`
	Type          string `json:"type"`
	ReferenceID   string `json:"referenceId"`
	MaterialID    string `json:"materialId"`
	ParameterKey  string `json:"parameterKey"`
	Enabled       bool   `json:"enabled"`
	UsageQuantity string `json:"usageQuantity"`
	RateRial      int64  `json:"rateRial"`
	Percentage    string `json:"percentage"`
	AmountRial    int64  `json:"amountRial"`
	Explanation   string `json:"explanation"`
}

type PricingDTO struct {
	BatchQuantity                 string                 `json:"batchQuantity,omitempty"`
	Layouts                       []domain.PrintLayout   `json:"layouts,omitempty"`
	ServiceID                     string                 `json:"serviceId"`
	ServiceName                   string                 `json:"serviceName"`
	ServiceCode                   string                 `json:"serviceCode"`
	FulfillmentMode               string                 `json:"fulfillmentMode"`
	DefaultOutsourcedCostRial     int64                  `json:"defaultOutsourcedCostRial"`
	DefaultOutsourcedShippingRial int64                  `json:"defaultOutsourcedShippingRial"`
	OutsourcedCostOverridden      bool                   `json:"outsourcedCostOverridden,omitempty"`
	OutsourcedShippingOverridden  bool                   `json:"outsourcedShippingOverridden,omitempty"`
	SellingPriceOverridden        bool                   `json:"sellingPriceOverridden,omitempty"`
	Parameters                    []ResolvedParameterDTO `json:"parameters"`
	Components                    []PricingComponentDTO  `json:"components"`
	EstimatedCostRial             int64                  `json:"estimatedCostRial"`
	SuggestedSellingPriceRial     int64                  `json:"suggestedSellingPriceRial"`
	EffectiveSellingPriceRial     int64                  `json:"effectiveSellingPriceRial"`
	ProfitRial                    int64                  `json:"profitRial"`
	MarginPercentage              string                 `json:"marginPercentage"`
	Warnings                      []string               `json:"warnings"`
	BelowCost                     bool                   `json:"belowCost"`
	PrintedAreaSellingPriceRial   int64                  `json:"printedAreaSellingPriceRial"`
	WasteAreaSellingPriceRial     int64                  `json:"wasteAreaSellingPriceRial"`
	RoundingStepRial              int64                  `json:"roundingStepRial"`
	FinishedWidthMM               string                 `json:"finishedWidthMM"`
	FinishedHeightMM              string                 `json:"finishedHeightMM"`
}

func (a *App) pricingService() (*application.PricingService, error) {
	if a.startupError != nil {
		return nil, a.startupError
	}
	if a.pricing == nil {
		return nil, fmt.Errorf("pricing service is not initialized")
	}
	return a.pricing, nil
}

func (a *App) CalculateServicePrice(request PricingRequest) (PricingDTO, error) {
	service, err := a.pricingService()
	if err != nil {
		return PricingDTO{}, err
	}
	view, err := service.Calculate(a.materialContext(), application.PricingRequest{Quantity: request.Quantity, ServiceID: request.ServiceID, Parameters: request.Parameters, ManualCosts: request.ManualCosts, SellingPriceOverrideRial: request.SellingPriceOverrideRial})
	if err != nil {
		return PricingDTO{}, err
	}
	return pricingDTO(view), nil
}

func pricingDTO(view application.PricingView) PricingDTO {
	dto := PricingDTO{BatchQuantity: view.BatchQuantity, Layouts: view.Layouts, ServiceID: view.ServiceID, ServiceName: view.ServiceName, ServiceCode: view.ServiceCode, FulfillmentMode: view.FulfillmentMode, DefaultOutsourcedCostRial: view.DefaultOutsourcedCostRial, DefaultOutsourcedShippingRial: view.DefaultOutsourcedShippingRial, OutsourcedCostOverridden: view.OutsourcedCostOverridden, OutsourcedShippingOverridden: view.OutsourcedShippingOverridden, SellingPriceOverridden: view.SellingPriceOverridden, EstimatedCostRial: view.EstimatedCostRial, SuggestedSellingPriceRial: view.SuggestedSellingPriceRial, EffectiveSellingPriceRial: view.EffectiveSellingPriceRial, ProfitRial: view.ProfitRial, MarginPercentage: view.MarginPercentage, Warnings: view.Warnings, BelowCost: view.BelowCost, PrintedAreaSellingPriceRial: view.PrintedAreaSellingPriceRial, WasteAreaSellingPriceRial: view.WasteAreaSellingPriceRial, RoundingStepRial: view.RoundingStepRial, FinishedWidthMM: view.FinishedWidthMM, FinishedHeightMM: view.FinishedHeightMM}
	for _, parameter := range view.Parameters {
		dto.Parameters = append(dto.Parameters, ResolvedParameterDTO{Key: parameter.Key, Label: parameter.Label, Type: parameter.Type, Value: parameter.Value, Quantity: parameter.Quantity, MaterialID: parameter.MaterialID, Unit: parameter.Unit})
	}
	for _, component := range view.Components {
		dto.Components = append(dto.Components, PricingComponentDTO{ID: component.ID, Name: component.Name, Type: component.Type, ReferenceID: component.ReferenceID, MaterialID: component.MaterialID, ParameterKey: component.ParameterKey, Enabled: component.Enabled, UsageQuantity: component.UsageQuantity, RateRial: component.RateRial, Percentage: component.Percentage, AmountRial: component.AmountRial, Explanation: component.Explanation})
	}
	return dto
}
