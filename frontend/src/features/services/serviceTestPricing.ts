import type { MaterialRecord } from '../../api/materials'
import type { MachineRecord } from '../../api/machines'
import type { ServiceRecord } from '../../api/services'
import type { ComponentForm, ParameterForm, ServiceForm } from './types'
import { collapseGroupedMaterialComponents } from './serviceComponentSync'
import { serviceCategoryRequirements } from './serviceCategory'
import { findMaterialVariant } from './serviceMaterialResolution'
import { roundMoneyUp, DEFAULT_MONETARY_ROUNDING_STEP_RIAL } from '../../utils/currency'

export type TestValues = Record<string, string>
export type TestPricingLine = { name: string; detail: string; amount: number; missing: boolean }
export type TestPricingResult = {
  lines: TestPricingLine[]
  totalCostRial: number
  markupRial: number
  sellingPriceRial: number
  pricingLabel: string
  profitRial: number
  marginPercentage: number
  belowCost: boolean
  hasMissing: boolean
  printedAreaSellingPriceRial?: number
  wasteAreaSellingPriceRial?: number
}

export function isMachineGroupParameter(form: ServiceForm, parameter: ParameterForm) {
  return parameter.type === 'machine-reference' && form.components.some((component) => component.type === 'machine' && component.parameterKey === parameter.key)
}

export function machineGroupOptions(parameter: ParameterForm, machines: MachineRecord[]) {
  const configured = new Set(parameter.options)
  return machines.filter((machine) => machine.active && (!configured.size || configured.has(machine.id)))
}

export function machineRateOptions(form: ServiceForm, parameter: ParameterForm, parameters: ParameterForm[], machines: MachineRecord[], values: TestValues) {
  const components = form.components.filter((component) => component.type === 'machine' && component.rateParameterKey === parameter.key)
  const selectedMachines = components.map((component) => {
    const machineParameter = parameters.find((item) => item.key === component.parameterKey)
    const selectedID = values[component.parameterKey] || machineParameter?.defaultValue
    return machines.find((machine) => machine.id === selectedID && machine.active) || null
  }).filter((machine): machine is MachineRecord => Boolean(machine))
  const candidates = selectedMachines.length ? selectedMachines : machines.filter((machine) => machine.active)
  const configured = new Set(parameter.options)
  const options = new Map<string, { value: string; label: string }>()
  for (const machine of candidates) {
    for (const rate of machine.rates?.filter((item: any) => item.active) || []) {
      const value = String(rate.selectorValue || rate.name || rate.id || '').trim()
      if (value && (!configured.size || configured.has(value)) && !options.has(value)) options.set(value, { value, label: rate.name || value })
    }
  }
  return Array.from(options.values()).sort((left, right) => left.label.localeCompare(right.label))
}

export function isMachineRateParameter(form: ServiceForm, parameter: ParameterForm) {
  return parameter.type === 'choice' && form.components.some((component) => component.type === 'machine' && component.rateParameterKey === parameter.key)
}

export function isAutomaticVariationParameter(form: ServiceForm, parameter: ParameterForm) {
  return Boolean(parameter.materialSource && !parameter.materialSource.selectMaterial) || isMachineGroupParameter(form, parameter) || isMachineRateParameter(form, parameter)
}

export function isLegacyTestParameter(form: ServiceForm, parameter: ParameterForm) {
  if (parameter.type === 'material-reference' || (parameter.type === 'choice' && parameter.materialSource?.selectMaterial)) return true
  return parameter.type === 'machine-reference' && !isMachineGroupParameter(form, parameter)
}

export function visibleTestParameters(form: ServiceForm, parameters: ParameterForm[]) {
  return parameters.filter((parameter) => {
    if (parameter.key === form.finishedSize?.parameterKey) return true
    if (isLegacyTestParameter(form, parameter)) return false
    if (isAutomaticVariationParameter(form, parameter)) return true
    return parameter.type === 'integer' || parameter.type === 'decimal'
  })
}

