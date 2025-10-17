<script setup lang="ts">
import { ref } from 'vue'
import MobileStage from '@/components/MobileStage.vue'
import NavBar from '@/components/NavBar.vue'
import NotificationCard from '@/components/NotificationCard.vue'
import ShiftCard from '@/components/ShiftCard.vue'

const tab = ref<'home'|'shifts'|'new'|'reports'|'notifications'>('home')
const show = ref(true)
function handleClose() { show.value = false }
function openMenu() {}
function openChecklist() {}
</script>

<template>
  <MobileStage>
      <NotificationCard
          :show="show"
          floating
          anchor="absolute"
          :edgePadding="12"
          :maxWidth="340"
          :duration="0"
          type="warning"
          title="SwipeSchedules are ready for review"
          message="Workers submitted availability for the next 2 weeks..."
          timeAgo="10 minutes ago"
          status="Unread"
          @close="show = false"
      />
      <h1 class="text-xl font-semibold mt-4">Home</h1>
      <p class="text-white/70 mt-2">Welcome back!</p>

    <div class="p-4">
      <ShiftCard
        site="Site 2"
        shiftTitle="Shift 1"
        dateLabel="Tomorrow"
        timeLabel="10:00 am – 3:00 pm"
        staffedLabel="Fully Staffed"
        checklistLabel="Set up Prep Checklist"
        @menu="openMenu"
        @checklist="openChecklist"
      />
    </div>
    
    <!-- Your page body goes here -->
    <h1 class="text-xl font-semibold mt-4">SwipeSource Shifts</h1>
    <p class="text-white/70 mt-2">Upcoming SwipeSource Workers</p>

    <div class="p-4">
      <ShiftCard
        site="Site 2"
        shiftTitle="Shift 1"
        dateLabel="Tomorrow"
        timeLabel="10:00 am – 3:00 pm"
        staffedLabel="Fully Staffed"
        checklistLabel="Set up Prep Checklist"
        @menu="openMenu"
        @checklist="openChecklist"
      />
    </div>

    <!-- Fixed bottom nav -->
    <template #footer>
       <NavBar
        v-model="tab"
        :routes="{
          home: { name: 'home' },
          shifts: '/shifts',
          new: '/new',
          reports: '/reports',
          notifications: '/notifications'
        }"
      />
    </template>
  </MobileStage>
</template>
