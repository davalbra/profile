<script setup lang="ts">
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Copy,
  Check,
  LockKeyhole,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-vue-next"
import { profile, projectEmail } from "@/utils/portfolio"
import "@/assets/css/portfolio.css"

const menu = ref(false)
const privateOpen = ref(false)
const dark = ref(false)
const copyState = ref<"idle" | "copied" | "manual">("idle")
const sections = [
  ["projects", "Proyectos"],
  ["servicios", "Servicios"],
  ["sobre-mi", "Sobre mí"],
]
const menuButton = ref<HTMLButtonElement>()
const navigation = ref<HTMLElement>()
let resetCopy: ReturnType<typeof setTimeout>

onMounted(() => {
  dark.value = localStorage.getItem("portfolio-theme") === "dark"
})
onBeforeUnmount(() => clearTimeout(resetCopy))

function toggleTheme() {
  dark.value = !dark.value
  localStorage.setItem("portfolio-theme", dark.value ? "dark" : "light")
}

async function toggleMenu() {
  menu.value = !menu.value
  if (menu.value) {
    await nextTick()
    navigation.value?.querySelector("a")?.focus({ preventScroll: true })
  }
}

function closeOnEscape() {
  if (!menu.value) return
  menu.value = false
  menuButton.value?.focus()
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copyState.value = "copied"
  } catch {
    copyState.value = "manual"
  }
  clearTimeout(resetCopy)
  resetCopy = setTimeout(() => {
    copyState.value = "idle"
  }, 4000)
}
</script>

<template>
  <div
    id="home"
    class="portfolio"
    :class="{ 'portfolio-dark': dark }"
    @keydown.esc="closeOnEscape"
  >
    <a href="#contenido" class="pf-skip">Saltar al contenido</a>
    <header class="pf-wrap pf-nav">
      <NuxtLink
        to="/#home"
        class="pf-logo"
        aria-label="David Bravo, inicio"
        @click="menu = false"
      >
        <img src="/davalbra.svg" width="36" height="36" alt="" />
        davalbra
      </NuxtLink>
      <nav
        id="secciones"
        ref="navigation"
        aria-label="Principal"
        class="pf-links"
        :class="{ 'pf-expanded': menu }"
      >
        <NuxtLink
          v-for="[id, name] in sections"
          :key="id"
          :to="'/#' + id"
          aria-current-value="false"
          @click="menu = false"
          >{{ name }}</NuxtLink
        >
      </nav>
      <div class="pf-nav-tools">
        <button
          type="button"
          class="pf-icon"
          :aria-label="dark ? 'Activar tema claro' : 'Activar tema oscuro'"
          @click="toggleTheme"
        >
          <Sun v-if="dark" :size="20" /><Moon v-else :size="20" />
        </button>
        <a href="#contact" class="pf-button pf-small" @click="menu = false"
          >Hablemos <ArrowUpRight :size="18"
        /></a>
        <button
          ref="menuButton"
          class="pf-icon pf-hamburger"
          type="button"
          aria-controls="secciones"
          :aria-expanded="menu"
          :aria-label="menu ? 'Cerrar menú' : 'Abrir menú'"
          @click="toggleMenu"
        >
          <X v-if="menu" /><Menu v-else />
        </button>
      </div>
    </header>
    <main id="contenido" @click="menu = false">
      <slot />
    </main>
    <footer id="contact" class="pf-footer" @click="menu = false">
      <div class="pf-wrap">
        <div class="pf-contact">
          <div>
            <p class="pf-kicker">Contacto directo</p>
            <h2>¿Qué necesitas <br />resolver<span>?</span></h2>
          </div>
          <div>
            <p>
              Cuéntame cómo trabajas hoy, qué te gustaría cambiar y para cuándo
              lo necesitas. Te responderé personalmente.
            </p>
            <div class="pf-row">
              <a class="pf-email" :href="projectEmail()"
                >{{ profile.email }} <ArrowUpRight :size="21"
              /></a>
              <button
                type="button"
                class="pf-icon"
                aria-label="Copiar correo"
                title="Copiar correo"
                @click="copyEmail"
              >
                <Check v-if="copyState === 'copied'" :size="18" /><Copy
                  v-else
                  :size="18"
                />
              </button>
            </div>
            <div role="status" class="pf-copy">
              {{
                copyState === "copied"
                  ? "Correo copiado"
                  : copyState === "manual"
                    ? "Selecciona la dirección para copiarla."
                    : ""
              }}
            </div>
          </div>
        </div>
        <div class="pf-base">
          <span>David Bravo · Guayaquil, Ecuador</span>
          <div class="pf-row">
            <a :href="profile.github" aria-label="GitHub de David Bravo"
              ><Github :size="19"
            /></a>
            <a :href="profile.linkedin" aria-label="LinkedIn de David Bravo"
              ><Linkedin :size="19"
            /></a>
            <button type="button" @click="privateOpen = true">
              <LockKeyhole :size="14" />Acceso privado
            </button>
            <a href="#home" aria-label="Volver arriba"
              ><ArrowUp :size="19"
            /></a>
          </div>
        </div>
      </div>
    </footer>
    <AuthModal v-model="privateOpen" />
  </div>
