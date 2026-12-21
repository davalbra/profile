<script setup lang="ts">
import type { ProjectImage } from "@/utils/portfolio"

const props = defineProps<{ accent: string; images: ProjectImage[] }>()
const primary = computed(() => props.images[0])
const phone = computed(() =>
  props.images.find((image, index) => index > 0 && image.height > image.width),
)
</script>

<template>
  <div
    class="cover"
    :class="{ paired: phone, portrait: primary.height > primary.width }"
    :style="{ '--base': accent }"
  >
    <img
      class="main"
      :src="primary.src"
      :width="primary.width"
      :height="primary.height"
      :alt="primary.alt"
      loading="lazy"
      decoding="async"
    />
    <img
      v-if="phone"
      class="phone"
      :src="phone.src"
      :width="phone.width"
      :height="phone.height"
      :alt="phone.alt"
      loading="lazy"
      decoding="async"
    />
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  border-radius: 18px;
  overflow: hidden;
  background: linear-gradient(130deg, #fff5, transparent 65%), var(--base);
  container-type: inline-size;
}
.cover img {
  display: block;
  height: auto;
  width: 88%;
  border-radius: 1.5cqw;
  box-shadow:
    0 2cqw 5cqw #15182530,
    0 0 0 1px #12121f14;
  transition: transform 0.32s ease;
}
.paired .main {
  width: 81%;
  margin-right: 9%;
}
.cover .phone,
.portrait .main {
  border-radius: 2.7cqw;
  outline: 0.55cqw solid #212120;
}
.cover .phone {
  position: absolute;
  width: 19.5%;
  bottom: 6.5%;
  right: 5%;
}
.portrait {
  gap: 7%;
}
.portrait .main,
.portrait .phone {
  position: static;
  width: 24%;
  margin: 0;
  border-radius: 3.2cqw;
}
.portrait .main {
  margin-top: -4.5%;
}
.portrait .phone {
  margin-bottom: -4.5%;
}
@media (hover: hover) {
  a:hover .cover img {
    transform: scale(1.025);
  }
}
</style>