export function testParameterLabel(form: ServiceForm, parameter: ParameterForm, parameters: ParameterForm[]) {
  if (isMachineGroupParameter(form, parameter)) {
    const rateParameter = form.components
      .filter((component) => component.type === 'machine' && component.rateParameterKey)
      .map((component) => parameters.find((item) => item.key === component.rateParameterKey))
      .find((item) => item && item.label.trim() === parameter.label.trim())
    if (rateParameter) return 'Machine'
  }
  return parameter.label || 'Parameter'
}

function number(value: string | undefined, fallback = 0) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function normalize(value: string | undefined) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '')
}

type MaterialVariantForPricing = { active: boolean; materialId: string; values: Record<string, string>; sellingPriceRial: number }

function materialFor(component: ComponentForm, parameters: ParameterForm[], values: TestValues, materials: MaterialRecord[], materialVariants: MaterialVariantForPricing[] = []) {
	if (component.type !== 'material') return null
	if (component.usageMode === 'parameter' && !component.referenceId) {
		const parameter = parameters.find((item) => item.key === component.parameterKey)
		if (parameter?.type === 'material-reference' || parameter?.materialSource?.selectMaterial) {
			const selectedID = values[component.parameterKey] || parameter?.defaultValue
			return materials.find((material) => material.id === selectedID && material.active) || null
		}
		if (parameter?.materialSource) {
			const groups = parameters.filter((item) => item.type === 'choice' && item.materialSource && !item.materialSource.selectMaterial)
			const selectedValues = Object.fromEntries(groups.map((group) => [group.key, values[group.key] || group.defaultValue]))
			if (groups.some((group) => !selectedValues[group.key])) return null
			const variant = findMaterialVariant(materialVariants, selectedValues)
			return materials.find((material) => material.id === variant?.materialId && material.active) || null
		}
		return null
  }
  return materials.find((material) => material.id === component.referenceId) || null
}

function machineFor(component: ComponentForm, parameters: ParameterForm[], values: TestValues, machines: MachineRecord[]) {
  if (component.type !== 'machine') return null
  if (component.usageMode === 'parameter' && !component.referenceId) {
    const parameter = parameters.find((item) => item.key === component.parameterKey)
    const selectedID = values[component.parameterKey] || parameter?.defaultValue
    return machines.find((machine) => machine.id === selectedID && machine.active) || null
  }
  return machines.find((machine) => machine.id === component.referenceId && machine.active) || null
}

function machineRate(component: ComponentForm, machine: MachineRecord, parameters: ParameterForm[], values: TestValues) {
  const rates = machine.rates?.length ? machine.rates : [{ id: 'default', name: 'Standard', selectorValue: '', selectorPredefinedKey: '', rateBasis: machine.rateBasis, rateRial: machine.rateRial, setupCostRial: machine.setupCostRial, active: true }]
  if (component.rateId) return rates.find((rate) => rate.id === component.rateId && rate.active) || null
  if (component.rateParameterKey) {
    const parameter = parameters.find((item) => item.key === component.rateParameterKey)
    const wanted = normalize(values[component.rateParameterKey] || parameter?.defaultValue)
    return rates.find((rate) => rate.active && [rate.selectorValue, rate.name, rate.id].some((value) => normalize(value) === wanted)) || null
  }
  return rates.find((rate) => rate.active) || rates[0] || null
}

function usageFor(component: ComponentForm, parameters: ParameterForm[], values: TestValues) {
  if (component.usageMode === 'parameter' && !((component.type === 'material' || component.type === 'machine') && !component.referenceId)) {
    return Math.max(0, number(values[component.parameterKey] || parameters.find((item) => item.key === component.parameterKey)?.defaultValue, number(component.usageQuantity, 1)))
  }
  return Math.max(0, number(component.usageQuantity, 1))
}

