<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@/ui/icons';
import {
  addCalendarMonths,
  buildCalendarGrid,
  formatIsoDate,
  getMonthStart,
  getWeekdayShortLabels,
  isDateInRange,
  isSameCalendarDay,
  normalizeToNoon,
  parseDateValue,
} from './date-picker/datePickerUtils';
import type { WeekStartsOn } from '@/types/types.p';

type ModelValue = string | Date | null | undefined;

const props = withDefaults(
  defineProps<{
    modelValue: ModelValue;
    label?: string;
    hint?: string;
    error?: string | boolean;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;

    weekStartsOn?: WeekStartsOn; // 0=Sun, 1=Mon
    min?: string | Date;
    max?: string | Date;
  }>(),
  {
    placeholder: 'Select date',
    disabled: false,
    required: false,
    weekStartsOn: 0,
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', v: string | Date | null): void;
}>();

const isPopoverOpen = ref(false);

const selectedDay = computed<Date | null>(() => parseDateValue(props.modelValue));
const today = normalizeToNoon(new Date());

const minAllowedDate = computed<Date | null>(() => parseDateValue(props.min));
const maxAllowedDate = computed<Date | null>(() => parseDateValue(props.max));

const viewMonth = ref<Date>(
  selectedDay.value ? getMonthStart(selectedDay.value) : getMonthStart(today),
);

watch(
  () => props.modelValue,
  (nextValue) => {
    const nextDate = parseDateValue(nextValue);
    if (nextDate) viewMonth.value = getMonthStart(nextDate);
  },
);

const weekdayLabels = computed(() => getWeekdayShortLabels(props.weekStartsOn));
const calendarDays = computed(() => buildCalendarGrid(viewMonth.value, props.weekStartsOn));

const monthLabel = computed(() =>
  new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(viewMonth.value),
);

const inputLabel = computed(() => {
  if (!selectedDay.value) return '';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(selectedDay.value);
});

function isDateSelectable(day: Date): boolean {
  return isDateInRange(day, minAllowedDate.value, maxAllowedDate.value);
}

function closePopover(): void {
  isPopoverOpen.value = false;
}

function togglePopover(): void {
  if (props.disabled) return;
  isPopoverOpen.value = !isPopoverOpen.value;
}

function goToPreviousMonth(): void {
  viewMonth.value = addCalendarMonths(viewMonth.value, -1);
}

function goToNextMonth(): void {
  viewMonth.value = addCalendarMonths(viewMonth.value, 1);
}

function selectDate(day: Date): void {
  if (!isDateSelectable(day)) return;

  const current = props.modelValue;
  if (current instanceof Date) {
    emit('update:modelValue', new Date(day.getTime()));
  } else {
    emit('update:modelValue', formatIsoDate(day));
  }
  closePopover();
}
</script>

<template>
  <div class="relative w-full">
    <label v-if="label" class="mb-1.5 block text-sm font-semibold text-fg">
      {{ label }}
      <span v-if="required" class="text-danger-500">*</span>
    </label>

    <button data-testid="datepicker-trigger" type="button" class="w-full text-left" :disabled="disabled"
      @click="togglePopover">
      <div class="flex items-center gap-2 rounded-input border bg-surface-input px-3.5 py-2.5 text-sm shadow-sm transition
               placeholder:text-placeholder focus-within:ring-2 focus-within:ring-brand-300/30
               disabled:bg-surface-1 disabled:text-muted disabled:cursor-not-allowed"
        :class="[error ? 'border-danger-500' : 'border-[--color-border-default]']">
        <CalendarIcon class="h-5 w-5 text-muted" />
        <span class="flex-1 truncate" :class="inputLabel ? 'text-fg' : 'text-placeholder'">
          {{ inputLabel || placeholder }}
        </span>
        <span class="text-muted" aria-hidden="true">▾</span>
      </div>
    </button>

    <p v-if="error && typeof error === 'string'" class="mt-1.5 text-sm text-danger-500">
      {{ error }}
    </p>
    <p v-else-if="hint" class="mt-1.5 text-sm text-muted">
      {{ hint }}
    </p>

    <!-- Popover -->
    <div v-if="isPopoverOpen" data-testid="datepicker-popover"
      class="absolute z-40 mt-2 w-full max-w-sm rounded-input border border-[--color-border-default] bg-surface-1 shadow-xl">
      <div class="flex items-center justify-between gap-2 p-3 border-b border-[--color-border-default]">
        <button data-testid="datepicker-prev" type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-[--color-border-default] hover:bg-surface-2"
          @click="goToPreviousMonth">
          <ChevronLeftIcon class="h-5 w-5" />
        </button>

        <div data-testid="datepicker-month-title" class="text-sm font-semibold text-fg">
          {{ monthLabel }}
        </div>

        <button data-testid="datepicker-next" type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-[--color-border-default] hover:bg-surface-2"
          @click="goToNextMonth">
          <ChevronRightIcon class="h-5 w-5" />
        </button>
      </div>

      <div class="p-3">
        <div class="grid grid-cols-7 gap-1 text-xs text-muted mb-2">
          <div v-for="d in weekdayLabels" :key="d" class="text-center py-1">{{ d }}</div>
        </div>

        <div class="grid grid-cols-7 gap-1">
          <button v-for="day in calendarDays" :key="formatIsoDate(day)" type="button"
            class="h-9 w-9 rounded-btn text-sm transition" :data-date="formatIsoDate(day)" :class="[
              day.getMonth() === viewMonth.getMonth() ? 'text-fg' : 'text-placeholder',
              isSameCalendarDay(day, today) ? 'ring-1 ring-brand-500/40' : '',
              selectedDay && isSameCalendarDay(day, selectedDay) ? 'bg-brand-500 text-white' : 'hover:bg-surface-2',
              !isDateSelectable(day) ? 'opacity-40 pointer-events-none' : '',
            ]" @click="selectDate(day)">
            {{ day.getDate() }}
          </button>
        </div>

        <div class="mt-3 flex justify-end">
          <button data-testid="datepicker-close" type="button"
            class="rounded-btn border border-[--color-border-default] px-3 py-2 text-sm hover:bg-surface-2" @click="closePopover">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
