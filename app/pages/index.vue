<template>
  <Navbar />
  <Hero />

  <div class="relative">
    <div class="grid-backdrop" />
    <main class="relative z-10 container mx-auto flex w-full flex-col items-center gap-20 px-4 py-12">
      <About />
      <Stack />
      <Projects />
      <Contact />
    </main>
  </div>

  <Footer />
  <UiBackToTop />
</template>

<script setup lang="ts">
const { public: { baseURL } } = useRuntimeConfig()
const localeHead = useLocaleHead({ seo: true })

useSchemaOrg([
  definePerson({
    name: "Matheus Mortari",
    url: baseURL,
    jobTitle: computed(() => $t("index.hero.subtitle")),
    description: computed(() => $t("index.meta.description")),
    affiliation: { "@type": "CollegeOrUniversity", "name": "Universidade de Passo Fundo (UPF)" },
    sameAs: HERO_CONTACT_LINKS.filter(l => l.label !== "Email").map(l => l.url),
  }),
])

useHead({
  title: computed(() => $t("index.meta.title")),
  link: computed(() => localeHead.value.link ?? []),
  meta: computed(() => [{ name: "description", content: $t("index.meta.description") }, ...(localeHead.value.meta ?? [])]),
})
</script>

<style scoped>
.grid-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(0, 255, 136, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 255, 136, 0.02) 1px, transparent 1px);
  background-size: 100px 100px;
}

main > *:not(.grid-backdrop) {
  position: relative;
  z-index: 1;
}
</style>
