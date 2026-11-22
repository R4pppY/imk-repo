<template>
  <div class="w-full">
    <div v-if="showLabel" class="flex justify-between items-center text-xs mb-1.5 font-medium text-slate-500">
      <span>{{ label }}</span>
      <span class="text-[#087cc1] font-semibold">{{ percentage }}%</span>
    </div>
    <div :class="['w-full bg-slate-100 rounded-full overflow-hidden', heightClass]">
      <div
        :class="['h-full transition-all duration-500 ease-out rounded-full', colorClass]"
        :style="{ width: `${Math.min(100, Math.max(0, percentage))}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  percentage: {
    type: Number,
    default: 0
  },
  label: {
    type: String,
    default: ''
  },
  showLabel: {
    type: Boolean,
    default: false
  },
  height: {
    type: String,
    default: 'md' // sm, md, lg
  },
  variant: {
    type: String,
    default: 'primary' // primary, success, accent
  }
})

const heightClass = computed(() => {
  switch (props.height) {
    case 'sm':
      return 'h-1.5'
    case 'lg':
      return 'h-3'
    case 'md':
    default:
      return 'h-2'
  }
})

const colorClass = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-emerald-500'
    case 'accent':
      return 'bg-amber-500'
    case 'primary':
    default:
      return 'bg-[#087cc1]'
  }
})
</script>
