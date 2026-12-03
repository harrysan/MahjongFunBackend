<script setup lang="ts">
import Tile from './Tile.vue'
import { tileName } from '../tiles'

const groups = [
  { name: 'Titik', start: 0, count: 9, copies: 4 },
  { name: 'Bambu', start: 9, count: 9, copies: 4 },
  { name: 'Karakter (Hanzi)', start: 18, count: 9, copies: 4 },
  { name: 'Angin', start: 27, count: 4, copies: 4 },
  { name: 'Naga', start: 31, count: 3, copies: 4 },
  { name: 'Bunga', start: 34, count: 4, copies: 1 },
  { name: 'Musim', start: 38, count: 4, copies: 1 },
]
</script>

<template>
  <div class="tile-reference">
    <p>42 jenis, 144 tile. Hanya tile angka dalam jenis yang sama bisa membentuk urutan Chi.</p>
    <section v-for="group in groups" :key="group.start" class="tile-group">
      <h3>{{ group.name }} <small>· {{ group.copies }} per jenis</small></h3>
      <ul>
        <li v-for="n in group.count" :key="n">
          <Tile :kind="group.start + n - 1" size="sm" />
          <span>{{ group.start < 27 ? n : tileName(group.start + n - 1) }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.tile-reference { --tile-w: 46px; }
.tile-reference p { margin: 4px 0 10px; }
.tile-group { padding: 8px 0; border-top: 1px solid #527260; }
.tile-group h3 { margin: 0 0 8px; color: #ffdf89; font-size: 14px; }
.tile-group small { color: #cfe3d6; font-weight: 400; }
.tile-group ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(48px, 1fr));
  gap: 8px 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tile-group li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;
  font-size: 12px;
}
</style>
