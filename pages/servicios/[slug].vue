<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next"
import { profile, projects, services } from "@/utils/portfolio"
import PortfolioDetail from "@/components/portfolio/Detail.vue"
import ProjectCover from "@/components/portfolio/ProjectCover.vue"

definePageMeta({ layout: "portfolio", key: (route) => route.path })
const route = useRoute()
const service = services.find((item) => item.slug === route.params.slug)
if (!service)
  throw createError({
    statusCode: 404,
    statusMessage: "Servicio no encontrado",
  })
const example = projects.find((item) => item.slug === service.example)
usePortfolioSeo({
  path: "/servicios/" + service.slug,
  name: service.name,
  title: service.title + " | David Bravo",
  description: service.description,
  type: "Service",
  section: "Servicios",
})
</script>

<template>
  <PortfolioDetail
    section="Servicios"
    :name="service.name"
    :title="service.title"
    :intro="service.intro"
    :steps="service.steps"
    :takeaway="service.takeaway"
    :related="
      example
        ? {
            label: 'Ver proyecto',
            title: example.name,
            href: '/proyectos/' + example.slug,
          }
        : {
            label: 'Más información',
            title: 'Mi experiencia',
            href: '/#sobre-mi',
          }
    "
  >
    <template #aside>
      <NuxtLink
        v-if="example"
        :to="'/proyectos/' + example.slug"
        :aria-label="'Ver el proyecto ' + example.name"
      >
        <ProjectCover :accent="example.accent" :images="example.gallery" />
      </NuxtLink>
      <div v-if="service.slug === 'automatizacion-e-ia'" class="source">
        <h2>Fotos para un catálogo</h2>
        <p>
          Creé una herramienta que recibe el enlace de una imagen, la convierte
          a AVIF y devuelve el archivo junto con el ahorro de espacio. Se puede
          integrar en un catálogo para preparar cada foto al subir un producto.
        </p>
        <a
          class="pf-text"
          :href="
            profile.github +
            '/profile/blob/main/lib/mcp/tools/optimize-image.ts'
          "
          >Código en GitHub <ArrowUpRight :size="16"
        /></a>
      </div>
    </template>
  </PortfolioDetail>
</template>

<style scoped>
.source {
  border-radius: 18px;
  background: color-mix(in srgb, var(--hot) 10%, var(--paper));
  padding: 28px;
}
.source h2 {
  font-size: 28px;
}
.source p {
  line-height: 1.65;
  margin: 15px 0;
}
</style>
