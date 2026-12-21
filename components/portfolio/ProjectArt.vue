<script setup lang="ts">
import {
  Check,
  WifiOff,
  Flag,
  WashingMachine,
  Bomb,
  ClipboardCheck,
  ArrowLeft,
  Search,
} from "lucide-vue-next"
defineProps<{ slug: string }>()
const grid = [
  "1",
  "",
  "2",
  "1",
  "",
  "3",
  "",
  "1",
  "",
  "1",
  "f",
  "1",
  "2",
  "2",
  "1",
  "",
  "1",
  "1",
  "1",
  "1",
  "",
  "f",
  "1",
  "",
  "",
  "",
  "2",
  "",
  "2",
  "2",
  "2",
  "1",
  "",
  "2",
  "b",
  "2",
  "1",
  "",
  "1",
  "f",
  "",
  "",
  "",
  "1",
  "",
  "",
  "1",
  "1",
]
</script>

<template>
  <div class="art" :class="slug" aria-hidden="true">
    <div v-if="slug === 'lavepresto'" class="art-window">
      <div class="art-brand"><WashingMachine /> LavePresto <i /><i /><i /></div>
      <div class="art-body">
        <b>Órdenes</b> <span>+ Nueva orden</span>
        <div class="art-search"><Search />Buscar por código</div>
        <div
          v-for="(item, i) in ['Recibida', 'En lavado', 'Lista']"
          :key="item"
          class="art-order"
        >
          <strong>#00{{ 38 - i }}</strong>
          <span>{{ ["Camisas", "Edredón", "Ropa por libra"][i] }}</span>
          <small>{{ item }}</small>
        </div>
      </div>
    </div>
    <div v-else-if="slug === 'control-de-calidad'" class="art-mobile">
      <div class="art-notch"></div>
      <div class="art-app"><ArrowLeft />Inspección<WifiOff /></div>
      <div class="art-notice"><Check /> Guardado en el equipo</div>
      <div class="art-record">
        <ClipboardCheck />
        <b>Control de calidad</b>
        <p>Registro de campo</p>
        <div></div>
        <div></div>
      </div>
    </div>
    <div v-else class="art-board">
      <span v-for="(v, i) in grid" :key="i" :class="v ? 'tile-' + v : 'tile'">
        <Flag v-if="v === 'f'" fill="currentColor" />
        <Bomb v-else-if="v === 'b'" />
        <template v-else>{{ v }}</template>
      </span>
    </div>
  </div>
