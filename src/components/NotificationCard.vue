<template>
  <transition name="notification-fade">
    <div
      v-if="show"
      :class="[
        'relative inline-flex',
        floating ? (anchor === 'absolute' ? 'absolute' : 'fixed') : 'mx-auto'
      ]"
      :style="outerStyle"
      @mouseenter="pauseTimer"
      @mouseleave="resumeTimer"
    >
      <div
        class="self-stretch h-32 px-2.5 pt-3 pb-2.5 relative bg-white rounded
                outline-[3px] outline-offset-[-3px]
               inline-flex flex-col justify-start items-start"
        :style="outlineStyle"
        role="status"
        :aria-live="type === 'error' ? 'assertive' : 'polite'"
      >
        <!-- ...the rest of your existing card content... -->
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

// NEW: control how it floats/sizes
type Anchor = 'fixed' | 'absolute'

const props = withDefaults(defineProps<{
  show?: boolean
  type?: 'info' | 'success' | 'warning' | 'error'
  title: string
  message?: string
  timeAgo?: string
  duration?: number
  status?: 'Unread' | 'Read'
  floating?: boolean
  avatarColor?: string
  /** NEW: float relative to the stage (absolute) or the viewport (fixed) */
  anchor?: Anchor
  /** NEW: horizontal inset (px) from the stage edges */
  edgePadding?: number
  /** NEW: cap the notification width */
  maxWidth?: number
  /** Optional top offset when floating */
  topOffset?: number
}>(), {
  show: false,
  type: 'info',
  message: '',
  timeAgo: '',
  duration: 0,
  status: 'Unread',
  floating: false,
  avatarColor: 'bg-neutral-800',
  anchor: 'absolute',   // <-- default to inside the MobileStage
  edgePadding: 12,      // 12px on each side
  maxWidth: 340,        // cap width below 360px stage
  topOffset: 20,
})

const emit = defineEmits<{ (e: 'close'): void }>()

// Width/position so it’s slightly narrower than the 360px stage
const outerStyle = computed(() => {
  const pad = `${props.edgePadding}px`
  const w = `calc(100% - ${props.edgePadding * 2}px)`
  const maxW = `${props.maxWidth}px`

  if (props.floating) {
    if (props.anchor === 'absolute') {
      // floats within the MobileStage box
      return {
        top: `${props.topOffset}px`,
        left: pad,
        right: pad,
        width: w,
        maxWidth: maxW,
        zIndex: 1000,
      }
    }
    // fixed to the viewport (still keeps a nice width)
    return {
      top: `${props.topOffset}px`,
      left: pad,
      right: pad,
      width: w,
      maxWidth: maxW,
      zIndex: 1000,
    }
  }
  // inline (non-floating): center and keep it narrower than the stage
  return { width: w, maxWidth: maxW }
})

// ... keep your existing timer/outline logic unchanged ...
const outlineStyle = computed(() => {
  const map = {
    info:    'rgba(125, 211, 252, 0.30)',
    success: 'rgba(167, 243, 208, 0.30)',
    warning: 'rgba(251, 191, 36,  0.30)',
    error:   'rgba(253, 164, 175, 0.30)',
  } as const
  return { outlineColor: map[props.type] }
})

// (unchanged) timer + close logic ...
let timeoutId: ReturnType<typeof setTimeout> | null = null
const paused = ref(false)
const remaining = ref(props.duration)
let lastStart = 0
function startCloseTimer(){ /* unchanged */ }
function clearCloseTimer(){ /* unchanged */ }
function pauseTimer(){ /* unchanged */ }
function resumeTimer(){ /* unchanged */ }
function closeNotification(){ clearCloseTimer(); emit('close') }
watch(() => props.show, v => { remaining.value = props.duration; paused.value = false; if (v) startCloseTimer(); else clearCloseTimer() }, { immediate: true })
onBeforeUnmount(clearCloseTimer)
</script>
