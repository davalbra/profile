<script setup lang="ts">
import { Chrome, Loader2, LogOut, X } from "lucide-vue-next"

/** Services, Components */
const { user, loading, error, isAuthenticated, loginWithGoogle, logout } =
  useAuth()
const { $fbAuth } = useNuxtApp()

/** DefineModel, Ref, Computed */
const abierto = defineModel<boolean>({ required: true })
const dialogo = ref<HTMLDialogElement>()
const pendiente = ref(false)
const errorLocal = ref<string | null>(null)

/** Functions */
const cerrar = () => {
  abierto.value = false
}

const manejarIngresoGoogle = async () => {
  pendiente.value = true
  errorLocal.value = null

  try {
    await loginWithGoogle()
  } catch (reason) {
    errorLocal.value =
      reason instanceof Error
        ? reason.message
        : "No se pudo iniciar sesión con Google."
  } finally {
    pendiente.value = false
  }
}

const manejarCierreSesion = async () => {
  pendiente.value = true
  errorLocal.value = null

  try {
    await logout()
    cerrar()
  } catch (reason) {
    errorLocal.value =
      reason instanceof Error ? reason.message : "No se pudo cerrar la sesión."
  } finally {
    pendiente.value = false
  }
}

/** Vue */
watch(
  abierto,
  (estaAbierto) => {
    if (!import.meta.client) {
      return
    }

    document.body.style.overflow = estaAbierto ? "hidden" : ""
    if (estaAbierto) dialogo.value?.showModal()
    else dialogo.value?.close()
  },
  { flush: "post" },
)

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ""
  }
})
</script>

<template>
  <dialog
    ref="dialogo"
    class="m-auto w-[calc(100%-2rem)] max-w-md rounded-[28px] bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    aria-labelledby="acceso-titulo"
    @close="cerrar"
    @click.self="cerrar"
  >
    <div
      v-if="abierto"
      class="w-full max-w-md rounded-[28px] border border-white/10 bg-[#101922] p-6 text-slate-100 shadow-2xl"
    >
      <div class="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 id="acceso-titulo" class="text-xl font-semibold text-white">
            Acceso privado
          </h2>
          <p class="mt-1 text-sm text-slate-400">
            Panel de herramientas para cuentas autorizadas.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 text-slate-400 transition hover:text-white"
          aria-label="Cerrar modal"
          @click="cerrar"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div
        v-if="error || errorLocal"
        class="mb-4 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-200"
      >
        {{ errorLocal || error }}
      </div>

      <div
        v-if="loading"
        class="flex min-h-20 items-center justify-center gap-2 text-sm text-slate-400"
      >
        <Loader2 class="h-4 w-4 animate-spin" />
        Cargando autenticación...
      </div>

      <div v-else-if="user" class="space-y-4">
        <div
          class="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200"
        >
          Sesión activa como <strong>{{ user.email }}</strong>
        </div>
        <NuxtLink
          v-if="isAuthenticated"
          to="/dashboard"
          class="flex min-h-11 items-center justify-center rounded-2xl bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-200"
          @click="cerrar"
        >
          Abrir panel
        </NuxtLink>
        <button
          type="button"
          class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-rose-400/40 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="pendiente"
          @click="manejarCierreSesion"
        >
          <Loader2 v-if="pendiente" class="h-4 w-4 animate-spin" />
          <LogOut v-else class="h-4 w-4" />
          Cerrar sesión
        </button>
      </div>

      <button
        v-else
        type="button"
        class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        :disabled="pendiente || !$fbAuth"
        @click="manejarIngresoGoogle"
      >
        <Loader2 v-if="pendiente" class="h-4 w-4 animate-spin" />
        <Chrome v-else class="h-4 w-4" />
        Continuar con Google
      </button>
    </div>
  </dialog>
</template>
