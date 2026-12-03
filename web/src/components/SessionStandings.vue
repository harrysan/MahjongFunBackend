<script setup lang="ts">
import { computed } from 'vue'
import type { RoomState } from '../types'

const props = defineProps<{ room: RoomState }>()
const standings = computed(() => props.room.seats
  .filter((seat) => seat.kind !== 'empty')
  .sort((a, b) => b.wins - a.wins || a.seat - b.seat))
</script>

<template>
  <p class="round">Ronde {{ room.round }}</p>
  <ul class="standings">
    <li v-for="seat in standings" :key="seat.seat">
      <span>
        {{ seat.seat === room.your_seat ? 'Kamu' : seat.name }}
        <small v-if="room.last_winner === seat.seat" class="winner">Hu terakhir</small>
      </span>
      <strong>{{ seat.wins }} menang</strong>
    </li>
  </ul>
</template>

<style scoped>
.round { margin: 0 0 4px; font-size: 13px; font-weight: 700; }
.standings { list-style: none; margin: 0; padding: 0; }
.standings li { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; }
.standings li + li { border-top: 1px solid currentColor; border-top-color: color-mix(in srgb, currentColor 25%, transparent); }
.standings strong { flex: none; }
.winner {
  display: inline-block;
  border-radius: 4px;
  padding: 0 4px;
  background: #f2d383;
  color: #392a0c;
  font-size: 10px;
  white-space: nowrap;
}
</style>
