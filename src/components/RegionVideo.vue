<script setup>
import { useTemplateRef, watch } from "vue";
import { videoUrl } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const props = defineProps({ video: { type: Object, default: null } });
const emit = defineEmits(["close"]);
const dialog = useTemplateRef("dialog");

watch(() => props.video, (video) => {
  if (video && !dialog.value.open) dialog.value.showModal();
}, { flush: "post" });

function embedUrl(video) {
  return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`;
}
</script>

<template>
  <dialog ref="dialog" class="coast-video on-dark" id="region-video" aria-labelledby="region-video-title" @close="emit('close')">
    <div v-if="video" class="video-heading">
      <h2 id="region-video-title">{{ video.title }}</h2>
      <form method="dialog">
        <button type="submit" class="icon-button" aria-label="Fechar vídeo" autofocus><IconGlyph name="close" /></button>
      </form>
    </div>
    <div v-if="video" class="video-player">
      <iframe :key="video.id" :src="embedUrl(video)" :title="video.title"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>
    <div v-if="video" class="video-footer">
      <p>{{ video.author }}</p>
      <a class="text-action" :href="videoUrl(video)" target="_blank" rel="noopener noreferrer">Abrir no YouTube <IconGlyph name="out" /></a>
    </div>
  </dialog>
</template>
