<script setup>
import { onMounted, onUnmounted, shallowRef, useTemplateRef } from "vue";
import { apartmentPhoto, listingUrl, rooms } from "./content.js";
import IconSymbols from "./components/IconSymbols.vue";
import IconGlyph from "./components/IconGlyph.vue";
import CoastalHero from "./components/CoastalHero.vue";
import DestinationGuide from "./components/DestinationGuide.vue";
import RoomReel from "./components/RoomReel.vue";
import ApartmentTour from "./components/ApartmentTour.vue";
import RegionVideo from "./components/RegionVideo.vue";
import PropertyMap from "./components/PropertyMap.vue";

const tour = useTemplateRef("apartmentTour");
const entrance = useTemplateRef("entrance");
const video = shallowRef(null);
const photos = Object.values(rooms).flatMap((room) => room.angles.map((scene) => ({
  photo: scene.photo,
  src: apartmentPhoto(scene.photo),
  width: scene.width ?? 1200,
  height: 1600,
  caption: `${room.name} · ${scene.title}`,
  alt: scene.alt,
})));
const galleryTiles = [
  { photo: "sala", class: "main", label: "Ampliar foto da sala e da bancada", alt: "Painel de madeira com televisão e a bancada da cozinha ao lado" },
  { photo: "quarto-janela", class: "room", label: "Ampliar foto do quarto e da janela", alt: "Cama em primeiro plano e janela iluminada ao fundo" },
  { photo: "cozinha", class: "kitchen", label: "Ampliar foto de dentro da cozinha", alt: "Pia, fogão e armários vistos por dentro da cozinha" },
];
let videoTrigger;
let gallery;
let openingGallery = false;
let entranceObserver;

function plainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.altKey
    && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

function visitRoom(room, event) {
  if (!plainClick(event)) return;
  tour.value.navigate(room);
  if (event.currentTarget !== entrance.value || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const framing = "translateY(calc(-1 * var(--frame-y)))";
  entrance.value.parentElement.animate([
    { transform: framing },
    { transform: framing + " scale(1.12)" },
    { transform: framing },
  ], { duration: 820, easing: "ease-in-out" });
}

function openVideo(item, event) {
  if (!plainClick(event) || typeof window.HTMLDialogElement?.prototype.showModal !== "function") return;
  event.preventDefault();
  videoTrigger = event.currentTarget;
  video.value = item;
}

function closeVideo() {
  video.value = null;
  videoTrigger?.focus({ preventScroll: true });
}

async function openPhoto(photo, event) {
  if (!plainClick(event)) return;
  const index = photos.findIndex((item) => item.photo === photo);
  if (index < 0) return;
  event.preventDefault();
  if (openingGallery || gallery) return;
  openingGallery = true;
  const trigger = event.currentTarget;
  try {
    const { default: PhotoSwipe } = await import("photoswipe");
    const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    gallery = new PhotoSwipe({
      dataSource: photos,
      index,
      bgOpacity: .98,
      wheelToZoom: true,
      showHideAnimationType: motion ? "fade" : "none",
      zoomAnimationDuration: motion ? 280 : 0,
      padding: { top: 56, bottom: 72, left: 15, right: 15 },
      closeTitle: "Fechar galeria",
      zoomTitle: "Ampliar ou reduzir foto",
      arrowPrevTitle: "Foto anterior",
      arrowNextTitle: "Próxima foto",
      errorMsg: "Não foi possível carregar esta foto.",
    });
    gallery.on("uiRegister", () => {
      gallery.ui.registerElement({
        name: "apartment-caption", order: 9, isButton: false, appendTo: "root",
        onInit: (element, viewer) => {
          element.setAttribute("aria-live", "polite");
          viewer.on("change", () => { element.textContent = viewer.currSlide.data.caption; });
        },
      });
    });
    gallery.on("afterInit", () => gallery.element.setAttribute("aria-label", "Galeria de fotos do apartamento"));
    gallery.on("destroy", () => {
      gallery = null;
      trigger.focus({ preventScroll: true });
    });
    gallery.init();
  } catch {
    location.assign(photos[index].src);
  } finally {
    openingGallery = false;
  }
}

onMounted(() => {
  if (location.hash) requestAnimationFrame(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  });
  if (!("IntersectionObserver" in window)) return;
  entranceObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    entrance.value?.classList.add("is-ready");
    entranceObserver.disconnect();
  });
  entranceObserver.observe(entrance.value);
});

onUnmounted(() => {
  entranceObserver?.disconnect();
  gallery?.destroy();
});
</script>

