<script setup>
import { ref } from "vue";
import { beachVideo } from "../content.js";
import areiaPreta from "../../assets/regiao/areia-preta-1280.webp";
import areiaPretaSmall from "../../assets/regiao/areia-preta-640.webp";
import curuca from "../../assets/regiao/curuca-1280.webp";
import curucaSmall from "../../assets/regiao/curuca-640.webp";
import parque from "../../assets/regiao/parque-paulo-cesar-vinha-1280.webp";
import parqueSmall from "../../assets/regiao/parque-paulo-cesar-vinha-640.webp";
import salino from "../../assets/regiao/salino-1280.webp";
import salinoSmall from "../../assets/regiao/salino-640.webp";
import DestinationCard from "./DestinationCard.vue";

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
    location: "Praia do Morro, Guarapari · Restaurante",
    image: salino,
    smallImage: salinoSmall,
    size: [1280, 853],
    alt: "Vista da Praia do Morro, em Guarapari",
    description: "Uma parada no bairro para experimentar pratos com frutos do mar.",
    query: "Salino Guarapari Rua Atenas",
  },
  {
    name: "Cantinho do Curuca",
    location: "Meaípe, Guarapari · Restaurante",
    image: curuca,
    smallImage: curucaSmall,
    size: [1280, 853],
    alt: "Moquecas cozinhando em panelas de barro no Cantinho do Curuca",
    description: "Moqueca capixaba em Meaípe, para combinar com um passeio à beira-mar.",
    query: "Cantinho do Curuca Meaípe Guarapari",
  },
  {
    name: "Praia da Areia Preta",
    location: "Centro, Guarapari · Praia",
    image: areiaPreta,
    smallImage: areiaPretaSmall,
    size: [1280, 853],
    alt: "Espuma do mar sobre a faixa de areia escura em Guarapari",
    description: "A faixa de areia escura é uma das paisagens mais conhecidas do centro de Guarapari.",
    query: "Praia da Areia Preta Guarapari",
  },
  {
    name: "Parque Paulo César Vinha",
    location: "Setiba, Guarapari · Parque estadual",
    image: parque,
    smallImage: parqueSmall,
    size: [1280, 826],
    alt: "Vista aérea da Lagoa de Caraís, da faixa de areia e do mar em Setiba",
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
      <DestinationCard v-for="(place, index) in destinations" :id="'roteiro-' + place.id" :key="place.id" :place="place"
        :class="{ 'is-selected': selected === index }" :hidden="selected !== index" role="tabpanel"
        :aria-labelledby="'tab-' + place.id" tabindex="0" @watch-video="(video, event) => emit('watch-video', video, event)" />
    </div>
    <section class="destination-extras" aria-labelledby="mais-lugares">
      <h3 id="mais-lugares">Mais lugares em Guarapari</h3>
      <div class="destination-extras-grid">
        <DestinationCard v-for="place in morePlaces" :key="place.name" :place="place" heading-tag="h4" />
      </div>
    </section>
  </section>
</template>
