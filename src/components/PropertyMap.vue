<script setup>
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { apartmentPoint, beachDirectionsUrl, beachPoint, beachWalk, mapUrl } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const canvas = useTemplateRef("canvas");
const distance = ref(null);
const message = ref("Carregando mapa…");
let map;
let route;
let observer;
let hasLoadedTile = false;

function frameWalk() {
  map.fitBounds(route.getBounds(), { padding: [40, 42], maxZoom: 17, animate: false });
}

async function loadMap() {
  try {
    const [L] = await Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")]);
    if (!canvas.value) return;

    map = L.map(canvas.value, { scrollWheelZoom: false, zoomControl: false });
    L.control.zoom({
      zoomInTitle: "Ampliar mapa",
      zoomOutTitle: "Reduzir mapa",
    }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    route = L.polyline(beachWalk, { color: "#0d6574", weight: 5, opacity: .95 }).addTo(map);
    const metres = beachWalk.slice(1).reduce((sum, point, index) => sum + map.distance(beachWalk[index], point), 0);
    distance.value = Math.round(metres / 10) * 10;

    for (const [point, name] of [[apartmentPoint, "Apartamento"], [beachPoint, "Calçadão da praia"]]) {
      const icon = L.divIcon({ className: "property-map-marker", iconSize: [18, 18] });
      L.marker(point, { icon, title: name, alt: name })
        .bindTooltip(name, { permanent: true, direction: "right", offset: [12, 0] })
        .addTo(map);
    }

    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });
    tiles.on("tileload", () => {
      hasLoadedTile = true;
      message.value = "";
    });
    tiles.on("load", () => {
      if (!hasLoadedTile) message.value = "Não foi possível carregar o mapa. Abra o trajeto no Google Maps.";
    });
    tiles.addTo(map);
    frameWalk();
  } catch {
    map?.remove();
    map = null;
    distance.value = null;
    message.value = "Não foi possível carregar o mapa. Abra o trajeto no Google Maps.";
  }
}

onMounted(() => {
  if (!("IntersectionObserver" in window)) {
    loadMap();
    return;
  }
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadMap();
  }, { rootMargin: "240px" });
  observer.observe(canvas.value);
});

onUnmounted(() => {
  observer?.disconnect();
  map?.remove();
});
</script>

<template>
  <div class="property-map">
    <div class="property-map-header">
      <p id="property-map-instructions">
        <strong v-if="distance !== null">Cerca de {{ distance }} m a pé até o calçadão</strong>
        <span>Arraste para mover. Use os botões de zoom para mudar a escala.</span>
      </p>
      <button v-if="distance !== null" type="button" class="property-map-reset" @click="frameWalk">Recentrar no trajeto</button>
    </div>
    <div class="property-map-surface">
      <div ref="canvas" class="property-map-canvas" role="region"
        aria-label="Mapa interativo do apartamento até a praia" aria-describedby="property-map-instructions"></div>
      <p v-if="message" class="property-map-message" role="status">{{ message }}</p>
    </div>
    <a class="button button-primary property-map-link" :href="beachDirectionsUrl" target="_blank" rel="noopener noreferrer">
      <IconGlyph name="pin" /> Ver trajeto a pé no Google Maps <IconGlyph name="out" />
    </a>
    <a class="text-action property-map-address" :href="mapUrl" target="_blank" rel="noopener noreferrer">
      Abrir localização no Google Maps <IconGlyph name="out" />
    </a>
  </div>
</template>
