<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef, useTemplateRef } from "vue";
import { apartmentPhoto, rooms } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const emit = defineEmits(["open-photo"]);
const roomIds = Object.keys(rooms);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const viewport = useTemplateRef("viewport");
const current = shallowRef({ room: "sala", angle: 0 });
const history = shallowRef([]);
const layers = shallowRef([]);
const room = computed(() => rooms[current.value.room]);
const scene = computed(() => room.value.angles[current.value.angle]);
const busy = ref(false);
const feedback = ref("");
const failure = ref(false);
const narration = ref("");
const thumbUrls = ref({});
const unavailableThumbs = ref(new Set());
let feedbackTimer;
let requestId = 0;
let activeAnimations = [];
let gesture;

function resetMotion() {
  activeAnimations.forEach((animation) => animation.cancel());
  activeAnimations = [];
  if (layers.value.length > 1) layers.value = [layers.value.at(-1)];
}

function status(message) {
  narration.value = message;
}

function showPhoto(layer, { origin, direction = 1 }) {
  const previous = layers.value.at(-1);
  if (!previous || motion.matches || !viewport.value.animate) {
    layers.value = [layer];
    return;
  }
  layers.value = [previous, layer];
  nextTick(() => {
    if (layer.id !== requestId) return;
    const [exit, entry] = viewport.value.querySelectorAll(".tour-layer");
    if (!exit || !entry) return;
    exit.style.transformOrigin = origin || "center";
    const easing = "cubic-bezier(.2,.75,.24,1)";
    const leaving = exit.animate([
      { opacity: 1, transform: "translateX(0) scale(1)" },
      { opacity: 1, offset: .22 },
      { opacity: 0, transform: `translateX(${-direction * 8}px) scale(${origin ? 1.18 : 1.04})` },
    ], { duration: origin ? 520 : 340, easing, fill: "forwards" });
    const arriving = entry.animate([
      { transform: `translateX(${direction * 9}px) scale(1.045)` },
      { transform: "translateX(0) scale(1)" },
    ], { duration: origin ? 565 : 380, easing });
    activeAnimations = [leaving, arriving];
    leaving.onfinish = () => {
      if (layer.id === requestId) layers.value = [layer];
    };
  });
}

function loadScene(options = {}) {
  const nextScene = scene.value;
  const image = new Image();
  const id = ++requestId;
  const url = apartmentPhoto(nextScene.photo) + (options.retry ? "?retry=" + id : "");
  resetMotion();
  clearTimeout(feedbackTimer);

  if (viewport.value?.contains(document.activeElement) && viewport.value !== document.activeElement) {
    viewport.value.focus({ preventScroll: true });
  }
  feedback.value = "";
  failure.value = false;
  busy.value = true;
  const ready = () => {
    if (id !== requestId) return;
    clearTimeout(feedbackTimer);
    busy.value = false;
    feedback.value = "";
    showPhoto({ id, scene: nextScene, url }, options);
    if (options.retry) {
      unavailableThumbs.value.delete(nextScene.photo);
      thumbUrls.value[nextScene.photo] = url;
    }
    if (id > 1) status(`${room.value.name}, ${nextScene.title}. Ângulo ${current.value.angle + 1} de ${room.value.angles.length}.`);
  };

  image.src = url;
  if (image.complete && image.naturalWidth) {
    ready();
    return;
  }
  feedbackTimer = setTimeout(() => {
    feedback.value = `Carregando foto · ${room.value.name}`;
    status(feedback.value);
  }, layers.value.length ? 175 : 0);
  image.decode().then(ready, () => {
    if (id !== requestId) return;
    clearTimeout(feedbackTimer);
    busy.value = false;
    failure.value = true;
    feedback.value = layers.value.length
      ? "O ângulo selecionado não carregou. Esta é a foto anterior."
      : "Não foi possível carregar a foto.";
    status(feedback.value);
  });
}

function navigate(roomId, angle = 0, options = {}) {
  if (roomId === current.value.room && angle === current.value.angle) return;
  history.value = [...history.value, current.value];
  current.value = { room: roomId, angle };
  loadScene(options);
}

function goBack() {
  if (!history.value.length) return;
  current.value = history.value.at(-1);
  history.value = history.value.slice(0, -1);
  loadScene({ direction: -1 });
}

function changeAngle(direction) {
  const total = room.value.angles.length;
  const angle = (current.value.angle + direction + total) % total;
  navigate(current.value.room, angle, { direction });
}

function activatePoint(point, event) {
  const photo = event.currentTarget.parentElement.getBoundingClientRect();
  const frame = viewport.value.getBoundingClientRect();
  const x = photo.left - frame.left + photo.width * point.x / 100;
  const y = photo.top - frame.top + photo.height * point.y / 100;
  navigate(point.room, 0, { origin: `${x}px ${y}px` });
}

function handleKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "Escape" && history.value.length) {
    event.preventDefault();
    goBack();
  }
  if (!viewport.value.contains(event.target)) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    changeAngle(event.key === "ArrowRight" ? 1 : -1);
  }
}

function startTouch(event) {
  gesture = event.touches.length === 1 ? event.touches[0] : null;
}

