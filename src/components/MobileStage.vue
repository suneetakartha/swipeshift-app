<template>
  <!-- full-screen centerer -->
  <section class="grid place-items-center min-h-screen bg-black">
    <!-- fixed-size "phone" stage -->
    <div
      class="relative overflow-hidden bg-[#6B9AC4]"
      :style="{
        width: w + 'px',
        height: h + 'px',
        '--footer-h': footerHeight + 'px'
      }"
    >
      <!-- scrollable page content with bottom padding so footer doesn't cover it -->
      <div
        class="absolute inset-0 overflow-y-auto"
        :style="{ paddingBottom: `calc(var(--footer-h) + env(safe-area-inset-bottom))` }"
      >
        <slot />
      </div>

      <!-- footer area inside the stage -->
      <div
        class="absolute inset-x-0 bottom-0"
        :style="{
          height: `calc(var(--footer-h) + env(safe-area-inset-bottom))`,
          paddingBottom: 'env(safe-area-inset-bottom)'
        }"
      >
        <slot name="footer" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  w?: number
  h?: number
  /** visual height reserved for the footer slot (px) */
  footerHeight?: number
}>(), {
  w: 360,  // match your other screens
  h: 780,
  footerHeight: 64, // tweak to your NavBar height
})
</script>
