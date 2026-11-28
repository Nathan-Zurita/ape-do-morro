<script setup>
import { ref } from "vue";
import { beachVideo, coastPhoto, videoUrl } from "../content.js";
import IconGlyph from "./IconGlyph.vue";

const emit = defineEmits(["watch-video"]);
const destinations = [
  {
    id: "praia",
    name: "Praia do Morro",
    area: "Orla",
    location: "Guarapari, ES · Bairro do apartamento",
    photo: "orla",
    size: [960, 640],
    alt: "Guarda-sóis e banhistas na Praia do Morro, com os prédios da orla ao fundo",
    author: "Diego Baravelli",
    source: "https://commons.wikimedia.org/wiki/File:Praia_do_Morro_by_Diego_Baravelli.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    description: "Comece pelo calçadão, pare num quiosque e escolha seu pedaço de areia. No fim da orla, o Morro da Pescaria muda a paisagem.",
    query: "Praia do Morro Guarapari ES",
    video: beachVideo,
  },
  {
    id: "pescaria",
    name: "Morro da Pescaria",
    area: "Parque natural",
    location: "Guarapari, ES · Parque natural",
    photo: "morro-da-pescaria",
    size: [1280, 960],
    alt: "Nascer do sol refletido no mar ao lado do Morro da Pescaria",
    author: "Wiljribeiro",
    source: "https://commons.wikimedia.org/wiki/File:Nascer_do_sol,_parque_morro_da_pescaria,Guarapari,_ES.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    description: "No fim da Praia do Morro, as trilhas passam pela Mata Atlântica, abrem a vista para a baía e levam a praias como a do Ermitão.",
    query: "Parque Natural Municipal Morro da Pescaria Guarapari ES",
    officialUrl: "https://www.guarapari.es.gov.br/pagina/ler/2191/parque-morro-da-pescaria",
    officialLabel: "Conhecer o parque",
  },
  {
    id: "cruzeiro",
    name: "Morro do Cruzeiro",
    area: "Buenos Aires",
    location: "Buenos Aires, Guarapari · Trilha",
    description: "Saia da orla e conheça o lado rural de Guarapari. Na comunidade de Buenos Aires, a subida até a cruz no alto do morro é uma tradição local.",
    query: "Morro do Cruzeiro Buenos Aires Guarapari ES",
    officialUrl: "https://www.guarapari.es.gov.br/pagina/ler/2118/setec-turismo-rural",
    officialLabel: "Ver o roteiro rural",
  },
];
const morePlaces = [
  {
    name: "Salino",
    area: "Restaurante · Praia do Morro",
    description: "Uma parada no bairro para experimentar pratos com frutos do mar.",
    query: "Salino Guarapari Rua Atenas",
  },
  {
    name: "Cantinho do Curuca",
    area: "Restaurante · Meaípe",
    description: "Moqueca capixaba em Meaípe, para combinar com um passeio à beira-mar.",
    query: "Cantinho do Curuca Meaípe Guarapari",
  },
  {
    name: "Praia da Areia Preta",
    area: "Praia · Centro",
    description: "A faixa de areia escura é uma das paisagens mais conhecidas do centro de Guarapari.",
    query: "Praia da Areia Preta Guarapari",
  },
  {
    name: "Parque Paulo César Vinha",
    area: "Natureza · Setiba",
    description: "Trilhas de restinga e a Lagoa de Caraís para um dia entre lagoa e mar.",
    query: "Parque Estadual Paulo César Vinha Guarapari",
  },
];
const selected = ref(Math.max(0, destinations.findIndex(({ id }) => location.hash === "#roteiro-" + id)));

function handleKeys(event, index) {
  const last = destinations.length - 1;
  let next;
  switch (event.key) {
    case "ArrowRight": next = index === last ? 0 : index + 1; break;
    case "ArrowLeft": next = index === 0 ? last : index - 1; break;
    case "Home": next = 0; break;
    case "End": next = last; break;
    default: return;
  }
  event.preventDefault();
  selected.value = next;
  event.currentTarget.parentElement.children[next].focus();
}

function locationUrl(place) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.query);
}
</script>

<template>
  <section class="destination wrap" id="regiao" aria-labelledby="titulo-regiao">
    <header class="destination-lead">
      <h2 id="titulo-regiao">Um dia de <em>cada jeito.</em></h2>
      <p>Caminhe pela orla, suba até o Cruzeiro ou reserve um almoço de moqueca. Tudo em Guarapari.</p>
    </header>
    <div class="destination-tabs" role="tablist" aria-label="Passeios em Guarapari">
      <button v-for="(place, index) in destinations" :id="'tab-' + place.id" :key="place.id" type="button" role="tab"
        :aria-selected="selected === index" :aria-controls="'roteiro-' + place.id" :tabindex="selected === index ? 0 : -1"
        @click="selected = index" @keydown="handleKeys($event, index)">
        <span>{{ place.name }}<small>{{ place.area }}</small></span>
      </button>
    </div>
    <div class="destination-panels">
      <article v-for="(place, index) in destinations" :id="'roteiro-' + place.id" :key="place.id" class="destination-panel"
        :class="{ 'is-selected': selected === index, 'destination-panel-text': !place.photo }" :hidden="selected !== index"
        role="tabpanel" :aria-labelledby="'tab-' + place.id" tabindex="0">
        <figure v-if="place.photo" class="destination-photo">
          <img :src="coastPhoto(place.photo)" :alt="place.alt" :width="place.size[0]" :height="place.size[1]" loading="lazy">
          <figcaption><a :href="place.source" target="_blank" rel="noopener noreferrer">{{ place.author }}</a> · <a :href="place.licenseUrl" target="_blank" rel="noopener noreferrer">{{ place.license }}</a> · Enquadramento adaptado</figcaption>
        </figure>
        <div class="destination-copy">
          <h3>{{ place.name }}</h3>
          <span class="location"><IconGlyph name="pin" /> {{ place.location }}</span>
          <p>{{ place.description }}</p>
          <div class="destination-actions">
            <a v-if="place.video" class="button button-dark" :href="videoUrl(place.video)" target="_blank" rel="noopener noreferrer" @click="emit('watch-video', place.video, $event)">
              Assistir ao vídeo <IconGlyph name="play" />
            </a>
            <a :class="place.video ? 'text-action' : 'button button-dark'" :href="locationUrl(place)" target="_blank" rel="noopener noreferrer">Ver no mapa <IconGlyph name="out" /></a>
            <a v-if="place.officialUrl" class="text-action" :href="place.officialUrl" target="_blank" rel="noopener noreferrer">{{ place.officialLabel }} <IconGlyph name="out" /></a>
          </div>
        </div>
      </article>
    </div>
    <div class="destination-extras">
      <h3>Mais lugares em Guarapari</h3>
      <ul>
        <li v-for="place in morePlaces" :key="place.name">
          <a :href="locationUrl(place)" target="_blank" rel="noopener noreferrer">
            <span class="destination-extra-copy">
              <strong>{{ place.name }}</strong>
              <small>{{ place.area }}</small>
              <span>{{ place.description }}</span>
            </span>
            <span class="destination-extra-icon"><span class="sr-only">Abrir no Google Maps</span><IconGlyph name="out" /></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
