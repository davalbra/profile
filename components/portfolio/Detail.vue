<script setup lang="ts">
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-vue-next"
import { projectEmail } from "@/utils/portfolio"

defineProps<{
  section: "Proyectos" | "Servicios"
  title: string
  name: string
  intro: string
  steps: string[][]
  related: { href: string; title: string; label: string }
  takeaway: string
}>()
</script>

<template>
  <article class="pf-wrap detail" :class="{ project: section === 'Proyectos' }">
    <nav class="crumbs" aria-label="Ruta de navegación">
      <NuxtLink to="/">Inicio</NuxtLink><ChevronRight :size="14" />
      <NuxtLink :to="section === 'Proyectos' ? '/#projects' : '/#servicios'">{{
        section
      }}</NuxtLink
      ><ChevronRight :size="14" />
      <span aria-current="page">{{ name }}</span>
    </nav>
    <header>
      <p class="pf-kicker">{{ name }}</p>
      <h1>{{ title }}<span>.</span></h1>
      <div>
        <p class="lead">{{ intro }}</p>
        <slot name="visit" />
      </div>
    </header>
    <slot name="gallery" />
    <div class="detail-body">
      <div class="steps">
        <slot />
        <section v-for="[heading, text] in steps" :key="heading">
          <h2>{{ heading }}</h2>
          <p>{{ text }}</p>
        </section>
      </div>
      <aside>
        <slot name="aside" />
        <NuxtLink class="related" :to="related.href">
          <span>{{ related.label }}</span>
          <b>{{ related.title }}<ArrowRight :size="21" /></b>
        </NuxtLink>
      </aside>
    </div>
    <section class="next pf-section">
      <h2 class="pf-section-title">Hablemos de tu proyecto</h2>
      <p>{{ takeaway }}</p>
      <a
        :href="
          projectEmail(
            section === 'Proyectos' ? 'un proyecto como ' + name : name,
          )
        "
        class="pf-button"
        >Consultar con David <ArrowUpRight :size="19"
      /></a>
    </section>
  </article>
</template>

<style scoped>
.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  font-size: 14px;
  color: var(--muted);
  margin: 30px 0 56px;
}
.crumbs a:hover {
  text-decoration: underline;
}
header {
  max-width: 980px;
}
.detail h1 {
  font-size: clamp(min(10.8vw, 40px), 6.3vw, 84px);
  overflow-wrap: anywhere;
  line-height: 1;
  letter-spacing: -0.063em;
  margin: 22px 0 26px;
  text-wrap: balance;
}
.detail h1 span {
  color: var(--hot);
}
.lead {
  max-width: 780px;
  font-size: clamp(19px, 1.8vw, 25px);
  line-height: 1.5;
  letter-spacing: -0.028em;
  color: var(--muted);
}
.project .crumbs {
  margin-bottom: 32px;
}
.project h1 {
  margin: 16px 0;
}
@media (min-width: 860px) {
  .project header {
    display: grid;
    align-items: center;
    grid-template-columns: 1.5fr 1fr;
    gap: 14px 6%;
    max-width: none;
  }
  .project .pf-kicker {
    grid-column: 1 / -1;
  }
  .project h1 {
    font-size: clamp(43px, 4.55vw, 65px);
    margin: 0;
  }
  .project .lead {
    font-size: clamp(18px, 1.6vw, 22px);
  }
}
.detail-body {
  display: grid;
  grid-template-columns: 1.65fr 1fr;
  gap: 9%;
  align-items: start;
  margin: 50px 0 74px;
  padding-top: 52px;
  border-top: 1px solid var(--line);
}
.steps h2,
.steps :deep(h2) {
  font-size: clamp(25px, 2.4vw, 34px);
  letter-spacing: -0.04em;
}
.steps :deep(section) {
  margin-bottom: 34px;
}
.steps section:last-of-type {
  margin-bottom: 0;
}
.steps p,
.steps :deep(p),
.next p {
  margin-top: 14px;
  font-size: 18px;
  line-height: 1.7;
  color: var(--muted);
  max-width: 65ch;
}
aside {
  display: grid;
  gap: 26px;
}
.related {
  padding: 23px 0;
  border-block: 1px solid var(--line);
  display: grid;
  gap: 12px;
}
.related span {
  text-transform: uppercase;
  letter-spacing: 0.07em;
  font: 600 12px var(--mono);
  color: var(--muted);
}
.related b {
  display: flex;
  justify-content: space-between;
  gap: 13px;
  align-items: center;
  font: 660 23px/1.25 var(--display);
  letter-spacing: -0.035em;
}
.related svg {
  flex: none;
}
.related:hover svg {
  color: var(--hot);
}
.next h2 {
  font-size: clamp(32px, 3.4vw, 48px);
}
.next p {
  margin: 20px 0 26px;
}
@media (max-width: 800px) {
  .detail-body {
    grid-template-columns: 1fr;
    gap: 32px;
    margin: 32px 0 48px;
    padding-top: 36px;
  }
  .crumbs {
    margin: 24px 0 40px;
    gap: 6px;
    font-size: 13px;
  }
  .steps p,
  .steps :deep(p),
  .next p {
    font-size: 17px;
  }
  aside {
    max-width: 480px;
  }
}
</style>
