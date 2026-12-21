<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-vue-next"
import type { ProjectImage } from "@/utils/portfolio"

const props = defineProps<{ name: string; images: ProjectImage[] }>()
const dialog = ref<HTMLDialogElement>()
const current = ref(0)
const zoom = ref(false)
const active = computed(() => props.images[current.value])
// Agrupa de dos en dos para alinear las alturas de capturas de escritorio y móvil.
const rows = computed(() =>
  props.images.flatMap((_, i) => (i % 2 ? [] : [props.images.slice(i, i + 2)])),
)

function show(index: number) {
  current.value = (index + props.images.length) % props.images.length
  zoom.value = false
  if (!dialog.value?.open) dialog.value?.showModal()
}
</script>

<template>
  <section class="gallery" :aria-label="'Imágenes de ' + name">
    <div
      v-for="(pair, row) in rows"
      :key="pair[0].src"
      class="gallery-row"
      :class="{ phones: pair.every((image) => image.height > image.width) }"
    >
      <figure
        v-for="(image, index) in pair"
        :key="image.src"
        :class="{ portrait: image.height > image.width }"
        :style="{ flexGrow: image.width / image.height }"
      >
        <a
          :href="image.src"
          :aria-label="'Ampliar imagen. ' + image.alt"
          aria-haspopup="dialog"
          @click.exact.prevent="show(row * 2 + index)"
        >
          <img
            :src="image.src"
            :width="image.width"
            :height="image.height"
            :alt="image.alt"
            :loading="row === 0 ? 'eager' : 'lazy'"
          />
          <span><Expand :size="17" /></span>
        </a>
        <figcaption>{{ image.caption }}</figcaption>
      </figure>
    </div>
    <dialog
      ref="dialog"
      :aria-label="'Visor de ' + name"
      @click.self="dialog?.close()"
      @keydown.left.prevent="show(current - 1)"
      @keydown.right.prevent="show(current + 1)"
    >
      <div class="toolbar">
        <span>{{ name }}</span>
        <button
          type="button"
          :aria-label="zoom ? 'Ajustar a pantalla' : 'Ver a tamaño original'"
          @click="zoom = !zoom"
        >
          <ZoomOut v-if="zoom" :size="21" />
          <ZoomIn v-else :size="21" />
        </button>
        <button
          type="button"
          autofocus
          aria-label="Cerrar galería"
          @click="dialog?.close()"
        >
          <X :size="23" />
        </button>
      </div>
      <div
        :key="active.src"
        class="viewer"
        :class="{ zoom }"
        :tabindex="zoom ? 0 : undefined"
        @keydown.left.stop
        @keydown.right.stop
        @click.self="dialog?.close()"
      >
        <img
          :src="active.src"
          :alt="active.alt"
          :width="active.width"
          :height="active.height"
          loading="lazy"
        />
      </div>
      <div class="controls">
        <button
          type="button"
          aria-label="Imagen anterior"
          @click="show(current - 1)"
        >
          <ArrowLeft :size="21" />
        </button>
        <p aria-live="polite" aria-atomic="true">
          <span>{{ current + 1 }} / {{ images.length }}</span>
          {{ active.caption }}
        </p>
        <button
          type="button"
          aria-label="Imagen siguiente"
          @click="show(current + 1)"
        >
          <ArrowRight :size="21" />
        </button>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: 30px;
  margin-top: 40px;
}
.gallery-row {
  display: flex;
  align-items: start;
  gap: clamp(16px, 2.4vw, 32px);
}
.phones {
  width: 100%;
  max-width: 650px;
  margin-inline: auto;
}
figure {
  flex-basis: 0;
  min-width: 0;
}
figure a {
  display: block;
  position: relative;
  border-radius: 14px;
  cursor: zoom-in;
}
figure img {
  width: 100%;
  height: auto;
  border-radius: inherit;
  box-shadow:
    0 0 0 1px var(--line),
    0 10px 24px #1517290d;
}
figure span {
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: grid;
  place-items: center;
  background: #191a1aed;
  color: white;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  border: 1px solid #fff5;
}
figure a:is(:focus-visible, :hover) span {
  background: var(--hot);
  color: #161713;
}
figcaption {
  font-size: 15px;
  line-height: 1.45;
  color: var(--muted);
  margin-top: 14px;
}
:global(html:has(.gallery dialog[open])) {
  overflow: hidden;
}
dialog {
  width: 100%;
  height: 100dvh;
  max-width: 100%;
  max-height: 100%;
  background: transparent;
  color: white;
  margin: auto;
  padding: min(2vw, 18px);
}
dialog[open] {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 12px;
}
dialog::backdrop {
  background: #171816;
}
.toolbar,
.controls {
  display: flex;
  gap: 12px;
  align-items: center;
}
.toolbar span {
  margin-right: auto;
  font: 680 20px/1.1 var(--display);
}
dialog button {
  flex: 0 0 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: #ffffff1a;
  border-radius: 50%;
}
dialog button:hover {
  background: #ffffff36;
}
.viewer {
  display: flex;
  overflow: auto;
  overscroll-behavior: contain;
}
.viewer:focus-visible {
  outline: 2px solid var(--hot);
}
.viewer img {
  margin: auto;
  flex: none;
  object-fit: contain;
  max-height: 100%;
  max-width: 100%;
}
.viewer.zoom img {
  max-height: none;
  max-width: none;
}
.controls {
  width: min(100%, 920px);
  margin-inline: auto;
  justify-content: space-between;
  text-align: center;
}
.controls span {
  color: #ffc2a5;
  margin-right: 6px;
  white-space: nowrap;
  font-family: var(--mono);
}
@media (max-width: 760px) {
  .gallery {
    margin-top: 26px;
    gap: 24px;
  }
  .gallery-row {
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }
  figure {
    width: 100%;
    flex-basis: auto;
  }
  .portrait {
    max-width: 320px;
  }
  figcaption {
    margin-top: 10px;
    font-size: 14px;
  }
  .controls {
    font-size: 14px;
    gap: 8px;
  }
}
</style>
