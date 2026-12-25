<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { Plus, UserRound } from 'lucide-vue-next'
import { customersApi, type CustomerRecord } from '../../api/customers'
import { useWorkspaceActions } from '../../composables/useWorkspaceActions'
import { useEscapeDismiss } from '../../composables/useEscapeDismiss'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  modelValue: string
  customers: CustomerRecord[]
  label?: string
  ariaLabel?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
  created: [customer: CustomerRecord]
}>()

const root = ref<HTMLElement | null>(null)
const controlId = useId()
const query = ref(props.customers.find((customer) => customer.id === props.modelValue)?.name || '')
const focused = ref(false)
const { busy, runAction } = useWorkspaceActions()
useEscapeDismiss(focused, () => { focused.value = false; })

const activeCustomers = computed(() => props.customers.filter((customer) => customer.active || customer.id === props.modelValue))
const selectedCustomer = computed(() => activeCustomers.value.find((customer) => customer.id === props.modelValue))
const filteredCustomers = computed(() => {
  const search = query.value.trim().toLocaleLowerCase()
  if (!search) return activeCustomers.value
  return activeCustomers.value.filter((customer) =>
    [customer.name, customer.phone, customer.email].some((value) => String(value || '').toLocaleLowerCase().includes(search)),
  )
})
const exactCustomerExists = computed(() => activeCustomers.value.some((customer) => customer.name.trim().toLocaleLowerCase() === query.value.trim().toLocaleLowerCase()))
const canCreate = computed(() => Boolean(query.value.trim()) && !exactCustomerExists.value && !busy.value)

watch(() => props.modelValue, () => {
  query.value = selectedCustomer.value?.name || ''
})
watch(() => props.customers, () => {
  query.value = selectedCustomer.value?.name || query.value
}, { deep: true })

function choose(id: string) {
  emit('update:modelValue', id)
  query.value = activeCustomers.value.find((customer) => customer.id === id)?.name || ''
  focused.value = false
}

async function createCustomer() {
  const name = query.value.trim()
  if (!name || !canCreate.value) return
  const created = await runAction(() => customersApi.create({ name, phone: '', email: '', address: '', notes: '' }))
  if (!created) return
  emit('created', created)
  emit('update:modelValue', created.id)
  query.value = created.name
  focused.value = false
}

function closeOnOutsideClick(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) focused.value = false
}

onMounted(() => document.addEventListener('click', closeOnOutsideClick))
onBeforeUnmount(() => document.removeEventListener('click', closeOnOutsideClick))
</script>

<template>
  <div ref="root" class="relative flex min-w-0 flex-col gap-1">
    <label v-if="label" class="text-xs leading-4 text-base-content/65">{{ $t(label) }}</label>
    <div class="relative min-w-0">
      <input
        v-model="query"
        class="input input-bordered h-10 w-full min-w-0 ps-3 pe-12 text-start text-sm"
        :class="{ 'input-error': focused && query.trim() && !filteredCustomers.length && !canCreate }"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        :aria-label="$t(ariaLabel || label || 'Customer')"
        :aria-expanded="focused"
        :aria-controls="`customer-select-options-${controlId}`"
        :placeholder="$t('Search or enter a customer name')"
        @focus="focused = true"
        @input="emit('update:modelValue', '')"
        @keydown.enter.prevent="canCreate ? createCustomer() : filteredCustomers.length === 1 ? choose(filteredCustomers[0].id) : undefined"
      />
      <button
        v-if="canCreate"
        class="btn btn-primary btn-square btn-sm absolute left-1 top-1 z-10 size-8 min-h-8"
        type="button"
        :disabled="busy"
        :aria-label="$t('Add customer')"
        :title="$t('Add customer')"
        @mousedown.prevent
        @click="createCustomer"
      >
        <Plus :size="16" aria-hidden="true" />
      </button>
      <ul
        v-if="focused"
        :id="`customer-select-options-${controlId}`"
        class="absolute inset-x-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-box border border-base-300 bg-base-100 p-1 shadow-xl"
        role="listbox"
        :aria-label="$t(ariaLabel || label || 'Customer')"
      >
        <li>
          <button class="flex min-h-10 w-full items-center gap-2 rounded-field px-3 text-start text-sm hover:bg-base-200" type="button" role="option" :aria-selected="modelValue === ''" @mousedown.prevent @click="choose('')">
            <UserRound :size="15" class="shrink-0 text-base-content/55" aria-hidden="true" />
            {{ $t('Walk-in customer') }}
          </button>
        </li>
        <li v-for="customer in filteredCustomers" :key="customer.id">
          <button class="flex min-h-10 w-full items-center justify-between gap-3 rounded-field px-3 text-start text-sm hover:bg-base-200" type="button" role="option" :aria-selected="customer.id === modelValue" @mousedown.prevent @click="choose(customer.id)">
            <span class="min-w-0 truncate">{{ customer.name }}</span>
            <span v-if="customer.phone" class="shrink-0 text-xs text-base-content/55">{{ customer.phone }}</span>
          </button>
        </li>
        <li v-if="canCreate" class="border-t border-base-300 p-1">
          <button class="flex min-h-9 w-full items-center gap-2 rounded-field px-2 text-start text-xs text-primary hover:bg-primary/10" type="button" @mousedown.prevent @click="createCustomer">
            <Plus :size="14" aria-hidden="true" />
            {{ $t('Add customer') }} “{{ query.trim() }}”
          </button>
        </li>
        <li v-if="query.trim() && !filteredCustomers.length && !canCreate" class="px-3 py-2 text-xs text-base-content/55">{{ $t('No matching customers') }}</li>
      </ul>
    </div>
  </div>
</template>