function endTouch(event) {
  const touch = event.changedTouches[0];
  if (!gesture || touch.identifier !== gesture.identifier) return;
  const start = gesture;
  gesture = null;
  const dx = touch.clientX - start.clientX;
  const dy = touch.clientY - start.clientY;
  if (Math.abs(dx) < 45 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
  if (event.cancelable) event.preventDefault();
  if (dx > 0 && start.clientX - viewport.value.getBoundingClientRect().left <= 26 && history.value.length) goBack();
  else changeAngle(dx < 0 ? 1 : -1);
}

onMounted(() => {
  loadScene();
  motion.addEventListener("change", resetMotion);
});

onUnmounted(() => {
  motion.removeEventListener("change", resetMotion);
  ++requestId;
  clearTimeout(feedbackTimer);
  resetMotion();
});

defineExpose({ navigate });
</script>

<template>
  <section class="tour on-dark" id="tour" tabindex="-1" aria-labelledby="titulo-tour" @keydown="handleKeys">
    <div class="wrap">
      <div class="tour-lead">
        <h2 id="titulo-tour">Um tour <em>pelo apê.</em></h2>
        <p id="tour-instructions">Escolha um cômodo ou use os pontos sobre as fotos para passar de um ambiente a outro.</p>
      </div>
      <div class="tour-shell">
        <div class="room-nav" role="group" aria-label="Escolher cômodo">
          <button v-for="roomId in roomIds" :key="roomId" type="button" :aria-pressed="roomId === current.room" aria-controls="tour-view" @click="navigate(roomId)">
            {{ rooms[roomId].name }}
          </button>
        </div>
        <div class="tour-layout">
          <div class="tour-viewer">
            <div ref="viewport" id="tour-view" class="tour-view" role="group" aria-label="Visor do tour" aria-describedby="tour-instructions tour-keys"
              :aria-busy="busy ? 'true' : undefined" tabindex="0" @touchstart.passive="startTouch" @touchcancel="gesture = null" @touchend="endTouch">
              <div v-for="(layer, index) in layers" :key="layer.id" class="tour-layer"
                :class="{ 'is-outgoing': index < layers.length - 1 }" :inert="busy || failure || index < layers.length - 1">
                <div class="tour-photo" :style="{ '--frame-y': layer.scene.frameY + '%', '--photo-ratio': (layer.scene.width ?? 1200) + ' / 1600' }">
                  <img :src="layer.url" :alt="layer.scene.alt" draggable="false">
                  <button v-for="point in layer.scene.points" :key="point.label" class="hotspot" type="button"
                    :style="{ '--x': point.x + '%', '--y': point.y + '%' }" :data-side="point.x > 58 ? 'left' : 'right'"
                    :data-edge="point.x > 94 ? 'true' : undefined" @click="activatePoint(point, $event)">
                    <span class="hotspot-dot"><IconGlyph name="out" /></span><span class="hotspot-label">{{ point.label }}</span>
                  </button>
                </div>
              </div>
              <div v-if="feedback" class="tour-feedback" id="tour-feedback">
                <p>{{ feedback }}</p>
                <button v-if="failure" class="button button-primary" type="button" @click="loadScene({ retry: true })">Tentar novamente</button>
              </div>
            </div>
            <a v-if="layers.length && !busy && !failure" class="expand-photo icon-button" id="expand-photo" :href="apartmentPhoto(scene.photo)" aria-label="Ampliar foto do tour"
              @click="emit('open-photo', scene.photo, $event)">
              <IconGlyph name="expand" />
            </a>
          </div>
          <div class="tour-controls">
            <div class="tour-description">
              <h3 id="tour-room">{{ room.name }}</h3>
              <p id="tour-caption">{{ scene.title }}</p>
            </div>
            <div class="angle-controls" role="group" aria-label="Trocar ângulo">
              <button class="icon-button" id="angle-prev" type="button" aria-label="Ângulo anterior" @click="changeAngle(-1)"><IconGlyph name="left" /></button>
              <span id="angle-count" class="angle-count">{{ current.angle + 1 }} de {{ room.angles.length }}</span>
              <button class="icon-button" id="angle-next" type="button" aria-label="Próximo ângulo" @click="changeAngle(1)"><IconGlyph name="right" /></button>
            </div>
            <div id="angle-thumbs" class="angle-thumbs" role="group" aria-label="Escolher ângulo">
              <button v-for="(angle, index) in room.angles" :key="angle.photo" type="button" class="angle-thumb" :aria-label="angle.title" :aria-pressed="index === current.angle"
                :style="{ '--frame-y': angle.frameY + '%' }" @click="navigate(current.room, index, { direction: Math.sign(index - current.angle) })">
                <img :src="thumbUrls[angle.photo] || apartmentPhoto(angle.photo)" alt="" loading="lazy" :hidden="unavailableThumbs.has(angle.photo)"
                  @error="unavailableThumbs.add(angle.photo)" @load="unavailableThumbs.delete(angle.photo)">
              </button>
            </div>
            <button class="tour-back" id="tour-back" type="button" :aria-disabled="!history.length" @click="goBack"><IconGlyph name="left" /> Voltar no tour</button>
            <p class="touch-hint">Deslize sobre a foto para trocar de ângulo. Deslize da borda esquerda para voltar.</p>
          </div>
        </div>
      </div>
      <span class="sr-only" id="tour-keys">No visor, use as setas para trocar de ângulo e Escape para voltar.</span>
      <p class="sr-only" id="tour-status" role="status" aria-atomic="true">{{ narration }}</p>
    </div>
  </section>
</template>
