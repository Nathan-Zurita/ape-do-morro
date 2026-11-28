<script setup>
import { coastPhoto, videoUrl } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

defineProps({
  place: { type: Object, required: true },
  headingTag: { type: String, default: "h3" },
});
const emit = defineEmits(["watch-video"]);
</script>

<template>
  <article class="destination-panel" :class="{ 'destination-panel-text': !place.photo && !place.image }">
    <figure v-if="place.photo || place.image" class="destination-photo">
      <img :src="place.image ?? coastPhoto(place.photo)" :alt="place.alt"
        :srcset="place.smallImage ? `${place.smallImage} 640w, ${place.image} 1280w` : undefined"
        :sizes="place.smallImage ? '(min-width: 1564px) 706px, (min-width: 681px) 45vw, 92vw' : undefined"
        :width="place.size[0]" :height="place.size[1]" loading="lazy" decoding="async">
    </figure>
    <div class="destination-copy">
      <component :is="headingTag">{{ place.name }}</component>
      <span class="location"><IconGlyph name="pin" /> {{ place.location }}</span>
      <p>{{ place.description }}</p>
      <div class="destination-actions">
        <a v-if="place.video" class="button button-dark" :href="videoUrl(place.video)" target="_blank" rel="noopener noreferrer" @click="emit('watch-video', place.video, $event)">
          Assistir ao vídeo <IconGlyph name="play" />
        </a>
        <a :class="place.video ? 'text-action' : 'button button-dark'" :href="'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.query)"
          :aria-label="'Ver ' + place.name + ' no mapa'" target="_blank" rel="noopener noreferrer">Ver no mapa <IconGlyph name="out" /></a>
        <a v-if="place.officialUrl" class="text-action" :href="place.officialUrl" target="_blank" rel="noopener noreferrer">{{ place.officialLabel }} <IconGlyph name="out" /></a>
      </div>
    </div>
  </article>
</template>
