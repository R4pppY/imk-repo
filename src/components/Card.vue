<template>
  <div
    :class="[
      'bg-white rounded-2xl border transition-all duration-200',
      border ? 'border-slate-200/80' : 'border-transparent',
      hover ? 'hover:border-sky-300 hover:shadow-md cursor-pointer' : 'shadow-sm',
      paddingClasses,
      customClass
    ]"
  >
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  border: {
    type: Boolean,
    default: true
  },
  hover: {
    type: Boolean,
    default: false
  },
  padding: {
    type: String,
    default: 'normal' // none, sm, normal, lg
  },
  customClass: {
    type: String,
    default: ''
  }
})

const paddingClasses = computed(() => {
  switch (props.padding) {
    case 'none':
      return 'p-0'
    case 'sm':
      return 'p-3 sm:p-4'
    case 'lg':
      return 'p-6 sm:p-8'
    case 'normal':
    default:
      return 'p-4 sm:p-6'
  }
})
</script>
