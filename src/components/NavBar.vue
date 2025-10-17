<template>
  <nav class="w-full bg-white shadow-[0_-4px_6px_0_rgba(0,0,0,0.10)] inline-flex justify-between items-center">
    <button
      v-for="t in tabs"
      :key="t.key"
      type="button"
      :aria-current="modelValue === t.key ? 'page' : undefined"
      @click="onSelect(t.key)"
      :class="['flex-1 py-1.5 inline-flex flex-col justify-end items-center', modelValue === t.key ? 'bg-neutral-100' : 'bg-white']"
    >
      <i :class="['pi', t.icon, modelValue === t.key ? 'text-black' : 'text-slate-400', 'text-[20px] leading-none']" />
      <span :class="['text-[8px] font-medium mt-0.5', modelValue === t.key ? 'text-black' : 'text-slate-400']">{{ t.label }}</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import 'primeicons/primeicons.css' // <— ensures icons render even if not imported globally
import { useRouter } from 'vue-router'

type TabKey = 'home' | 'shifts' | 'new' | 'reports' | 'notifications'
const tabs: ReadonlyArray<{ key: TabKey; label: string; icon: string }> = [
  { key: 'home',          label: 'Home',          icon: 'pi-home' },
  { key: 'shifts',        label: 'Shifts',        icon: 'pi-user-plus' },
  { key: 'new',           label: 'New',           icon: 'pi-plus' },
  { key: 'reports',       label: 'Reports',       icon: 'pi-chart-bar' },
  { key: 'notifications', label: 'Notifications', icon: 'pi-bell' },
]

const props = withDefaults(defineProps<{
  modelValue?: TabKey
  routes?: Partial<Record<TabKey, string | { name: string }>>
}>(), { modelValue: 'home' })

const emit = defineEmits<{ (e: 'update:modelValue', v: TabKey): void; (e: 'select', v: TabKey): void }>()
const router = useRouter()

function onSelect(k: TabKey) {
  emit('update:modelValue', k)
  emit('select', k)
  const dest = props.routes?.[k]
  if (dest) typeof dest === 'string' ? router.push(dest) : router.push(dest)
}
</script>