</template>
<style scoped>
.pf-nav,
.pf-base,
.pf-logo,
.pf-links,
.pf-nav-tools,
.pf-base a,
.pf-base button {
  display: flex;
  align-items: center;
}
.pf-nav {
  position: relative;
  z-index: 5;
  min-height: 90px;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
}
.pf-logo {
  gap: 10px;
  flex: none;
  font: 780 29px/1 var(--display);
  letter-spacing: -0.065em;
}
.pf-links {
  gap: clamp(22px, 3.5vw, 50px);
  font-weight: 570;
  font-size: 15px;
}
.pf-links a {
  padding: 12px 0;
}
.pf-links a:hover,
.pf-base a:hover,
.pf-base button:hover {
  color: var(--hot);
}
.pf-nav-tools {
  gap: 14px;
}
.pf-hamburger {
  display: none;
}
.pf-skip {
  position: fixed;
  top: -100px;
  left: 10px;
  z-index: 90;
  padding: 16px;
  background: var(--ink);
  color: var(--paper);
}
.pf-skip:focus {
  top: 8px;
}
.pf-footer {
  color: #fffaf0;
  background: #212220;
  --line: #ffffff30;
  --ink: #fffaf0;
  --hot: #ff7247;
}
.pf-contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6%;
  align-items: center;
  padding: 82px 0 76px;
}
.pf-contact h2 {
  font-size: clamp(48px, 5.4vw, 78px);
  letter-spacing: -0.04em;
  margin-top: 22px;
}
.pf-contact h2 span {
  color: var(--hot);
}
.pf-contact p:not(.pf-kicker) {
  color: #dfdfd6;
  max-width: 440px;
  font-size: 18px;
  line-height: 1.6;
}
.pf-contact .pf-row {
  gap: 12px;
  margin-top: 22px;
  flex-wrap: nowrap;
}
.pf-email {
  display: inline-flex;
  overflow-wrap: anywhere;
  align-items: center;
  gap: 8px;
  font: 620 clamp(19px, 2.45vw, 32px) var(--display);
  letter-spacing: -0.045em;
  border-bottom: 2px solid var(--hot);
  padding: 6px 0;
}
.pf-email:hover {
  color: var(--hot);
}
.pf-copy {
  height: 1.4em;
  font-size: 14px;
  margin-top: 6px;
}
.pf-base {
  padding: 20px 0;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: space-between;
  border-top: 1px solid var(--line);
  font-size: 14px;
  color: #d2d2c9;
}
.pf-base .pf-row {
  gap: 22px;
}
.pf-base a,
.pf-base button {
  gap: 7px;
  min-height: 44px;
}
@media (max-width: 760px) {
  .pf-nav {
    min-height: 76px;
  }
  .pf-logo {
    font-size: 24px;
    gap: 7px;
  }
  .pf-logo img {
    width: 30px;
  }
  .pf-nav-tools {
    gap: 4px;
  }
  .pf-hamburger {
    display: inline-flex;
  }
  .pf-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 10px 22px;
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: 0 15px 35px #221f1614;
    border-radius: 0 0 18px 18px;
  }
  .pf-links.pf-expanded {
    display: grid;
    gap: 0;
  }
  .pf-contact {
    grid-template-columns: 1fr;
    padding: 50px 0 36px;
    gap: 24px;
  }
  .pf-base {
    gap: 10px;
  }
}
@media (max-width: 420px) {
  .pf-nav-tools {
    gap: 0;
  }
  .pf-logo {
    font-size: 21px;
  }
  .pf-logo img {
    width: 26px;
  }
  .pf-small {
    padding: 0 12px;
    min-height: 40px;
    font-size: 13px;
  }
  .pf-nav-tools .pf-icon {
    width: 36px;
  }
}
@media (max-width: 365px) {
  .pf-logo {
    font-size: 19px;
    gap: 5px;
  }
  .pf-logo img {
    width: 23px;
  }
  .pf-small svg {
    display: none;
  }
  .pf-contact h2 {
    font-size: 39px;
  }
  .pf-contact .pf-row {
    gap: 4px;
  }
  .pf-email {
    font-size: 17px;
  }
}
</style>
