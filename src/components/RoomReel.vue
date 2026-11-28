<script setup>
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import EmblaCarousel from "embla-carousel";
import { apartmentPhoto, rooms } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const emit = defineEmits(["visit-room"]);
const viewport = useTemplateRef("viewport");
const previous = ref(false);
const next = ref(false);
const position = ref(0);
const cover = { sala: "mesa", cozinha: "cozinha", quarto: "quarto-cama", banheiro: "banheiro-porta" };
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let reel;

function updateProgress() {
  position.value = Math.max(0, Math.min(1, reel.scrollProgress()));
}

function update() {
  previous.value = reel.canScrollPrev();
  next.value = reel.canScrollNext();
  updateProgress();
}

onMounted(() => {
  reel = EmblaCarousel(viewport.value, {
    align: "start",
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  reel.on("select", update).on("reInit", update).on("scroll", updateProgress);
  update();
});
onUnmounted(() => reel?.destroy());
</script>

<template>
  <div class="reel" aria-label="Cômodos do apartamento">
    <div class="reel-header">
      <h3>Por onde você quer começar?</h3>
      <div class="reel-tools">
        <span>Arraste para explorar</span>
        <button class="icon-button" id="reel-prev" type="button" aria-label="Mostrar cômodo anterior"
          :aria-disabled="!previous" @click="previous && reel.scrollPrev(motion.matches)"><IconGlyph name="left" /></button>
        <button class="icon-button" id="reel-next" type="button" aria-label="Mostrar próximo cômodo"
          :aria-disabled="!next" @click="next && reel.scrollNext(motion.matches)"><IconGlyph name="right" /></button>
      </div>
    </div>
    <div ref="viewport" class="reel-window is-enhanced">
      <div class="reel-track">
        <article v-for="(item, id) in rooms" :key="id" class="reel-slide">
          <a href="#tour" class="reel-card" @click="emit('visit-room', id, $event)">
            <img :src="apartmentPhoto(cover[id])" alt="" width="1200" height="1600" loading="lazy" draggable="false">
            <span class="reel-card-label">{{ item.name }} <IconGlyph name="out" /></span>
          </a>
        </article>
      </div>
    </div>
    <div class="reel-progress" :style="{ '--reel-progress': position }" aria-hidden="true"><span></span></div>
  </div>
</template>