<template>
  <IconSymbols />
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="site-header" id="inicio">
    <div class="wrap header-inner">
      <a class="wordmark" href="#inicio" aria-label="Apê do Morro, início"><IconGlyph name="waves" /><span>apê do morro<span>.</span></span></a>
      <nav class="site-nav" aria-label="Navegação principal">
        <a href="#espaco">O apê</a>
        <a href="#regiao">A região</a>
        <a href="#localizacao">Localização</a>
      </nav>
      <a class="header-tour" :href="listingUrl" target="_blank" rel="noopener noreferrer">Ver datas no Airbnb <IconGlyph name="out" /></a>
    </div>
  </header>

  <main id="conteudo" tabindex="-1">
    <CoastalHero @watch-video="openVideo" />
    <DestinationGuide @watch-video="openVideo" />

    <section class="intro wrap" id="espaco" aria-labelledby="titulo-espaco">
      <div class="intro-lead">
        <h2 id="titulo-espaco">Da orla <em>para casa.</em></h2>
        <p>Prepare o café na cozinha aberta, sente à mesa redonda e faça uma pausa no quarto depois de um dia ao sol. Entre pelas fotos reais do apartamento.</p>
      </div>
      <div class="apartment-entrance">
        <div class="entrance-preview">
          <div class="entrance-plane">
            <img :src="apartmentPhoto('entrada')" alt="Entrada do apartamento, com mesa redonda à frente e a bancada preta da cozinha à direita" width="1200" height="1600" loading="lazy">
            <a ref="entrance" class="hotspot entrance-hotspot" id="entrance-quick" href="#tour" data-side="left" aria-label="Ir à cozinha pela entrada" @click="visitRoom('cozinha', $event)">
              <span class="hotspot-dot"><IconGlyph name="out" /></span><span class="hotspot-label">Ir à cozinha</span>
            </a>
          </div>
        </div>
        <div class="entrance-copy on-dark">
          <h3>A porta está <em>aberta.</em></h3>
          <p>Toque na bancada para entrar na cozinha ou faça o tour completo, cômodo por cômodo.</p>
          <a class="button button-primary" href="#tour">Explorar o apartamento <IconGlyph name="down" /></a>
        </div>
      </div>
      <RoomReel @visit-room="visitRoom" />
    </section>

    <ApartmentTour ref="apartmentTour" @open-photo="openPhoto" />

    <section class="gallery wrap" id="fotos" aria-labelledby="titulo-fotos">
      <div class="gallery-lead">
        <h2 id="titulo-fotos">Veja <em>de perto.</em></h2>
        <a class="button button-outline" :href="apartmentPhoto('entrada')" @click="openPhoto('entrada', $event)">
          Ver todas as fotos <IconGlyph name="images" />
        </a>
      </div>
      <div class="gallery-grid">
        <a v-for="tile in galleryTiles" :key="tile.photo" class="gallery-tile" :class="'gallery-tile-' + tile.class" :href="apartmentPhoto(tile.photo)"
          :aria-label="tile.label" @click="openPhoto(tile.photo, $event)">
          <img :src="apartmentPhoto(tile.photo)" :alt="tile.alt" width="1200" height="1600" loading="lazy">
          <span class="gallery-expand"><IconGlyph name="expand" /></span>
        </a>
      </div>
    </section>

    <section class="property-location wrap" id="localizacao" aria-labelledby="titulo-localizacao">
      <div class="property-location-copy">
        <h2 id="titulo-localizacao">Onde você <em>vai ficar.</em></h2>
        <p><strong>Residencial Prosperity</strong><br>Av. Oceânica, Praia do Morro, Guarapari, ES</p>
        <p class="property-distance"><IconGlyph name="waves" /> A duas quadras da beira da praia</p>
      </div>
      <PropertyMap />
    </section>

    <section class="reservation wrap" id="reserva" aria-labelledby="titulo-reserva">
      <div class="reservation-copy">
        <h2 id="titulo-reserva">Que tal uns <em>dias de mar?</em></h2>
        <p>Fique a duas quadras da praia. Consulte as datas disponíveis no Airbnb.</p>
        <a class="button button-dark" :href="listingUrl" target="_blank" rel="noopener noreferrer">Ver datas no Airbnb <IconGlyph name="out" /></a>
      </div>
      <figure class="reservation-figure">
        <img :src="apartmentPhoto('quarto-cama')" alt="Cama em tons claros ao lado de um armário de madeira com espelho" width="1200" height="1600" loading="lazy">
      </figure>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <span class="location"><IconGlyph name="pin" /> Praia do Morro, Guarapari, ES</span>
      <a href="#inicio">Voltar ao início <IconGlyph name="up" /></a>
    </div>
  </footer>
  <RegionVideo :video="video" @close="closeVideo" />
</template>
