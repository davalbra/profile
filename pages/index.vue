<script setup lang="ts">
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Github,
  Images,
  Linkedin,
  MapPin,
  PanelsTopLeft,
  Smartphone,
  Workflow,
  Plus,
} from "lucide-vue-next"
import { profile, projects, services, projectEmail } from "@/utils/portfolio"
import ProjectCover from "@/components/portfolio/ProjectCover.vue"

definePageMeta({ layout: "portfolio" })
usePortfolioSeo({
  path: "/",
  type: "ProfilePage",
  name: profile.name,
  title: "David Bravo | Programador independiente en Ecuador",
  description:
    "Soy David Bravo, programador independiente en Guayaquil. Desarrollo sistemas web, apps Android y automatizaciones para negocios de Ecuador y Latinoamérica.",
})

const icons = [PanelsTopLeft, Smartphone, Workflow]
const questions = [
  [
    "¿Puedo contratarte para una parte de mi proyecto?",
    "Sí. Puedo trabajar en una función concreta como conectar una API, construir un reporte o agregar un formulario a una aplicación existente. Primero revisamos qué hay hecho y cómo probar el cambio.",
  ],
  [
    "¿Cómo calculas el precio y el plazo?",
    "Dependen del alcance, las integraciones y los datos que haya que trasladar. Con un ejemplo de la tarea que quieres resolver puedo definir una primera entrega y preparar una propuesta con su costo y plazo.",
  ],
  [
    "¿Trabajas con clientes fuera de Guayaquil?",
    "Sí. Trabajo de forma remota con negocios y emprendedores de Ecuador y Latinoamérica. Podemos revisar el proceso por videollamada y acordar cómo compartir avances y comentarios.",
  ],
  [
    "¿Qué necesitas para empezar?",
    "Escríbeme quién usará la solución, qué hace hoy y qué debería poder hacer después. Si tienes un ejemplo, puedes enviar una captura con los datos personales ocultos. Para la primera conversación no necesito contraseñas ni acceso a tus sistemas.",
  ],
]
</script>