function selectedPricingVariation(form: ServiceForm, values: TestValues) {
  const selected = Object.fromEntries(form.parameters.map((parameter) => [parameter.key, values[parameter.key] || parameter.defaultValue]))
  return form.pricingRule.variations.find((variation) => variation.active !== false && Object.entries(variation.values).every(([key, value]) => selected[key] === value))
}

function variationPrice(form: ServiceForm, values: TestValues, quantity: number) {
  const variation = selectedPricingVariation(form, values)
  if (!variation) return 0
  if (form.pricingRule.type === 'quantity-tiers') {
    return [...variation.tiers].sort((a, b) => Number(a.minimumQuantity) - Number(b.minimumQuantity)).filter((tier) => Number(tier.minimumQuantity) <= quantity).at(-1)?.priceRial || 0
  }
  return variation.priceRial || 0
}

export function outsourcedDefaultCostRial(form: ServiceForm) {
  if (form.fulfillmentMode !== 'outsourced') return 0
  return Math.max(0, form.defaultOutsourcedCostRial) + Math.max(0, form.defaultOutsourcedShippingRial)
}

export function outsourcedDefaultLines(form: ServiceForm): TestPricingLine[] {
  if (form.fulfillmentMode !== 'outsourced') return []
  const lines: TestPricingLine[] = []
  if (form.defaultOutsourcedCostRial > 0) {
    lines.push({ name: 'Default outsourced item cost', detail: 'Service cost defaults', amount: form.defaultOutsourcedCostRial, missing: false })
  }
  if (form.defaultOutsourcedShippingRial > 0) {
    lines.push({ name: 'Default outsourced shipping', detail: 'Service cost defaults', amount: form.defaultOutsourcedShippingRial, missing: false })
  }
  return lines
}

function nestedServiceCost(service: ServiceRecord, materials: MaterialRecord[], machines: MachineRecord[], services: ServiceRecord[], visited = new Set<string>()) {
  if (visited.has(service.id)) return 0
  const next = new Set(visited).add(service.id)
  const parameters = service.parameters.map((parameter) => ({ ...parameter, type: parameter.type as ParameterForm['type'], minValue: parameter.minValue ?? null, maxValue: parameter.maxValue ?? null })) as ParameterForm[]
  const values: TestValues = Object.fromEntries(parameters.map((parameter) => [parameter.key, parameter.defaultValue || '']))
  return calculateComponents(service.components as unknown as ComponentForm[], parameters, values, materials, machines, services, service.materialVariants || [], next, service.category).totalCostRial
}

function calculateComponents(components: ComponentForm[], parameters: ParameterForm[], values: TestValues, materials: MaterialRecord[], machines: MachineRecord[], services: ServiceRecord[], materialVariants: MaterialVariantForPricing[] = [], visited = new Set<string>(), category = '') {
  let running = 0
  const lines: TestPricingLine[] = []
  const requirements = serviceCategoryRequirements(category)
  for (const component of collapseGroupedMaterialComponents(components, parameters).filter((item) => item.enabled)) {
    if (component.type === 'overhead' || component.type === 'waste') {
      const amount = Math.round(running * Math.max(0, number(component.percentage)) / 100)
      running += amount
      lines.push({ name: component.name || 'Cost component', detail: `${component.percentage || 0}% of previous costs`, amount, missing: false })
      continue
    }
    const material = materialFor(component, parameters, values, materials, materialVariants)
    const machine = machineFor(component, parameters, values, machines)
    const service = component.type === 'service' ? services.find((item) => item.id === component.referenceId && item.active) : null
    const rate = machine ? machineRate(component, machine, parameters, values) : null
    const base = component.type === 'material' ? material ? (material.highestPurchaseUnitCostRial || material.averageUnitCostRial) : 0
      : component.type === 'machine' ? rate?.rateRial || 0
      : component.type === 'service' && service ? nestedServiceCost(service, materials, machines, services, visited) : component.rateRial
    const amount = Math.round(base * usageFor(component, parameters, values) * Math.max(0, number(component.multiplier, 1)))
    const missing = (component.type === 'material' && requirements.material && !material) || (component.type === 'machine' && requirements.machine && (!machine || !rate)) || (component.type === 'service' && !service)
    const detail = component.type === 'material' ? material?.name || 'Choose a material' : component.type === 'machine' ? `${machine?.name || 'Choose a machine'}${rate ? ` · ${rate.name}` : ''}` : component.type === 'service' ? service?.name || 'Choose a service' : 'Included in estimate'
    running += amount
    lines.push({ name: component.name || 'Cost component', detail, amount, missing })
  }
  return { lines, totalCostRial: running }
}

