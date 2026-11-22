<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 select-none min-h-[44px] min-w-[44px]',
      sizeClasses,
      variantClasses,
      fullWidth ? 'w-full' : '',
      (disabled || loading) ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'active:scale-[0.98]'
    ]"
    @click="$emit('click', $event)"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
    </svg>
    <slot name="prefix"></slot>
    <span><slot></slot></span>
    <slot name="suffix"></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary' // primary, secondary, outline, ghost, danger
  },
  size: {
    type: String,
    default: 'md' // sm, md, lg
  },
  type: {
    type: String,
    default: 'button'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  fullWidth: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-2 text-xs rounded-lg'
    case 'lg':
      return 'px-6 py-3 text-base rounded-xl font-semibold'
    case 'md':
    default:
      return 'px-4 py-2.5 text-sm rounded-xl'
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'bg-sky-50 text-[#087cc1] hover:bg-sky-100 focus:ring-[#087cc1] font-semibold'
    case 'outline':
      return 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:ring-[#087cc1] shadow-sm'
    case 'ghost':
      return 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-300'
    case 'danger':
      return 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500 shadow-sm'
    case 'success':
      return 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-sm'
    case 'primary':
    default:
      return 'bg-[#087cc1] text-white hover:bg-[#076ba6] focus:ring-[#087cc1] shadow-sm shadow-sky-500/20'
  }
})
</script>