</template>
<style scoped>
.art {
  position: relative;
  container-type: inline-size;
  overflow: hidden;
  aspect-ratio: 1.44;
  border-radius: 20px;
  color: #182642;
  isolation: isolate;
  line-height: 1.2;
}
.art::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(#23314222 0.8px, transparent 0.9px);
  background-size: 3.5cqw 3.5cqw;
}
.art > div {
  position: absolute;
  box-shadow: 1.5cqw 3cqw 5cqw #22284930;
  transition: transform 0.4s ease;
}
.art svg {
  width: 1em;
  height: 1em;
}
.lavepresto {
  background: #b2e4dc;
}
.art-window {
  width: 84%;
  left: 9%;
  top: 17%;
  transform: rotate(-6deg);
  border: 0.55cqw solid #193d49;
  background: #fff;
  border-radius: 3cqw;
  overflow: hidden;
}
.art-brand {
  display: flex;
  gap: 1.2cqw;
  align-items: center;
  padding: 3cqw 4cqw;
  font-size: 4cqw;
  letter-spacing: -0.05em;
  font-weight: 800;
  background: #074d5f;
  color: white;
}
.art-brand i {
  background: #75b7b8;
  width: 1.6cqw;
  height: 1.6cqw;
  border-radius: 50%;
}
.art-brand i:first-of-type {
  margin-left: auto;
}
.art-brand svg {
  width: 1.12em;
  height: 1.12em;
}
.art-body {
  padding: 4.4cqw 4cqw;
  font-size: 3cqw;
}
.art-body b {
  font-size: 5.2cqw;
  letter-spacing: -0.06em;
}
.art-body > span {
  float: right;
  padding: 1.8cqw 2.5cqw;
  background: #b3f3d9;
  border-radius: 1cqw;
  font-weight: 650;
  color: #114838;
}
.art-search,
.art-order {
  display: flex;
  align-items: center;
  gap: 2cqw;
}
.art-search {
  margin: 3cqw 0 2cqw;
  background: #f5f8fa;
  color: #687988;
  border: 1px solid #e5e8ea;
  padding: 2cqw;
  border-radius: 1cqw;
}
.art-order {
  padding: 2.3cqw 0;
  border-bottom: 1px solid #e3e9e9;
}
.art-order small {
  margin-left: auto;
  border-radius: 3cqw;
  padding: 1cqw 2cqw;
  background: #ffedc7;
  color: #824909;
  font-weight: 650;
}
.art-order:nth-last-child(2) small {
  background: #dbebff;
  color: #224d98;
}
.art-order:last-child small {
  background: #dffadc;
  color: #19592b;
}
.control-de-calidad {
  background: #bfcbfc;
}
.art-mobile {
  width: 54%;
  left: 23%;
  top: 10%;
  border: 1.7cqw solid #21212b;
  border-radius: 7cqw;
  transform: rotate(7deg);
  background: #f4f7ff;
  overflow: hidden;
  padding-bottom: 6cqw;
  outline: 0.4cqw solid #888e98;
}
.art-notch {
  position: absolute;
  width: 11cqw;
  border-radius: 3cqw;
  background: #18171d;
  height: 2.6cqw;
  top: 1.6cqw;
  left: 50%;
  transform: translateX(-50%);
}
.art-app {
  padding: 8cqw 3cqw 3.4cqw;
  background: #243e8c;
  color: white;
  display: flex;
  align-items: center;
  gap: 2cqw;
  font-size: 3.6cqw;
  font-weight: 650;
}
.art-app svg:last-child {
  margin-left: auto;
}
.art-notice {
  display: flex;
  align-items: center;
  gap: 1cqw;
  margin: 3cqw;
  padding: 2cqw;
  font-size: 2.7cqw;
  background: #d6eddf;
  color: #155839;
  border-radius: 1cqw;
  font-weight: 600;
}
.art-record {
  padding: 3cqw;
  background: white;
  color: #182648;
  margin: 0 3cqw;
  font-size: 3.7cqw;
  border-radius: 2cqw;
}
.art-record svg {
  width: 6cqw;
  height: 6cqw;
  color: #3361bb;
  margin-bottom: 2cqw;
}
.art-record p {
  font-size: 2.8cqw;
  color: #586178;
  margin: 1cqw 0 3cqw;
}
.art-record div {
  height: 6cqw;
  background: #f0f3fa;
  margin: 1cqw 0;
  border-radius: 1cqw;
}
.buscamina-competitivo {
  background: #ffd49d;
}
.art-board {
  width: 82%;
  left: 10%;
  top: 14%;
  padding: 2.5cqw;
  background: #272727;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 0.6cqw;
  border-radius: 3cqw;
  transform: rotate(-7deg);
}
.art-board span {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  font: bold 5.3cqw/1 var(--mono);
  border-radius: 0.9cqw;
  background: #f9f6e9;
  color: #2065b5;
}
.art-board .tile,
.art-board .tile-f {
  background: #d8d6cb;
  box-shadow:
    inset -0.7cqw -1cqw #aeada5,
    inset 0.6cqw 0.6cqw white;
}
.art-board .tile-f {
  color: #e63912;
}
.art-board .tile-2 {
  color: #268450;
}
.art-board .tile-3 {
  color: #bd401c;
}
.art-board .tile-b {
  background: #ff5d34;
  color: #1f1e18;
}
a:hover .art > div {
  transform: rotate(0) translateY(-2%);
}
</style>