export function calculateServiceTest(form: ServiceForm, values: TestValues, materials: MaterialRecord[], machines: MachineRecord[], services: ServiceRecord[], roundingStepRial = DEFAULT_MONETARY_ROUNDING_STEP_RIAL): TestPricingResult {
  const costs = calculateComponents(form.components, form.parameters, values, materials, machines, services, form.materialVariants, new Set<string>(), form.category)
  const outsourcedLines = outsourcedDefaultLines(form)
  const combinedCosts = {
    lines: [...costs.lines, ...outsourcedLines],
    totalCostRial: costs.totalCostRial + outsourcedDefaultCostRial(form),
  }
  const roundedCostRial = roundMoneyUp(combinedCosts.totalCostRial, roundingStepRial)
  const rule = form.pricingRule
  const quantity = number(values[rule.parameterKey] || form.parameters.find((parameter) => parameter.key === rule.parameterKey)?.defaultValue)
  const markupRial = rule.type === 'markup' ? Math.ceil(roundedCostRial * number(rule.markupPercentage) / 100) : 0
  let sellingPriceRial = 0
  let pricingLabel = 'Manual price'
  if (rule.type === 'markup') { sellingPriceRial = roundedCostRial + markupRial; pricingLabel = `Cost + markup (${rule.markupPercentage || 0}%)` }
  else if (rule.type === 'fixed-margin') { sellingPriceRial = roundedCostRial + rule.fixedMarginRial; pricingLabel = 'Cost + fixed margin' }
  else if (rule.type === 'fixed') { sellingPriceRial = rule.fixedPriceRial; pricingLabel = 'Fixed price' }
  else if (rule.type === 'variation') { sellingPriceRial = variationPrice(form, values, quantity); pricingLabel = 'Variation price' }
  else if (rule.type === 'per-unit') { sellingPriceRial = Math.ceil(quantity * rule.perUnitRateRial); pricingLabel = 'Per-unit parameter' }
  else if (rule.type === 'quantity-tiers') {
    const tier = [...rule.tiers].sort((a, b) => Number(a.minimumQuantity) - Number(b.minimumQuantity)).filter((item) => Number(item.minimumQuantity) <= quantity).at(-1)
    sellingPriceRial = rule.variations.length ? variationPrice(form, values, quantity) : tier?.priceRial || 0
    pricingLabel = 'Quantity tiers'
  }
  if (rule.type !== 'manual') sellingPriceRial = roundMoneyUp(sellingPriceRial, roundingStepRial)
  const profitRial = sellingPriceRial - roundedCostRial
  return { ...combinedCosts, totalCostRial: roundedCostRial, markupRial, sellingPriceRial, pricingLabel, profitRial, marginPercentage: sellingPriceRial ? profitRial / sellingPriceRial * 100 : 0, belowCost: rule.type !== 'manual' && sellingPriceRial < roundedCostRial, hasMissing: combinedCosts.lines.some((line) => line.missing) || ((rule.type === 'variation' || (rule.type === 'quantity-tiers' && rule.variations.length > 0)) && sellingPriceRial <= 0) }
}
