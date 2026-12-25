<script setup lang="ts">
import { computed } from 'vue'
import { Calculator, CircleHelp, Percent } from 'lucide-vue-next'
import type { MaterialRecord } from '../../api/materials'
import type { MachineRecord } from '../../api/machines'
import type { CurrencyUnit } from '../../utils/currency'
import { formatMoney, roundMoneyUp, DEFAULT_MONETARY_ROUNDING_STEP_RIAL } from '../../utils/currency'
import type { ParameterForm, PricingRuleForm, ServiceForm } from './types'
import ServiceOverviewIdentity from './ServiceOverviewIdentity.vue'
import ServiceOverviewSection from './ServiceOverviewSection.vue'
import ServiceOrderPreview from './ServiceOrderPreview.vue'

type BreakdownItem = { name: string; amount: number; detail: string; missing: boolean }

const props = defineProps<{
  pricingRule: PricingRuleForm
  parameters: ParameterForm[]
  materials: MaterialRecord[]
  machines: MachineRecord[]
  estimatedCostRial: number
  breakdown: BreakdownItem[]
  currencyUnit: CurrencyUnit
  form: ServiceForm
  active: boolean
  roundingStepRial?: number
}>()

const selectedQuantity = computed(() => {
  const parameter = props.parameters.find((item) => item.key === props.pricingRule.parameterKey)
  const value = Number(parameter?.defaultValue || 0)
  return Number.isFinite(value) ? value : 0
})
const markupAmount = computed(() => Math.ceil(props.estimatedCostRial * (Number(props.pricingRule.markupPercentage) || 0) / 100))
const selectedTier = computed(() => {
  let selected = props.pricingRule.tiers[0]
  for (const tier of props.pricingRule.tiers) if (Number(tier.minimumQuantity) <= selectedQuantity.value) selected = tier
  return selected
})
const selectedVariation = computed(() => {
  const selected = Object.fromEntries(props.form.parameters.map((parameter) => [parameter.key, parameter.defaultValue || '']))
  return props.pricingRule.variations.find((variation) => variation.active !== false && Object.entries(variation.values).every(([key, value]) => selected[key] === value))
})
const selectedVariationPrice = computed(() => {
	if (props.pricingRule.type === 'variation') return selectedVariation.value?.priceRial || 0
	if (props.pricingRule.type === 'quantity-tiers' && selectedVariation.value) {
		let selected = selectedVariation.value.tiers[0]
		for (const tier of selectedVariation.value.tiers) if (Number(tier.minimumQuantity) <= selectedQuantity.value) selected = tier
		return selected?.priceRial || 0
	}
	return 0
})
const selectedSellingPriceReady = computed(() => props.pricingRule.type !== 'roll-area' && ((props.pricingRule.type !== 'variation' && !(props.pricingRule.type === 'quantity-tiers' && props.pricingRule.variations.length > 0)) || selectedVariationPrice.value > 0))
const sellingPrice = computed(() => {
  switch (props.pricingRule.type) {
    case 'markup': return roundMoneyUp(props.estimatedCostRial + markupAmount.value, props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'fixed-margin': return roundMoneyUp(props.estimatedCostRial + props.pricingRule.fixedMarginRial, props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'fixed': return roundMoneyUp(props.pricingRule.fixedPriceRial, props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'quantity-tiers': return roundMoneyUp(props.pricingRule.variations.length ? selectedVariationPrice.value : selectedTier.value?.priceRial || 0, props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'variation': return roundMoneyUp(selectedVariationPrice.value, props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'per-unit': return roundMoneyUp(Math.ceil(selectedQuantity.value * props.pricingRule.perUnitRateRial), props.roundingStepRial || DEFAULT_MONETARY_ROUNDING_STEP_RIAL)
    case 'roll-area': return 0
    default: return 0
  }
})
const methodLabel = computed(() => ({ markup: 'Markup', 'fixed-margin': 'Fixed margin', fixed: 'Fixed price', 'quantity-tiers': 'Quantity tiers', variation: 'Variation prices', 'per-unit': 'Per-unit rate', 'roll-area': 'Roll area rates', manual: 'Manual price' }[props.pricingRule.type] || 'Pricing'))
</script>

<template>
  <section class="min-w-0 space-y-4" :aria-label='$t("Live pricing preview")'>
    <ServiceOverviewIdentity :form="form" :active="active" />

    <ServiceOverviewSection :title='$t("Cost estimate")' :description='$t("The estimated cost used by the selected pricing method.")'>
      <template #meta><Calculator :size="16" class="text-primary" aria-hidden="true" /></template>
      <div v-if="breakdown.length" class="mt-3 space-y-2">
        <div v-for="item in breakdown" :key="item.name" class="flex min-w-0 items-center gap-2 text-sm"><span class="size-2 shrink-0 rounded-full" :class="item.missing ? 'bg-warning' : 'bg-primary'"></span><span class="min-w-0 flex-1 truncate">{{ $ui(item.name) }}</span><span class="shrink-0 tabular-nums" :class="item.missing ? 'text-warning' : ''">{{ $ui(item.missing ? 'Needs setup' : formatMoney(item.amount, currencyUnit)) }}</span></div>
      </div>
      <div class="mt-3 flex items-center justify-between gap-3 border-t border-base-300/75 pt-2.5 text-sm"><span class="font-medium">{{ $t("Total cost") }}</span><strong class="text-base tabular-nums">{{ formatMoney(estimatedCostRial, currencyUnit) }}</strong></div>
    </ServiceOverviewSection>

    <ServiceOverviewSection :title='$t("Selling price")' :description='$t("The current selling-price result for this service.")'>
      <div class="flex items-center justify-between gap-3 text-sm"><span>{{ $ui(methodLabel) }}{{ $ui(pricingRule.type === 'markup' ? ` (${pricingRule.markupPercentage || 0}%)` : '') }}</span><span v-if="pricingRule.type === 'markup'" class="tabular-nums">{{ formatMoney(markupAmount, currencyUnit) }}</span><span v-else-if="pricingRule.type === 'fixed-margin'" class="tabular-nums">{{ formatMoney(pricingRule.fixedMarginRial, currencyUnit) }}</span></div>
      <div v-if="pricingRule.type === 'roll-area'" class="mt-2 space-y-1 text-xs text-base-content/60"><p>{{ $t("Printed area rate:") }} {{ formatMoney(pricingRule.printedAreaRateRial, currencyUnit) }} / m²</p><p>{{ $t("Waste area rate:") }} {{ formatMoney(pricingRule.wasteAreaRateRial, currencyUnit) }} / m²</p></div>
      <div class="mt-3 flex items-center justify-between gap-3 border-t border-base-300/75 pt-2.5"><span class="font-semibold">{{ $t("Selling price") }}</span><strong class="text-lg text-success tabular-nums">{{ $ui(pricingRule.type === 'manual' ? 'Set in order' : pricingRule.type === 'roll-area' ? 'See Test step' : !selectedSellingPriceReady ? 'Needs setup' : formatMoney(sellingPrice, currencyUnit)) }}</strong></div>
    </ServiceOverviewSection>

    <ServiceOverviewSection :title='$t("Pricing method")' :description='$t("How the selling price is calculated.")'>
      <div class="flex items-start gap-3 text-sm"><span class="grid size-8 shrink-0 place-items-center rounded-box bg-primary/15 text-primary"><Percent :size="16" aria-hidden="true" /></span><p class="text-xs leading-5 text-base-content/60">{{ $ui(pricingRule.type === 'manual' ? 'Operators choose the final price for each order.' : `The ${$ui(methodLabel.toLowerCase())} is applied after the estimated cost is calculated.`) }}</p></div>
    </ServiceOverviewSection>
    <ServiceOrderPreview :form="form" :materials="materials" :machines="machines" :currency-unit="currencyUnit" :show-identity="false" :show-material-estimate="false" :active="active" />
    <div class="flex items-start gap-2 border-t border-base-300 pt-3 text-xs leading-5 text-base-content/65"><CircleHelp class="mt-0.5 shrink-0 text-info" :size="15" aria-hidden="true" /><span>{{ $t("Try different parameter values in the Test step to see how the price changes.") }}</span></div>
  </section>
</template>