<template>
  <div class="pf-wrap">
    <section class="intro" aria-labelledby="title">
      <div class="intro-copy">
        <p class="pf-kicker">{{ profile.role }}</p>
        <h1 id="title">Hola, soy<br />David Bravo<span>.</span></h1>
        <p class="intro-lead">
          Desarrollo sistemas web, apps Android y automatizaciones para negocios
          y emprendedores de Ecuador y Latinoamérica.
        </p>
        <div class="pf-row intro-actions">
          <a class="pf-button" href="#projects"
            >Ver proyectos <ArrowDown :size="19"
          /></a>
          <a class="pf-text" :href="projectEmail()"
            >Escríbeme <ArrowUpRight :size="18"
          /></a>
        </div>
      </div>
      <div class="intro-art">
        <img
          src="/estudio.svg"
          width="620"
          height="488"
          alt=""
          fetchpriority="high"
        />
      </div>
    </section>

    <section
      id="projects"
      class="pf-section works"
      aria-labelledby="work-title"
    >
      <div class="pf-heading">
        <h2 id="work-title" class="pf-section-title">Proyectos destacados</h2>
        <a class="github" :href="profile.github"
          ><Github :size="19" />Mi GitHub<ArrowUpRight :size="16"
        /></a>
      </div>
      <div class="works-grid">
        <NuxtLink
          v-for="item in projects"
          :key="item.slug"
          :to="'/proyectos/' + item.slug"
          :aria-labelledby="'title-' + item.slug"
          :aria-describedby="'summary-' + item.slug"
          class="work"
        >
          <ProjectCover :accent="item.accent" :images="item.gallery" />
          <div class="work-info">
            <div class="work-meta">
              <span>{{ item.category }}</span>
              <span
                ><Images :size="15" />{{ item.gallery.length }} imágenes</span
              >
            </div>
            <h3 :id="'title-' + item.slug">
              {{ item.name }} <ArrowUpRight :size="23" />
            </h3>
            <p :id="'summary-' + item.slug">{{ item.summary }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section
      id="servicios"
      class="pf-section split"
      aria-labelledby="service-title"
    >
      <div>
        <h2 id="service-title" class="pf-section-title">Servicios</h2>
        <p class="section-lead">
          Trabajo contigo desde la primera idea o me sumo a un sistema que ya
          tienes en marcha.
        </p>
      </div>
      <div>
        <NuxtLink
          v-for="(item, i) in services"
          :key="item.slug"
          :to="'/servicios/' + item.slug"
          class="service"
        >
          <component :is="icons[i]" :size="30" :stroke-width="1.75" />
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.summary }}</p>
          </div>
          <ArrowRight :size="22" />
        </NuxtLink>
      </div>
    </section>

    <section
      id="sobre-mi"
      class="pf-section split"
      aria-labelledby="about-title"
    >
      <div>
        <h2 id="about-title" class="pf-section-title">Sobre mí</h2>
        <p class="location"><MapPin :size="17" />Guayaquil, Ecuador</p>
      </div>
      <div class="about">
        <p>
          Soy David Bravo, desarrollador full-stack. En Industrias Pesqueras
          Santa Priscila trabajo en el sistema de gestión y en las aplicaciones
          Android para el equipo de control de calidad.
        </p>
        <p>
          Como programador freelance, me gusta empezar viendo una tarea real,
          como recibir ropa en una lavandería o registrar una inspección sin
          señal. A partir de ahí diseño una primera versión que puedas probar
          con tu equipo.
        </p>
        <p id="stack">
          Trabajo con Vue, Nuxt y Laravel para la web, Kotlin para Android y n8n
          para conectar sistemas. Si ya tienes una aplicación, podemos empezar
          por la función que te falta.
        </p>
        <div class="pf-row">
          <a :href="profile.linkedin" class="pf-text"
            ><Linkedin :size="18" /> LinkedIn <ArrowUpRight :size="16"
          /></a>
          <a :href="profile.github" class="pf-text"
            ><Github :size="18" /> GitHub <ArrowUpRight :size="16"
          /></a>
        </div>
      </div>
    </section>
    <section class="pf-section split" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" class="pf-section-title">Antes de empezar</h2>
      </div>
      <div>
        <details
          v-for="[question, answer] in questions"
          :key="question"
          name="questions"
        >
          <summary>{{ question }} <Plus :size="21" /></summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: 53% 47%;
  align-items: center;
  padding: clamp(60px, 5.25vw, 86px) 0 clamp(68px, 5.75vw, 94px);
}
.intro-copy h1 {
  font-weight: 760;
  letter-spacing: -0.07em;
  font-size: clamp(60px, 7.75vw, 111px);
  line-height: 0.96;
  margin: 25px 0;
}
.intro-copy h1 span {
  color: var(--hot);
}
.intro-lead {
  color: var(--muted);
  font-size: clamp(18px, 1.45vw, 21px);
  max-width: min(95%, 515px);
  line-height: 1.55;
  text-wrap: pretty;
}
.intro-actions {
  gap: 30px;
  margin-top: 32px;
}
.intro-art img {
  width: 100%;
  height: auto;
}
.github {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-size: 15px;
  font-weight: 650;
}
.github:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}
.works {
  padding-top: clamp(40px, 3.5vw, 55px);
}
.works-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px clamp(24px, 3vw, 44px);
}
.work {
  display: block;
  border-radius: 20px;
}
.work-info {
  margin-top: 23px;
}
.work-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font: 550 12px/1.4 var(--mono);
  letter-spacing: 0.075em;
  text-transform: uppercase;
  color: var(--muted);
}
.work-meta span:last-child {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  letter-spacing: 0;
  text-transform: none;
}
.work-info h3,
.service h3 {
  font-weight: 690;
  letter-spacing: -0.04em;
}
.work-info h3 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  font-size: clamp(21px, 2.12vw, 30px);
  margin: 9px 0 12px;
}
.work-info svg,
.service > svg:last-child,
summary svg {
  flex: none;
  transition: transform 0.2s ease;
}
.work:hover h3 svg {
  transform: translate(2px, -3px);
}
.work-info p:last-child,
.service p,
.section-lead,
.about p,
details p {
  color: var(--muted);
  line-height: 1.58;
  text-wrap: pretty;
}
.split {
  display: grid;
  grid-template-columns: 36% 1fr;
  gap: 8%;
}
.section-lead {
  font-size: 18px;
  margin-top: 19px;
  max-width: 355px;
}
.service {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: start;
  gap: 20px;
}
.service + .service,
details + details {
  padding-top: 28px;
  margin-top: 28px;
  border-top: 1px solid var(--line);
}
.service > svg:first-child {
  color: var(--hot);
}
.service:hover > svg:last-child {
  transform: translateX(5px);
}
.service p {
  margin-top: 10px;
  max-width: 490px;
  font-size: 17px;
}
.service > svg:last-child {
  margin-top: 4px;
}
.location {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 22px;
}
.about p {
  margin-bottom: 20px;
  font-size: 18px;
}
.about p:first-child {
  font-size: clamp(22px, 2vw, 29px);
  line-height: 1.35;
  letter-spacing: -0.035em;
  color: var(--ink);
}
.about .pf-row {
  gap: 26px;
}
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  list-style: none;
  font-weight: 625;
  font-size: clamp(18px, 1.4vw, 21px);
  line-height: 1.34;
}
summary::-webkit-details-marker {
  display: none;
}
details[open] summary svg {
  transform: rotate(45deg);
}
details p {
  margin-top: 14px;
  max-width: 62ch;
  font-size: 17px;
}
@media (max-width: 960px) {
  .split {
    grid-template-columns: 32% 1fr;
    gap: 6%;
  }
  .intro-actions {
    gap: 20px;
  }
}
@media (max-width: 760px) {
  .intro,
  .split,
  .works-grid {
    grid-template-columns: 1fr;
  }
  .intro {
    padding: 50px 0 43px;
    gap: 36px;
  }
  .intro-copy h1 {
    font-size: clamp(49px, 14.4vw, 88px);
    margin: 18px 0 20px;
  }
  .intro-lead {
    max-width: 520px;
  }
  .intro-art {
    width: min(100%, 440px);
    margin: auto;
  }
  .intro-actions {
    margin-top: 24px;
    gap: 24px;
  }
  .works-grid {
    gap: 38px;
  }
  .work-info {
    margin-top: 18px;
  }
  .work-info h3 {
    font-size: 28px;
  }
  .split {
    gap: 32px;
  }
  .service {
    gap: 13px;
  }
  .service > svg:first-child {
    width: 24px;
    height: 24px;
  }
  .github {
    display: none;
  }
  .section-lead {
    max-width: 100%;
  }
  .works h2 {
    font-size: clamp(27px, 7.3vw, 38px);
  }
}
@media (max-width: 370px) {
  .intro-actions {
    gap: 16px;
    font-size: 14px;
  }
  .intro-actions .pf-button {
    padding: 0 14px;
    font-size: 14px;
  }
  .intro-lead {
    font-size: 17px;
  }
}
</style>
