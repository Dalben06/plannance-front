<script setup lang="ts">
type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
type BadgeSize = 'sm' | 'md';

const {
  variant = 'neutral',
  size = 'md',
  dot = false,
} = defineProps<{ variant?: BadgeVariant; size?: BadgeSize; dot?: boolean }>();

const base = 'inline-flex items-center gap-1.5 rounded-badge font-bold leading-none';

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'text-brand-500 bg-brand-500/20',
  success: 'text-success-500 bg-success-500/20',
  warning: 'text-warning-500 bg-warning-500/20',
  danger: 'text-danger-500 bg-danger-500/20',
  neutral: 'text-muted bg-surface-2',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-1 text-xs',
};

const dotColorClasses: Record<BadgeVariant, string> = {
  primary: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  danger: 'bg-danger-500',
  neutral: 'bg-muted',
};
</script>

<template>
  <span :class="[base, variantClasses[variant], sizeClasses[size]]">
    <span v-if="dot" :class="['h-1.5 w-1.5 rounded-full', dotColorClasses[variant]]" aria-hidden="true" />
    <slot />
  </span>
</template>
