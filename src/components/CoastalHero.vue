<script setup>
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { apartmentPhoto, beachVideo, coastPhoto, listingUrl, videoUrl } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const emit = defineEmits(["watch-video"]);
const hero = useTemplateRef("hero");
const showing = ref("praia");
const isBeach = computed(() => showing.value === "praia");
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const mobileLayout = matchMedia("(max-width: 680px)");
const reducedMotion = ref(preference.matches);
let animations;

function updateMotion(event) {
  reducedMotion.value = event.matches;
}

function resetMobilePhoto(event) {
  if (event.matches) showing.value = "praia";
}

function retirePhoto(image) {
  image.setAttribute("aria-hidden", "true");
}

onMounted(async () => {
  preference.addEventListener("change", updateMotion);
  mobileLayout.addEventListener("change", resetMobilePhoto);
  if (reducedMotion.value) return;
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"), import("gsap/ScrollTrigger"),
  ]);
  if (!hero.value) return;
  gsap.registerPlugin(ScrollTrigger);
  animations = gsap.matchMedia(hero.value);
  animations.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".coast-copy > *", {
      y: 23, opacity: .6, duration: .76, stagger: .085, ease: "power3.out",
    });
  });
  animations.add("(min-width: 780px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(".coast-shot", { scale: 1.075 }, {
      scale: 1.1,
      yPercent: 3,
      ease: "none",
      scrollTrigger: { trigger: hero.value, start: "top top", end: "bottom top", scrub: true },
    });
  });
});

onUnmounted(() => {
  preference.removeEventListener("change", updateMotion);
  mobileLayout.removeEventListener("change", resetMobilePhoto);
  animations?.revert();
});
</script>

<template>
  <section ref="hero" class="coast-hero on-dark" aria-labelledby="titulo">
    <figure class="coast-hero-image" :class="{ 'coast-hero-interior': !isBeach }">
      <div class="coast-shot">
        <Transition name="tide" :css="!reducedMotion" @before-leave="retirePhoto">
          <img v-if="isBeach" key="praia" :src="coastPhoto('praia-do-morro')" alt="Vista aérea da Praia do Morro, da orla e do mar em Guarapari" width="1280" height="854" fetchpriority="high">
          <img v-else key="ape" :src="apartmentPhoto('entrada')" alt="Entrada do apartamento, com a mesa redonda, a sala e a bancada da cozinha" width="1200" height="1600">
        </Transition>
      </div>
    </figure>
    <div class="wrap coast-hero-inner">
      <div class="coast-copy">
        <h1 id="titulo">Seu apê na <em>Praia do Morro.</em></h1>
        <p><strong>A duas quadras da beira da praia.</strong> Saia a pé do apê e chegue à orla da Praia do Morro.</p>
        <div class="hero-actions">
          <a class="button button-outline hero-apartment" href="#espaco">
            Conhecer o apartamento <IconGlyph name="down" />
          </a>
          <a class="coast-watch" :href="videoUrl(beachVideo)" target="_blank" rel="noopener noreferrer" @click="emit('watch-video', beachVideo, $event)">
            <span><IconGlyph name="play" /></span> Prévia da praia
          </a>
          <a class="button button-primary hero-booking" :href="listingUrl" target="_blank" rel="noopener noreferrer">
            Ver datas no Airbnb <IconGlyph name="out" />
          </a>
        </div>
      </div>
      <div class="coast-postcard">
        <a href="#tour" class="coast-postcard-link">
          <img :src="apartmentPhoto('sala')" alt="" width="1200" height="1600" loading="lazy">
          <span>Veja o apê por dentro <IconGlyph name="out" /></span>
        </a>
        <div class="hero-switch" role="group" aria-label="Alternar foto da abertura">
          <button type="button" :aria-pressed="isBeach" @click="showing = 'praia'"><IconGlyph name="waves" /> Praia</button>
          <button type="button" :aria-pressed="!isBeach" @click="showing = 'ape'"><IconGlyph name="door" /> Apê</button>
        </div>
      </div>
    </div>
  </section>
</template>
