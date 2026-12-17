<template>
  <UiLoading :show="isLoading" />

  <div v-show="!isLoading">
    <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
  </div>
</template>

<script setup lang="ts">
const { public: { baseURL } } = useRuntimeConfig()
const localeHead = useLocaleHead({ seo: false })
const { locale } = useI18n()
const isLoading = ref(true)

onMounted(() => {
  if (document.readyState === "complete") {
    isLoading.value = false
  }
  else {
    window.addEventListener("load", () => isLoading.value = false, { once: true })
  }
})

useHead({
  htmlAttrs: { lang: computed(() => localeHead.value.htmlAttrs?.lang), dir: computed(() => localeHead.value.htmlAttrs?.dir) },
  link: [{ rel: "icon", href: "/favicon.svg" }],
  meta: computed(() => [
    { name: "description", content: $t("index.meta.description") },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { property: "og:type", content: "website" },
    { property: "og:image", content: `${baseURL}/og-image-${locale.value === "pt-BR" ? "pt" : "en"}.png` },
    { name: "google-site-verification", content: "LCOdFEOFVCM7MI46pZbQPMk1qndhd1gXesZE5JDBvcQ" },
  ]),
})
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
