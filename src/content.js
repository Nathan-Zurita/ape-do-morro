export const listingUrl = "https://www.airbnb.com/rooms/1582809480687216291?viralityEntryPoint=1&s=76";

export const rooms = {
  sala: {
    name: "Sala",
    angles: [
      {
        photo: "entrada",
        title: "Vista da entrada",
        alt: "Da entrada, a mesa redonda fica em frente à sala, com a cozinha atrás da bancada preta à direita.",
        frameY: 68,
        points: [{ x: 88, y: 60, label: "Entrar na cozinha", room: "cozinha" }],
      },
      {
        photo: "sala",
        title: "Da sala para a cozinha",
        alt: "Vista da sala com painel de madeira e televisão à esquerda e a bancada preta da cozinha ao centro.",
        frameY: 69,
        points: [{ x: 57, y: 54, label: "Entrar na cozinha", room: "cozinha" }],
      },
      {
        photo: "mesa",
        title: "Mesa de jantar",
        alt: "Mesa redonda de madeira com cadeiras pretas, vista do outro lado da sala.",
        frameY: 61,
      },
    ],
  },
  cozinha: {
    name: "Cozinha",
    angles: [
      {
        photo: "cozinha",
        width: 1199,
        title: "Por dentro da cozinha",
        alt: "Bancada preta com pia, fogão, armários e a janela ao fundo da cozinha.",
        frameY: 63,
        points: [{ x: 10, y: 52, label: "Voltar à sala", room: "sala" }],
      },
      {
        photo: "bancada",
        width: 1198,
        title: "Bancada vista da entrada",
        alt: "Bancada preta da cozinha com armários ao fundo, ao lado de uma porta de madeira.",
        frameY: 64,
        points: [{ x: 30, y: 56, label: "Entrar na cozinha", room: "cozinha" }],
      },
    ],
  },
  quarto: {
    name: "Quarto",
    angles: [
      {
        photo: "quarto-porta",
        title: "Quarto e passagem para o banheiro",
        alt: "Cama à esquerda e armário ao centro, com a porta aberta do banheiro ao lado do armário.",
        frameY: 79,
        width: 1199,
        points: [{ x: 67.5, y: 57.5, label: "Entrar no banheiro", room: "banheiro" }],
      },
      {
        photo: "quarto-entrada",
        title: "Quarto visto da entrada",
        alt: "Cama e armário espelhado, com a porta aberta por onde se vê o banheiro na borda direita.",
        frameY: 79,
        width: 1199,
        points: [{ x: 95.8, y: 64, label: "Entrar no banheiro", room: "banheiro" }],
      },
      {
        photo: "quarto-cama",
        title: "De frente para a cama",
        alt: "Cama com travesseiros e toalhas, ao lado do armário espelhado.",
        frameY: 82,
      },
      {
        photo: "quarto-janela",
        title: "Vista para a janela",
        alt: "Cama em primeiro plano, armário espelhado à esquerda e janela à direita.",
        frameY: 76,
      },
    ],
  },
  banheiro: {
    name: "Banheiro",
    angles: [
      {
        photo: "banheiro-porta",
        title: "Vista pela porta",
        alt: "A porta de madeira do banheiro se abre para a pia, a janela e o box de vidro.",
        frameY: 62,
        points: [{ x: 25, y: 57, label: "Voltar ao quarto", room: "quarto" }],
      },
      {
        photo: "banheiro-box",
        title: "Pia e box de vidro",
        alt: "Box de vidro ao centro, pia à esquerda e vaso sanitário à direita.",
        frameY: 65,
      },
    ],
  },
};

const photos = import.meta.glob([
  "../assets/photos/*.jpg",
  "../assets/regiao/{praia-do-morro,orla,morro-da-pescaria}.jpg",
], {
  eager: true,
  import: "default",
  query: "?url",
});

export function apartmentPhoto(name) {
  return photos[`../assets/photos/${name}.jpg`];
}

export function coastPhoto(name) {
  return photos[`../assets/regiao/${name}.jpg`];
}

export const mapUrl = "https://maps.app.goo.gl/rjHAzFwBeJNNKRbeA";
export const apartmentPoint = [-20.6509769, -40.4760074];
export const beachPoint = [-20.6527659, -40.4762611];
// Via Av. Oceânica, Rua Vitória e Av. Beira Mar, até o calçadão da Praia do Morro.
export const beachWalk = [
  apartmentPoint,
  [-20.6510773, -40.4760074],
  [-20.6509653, -40.4752935],
  [-20.6514832, -40.4756010],
  [-20.6518841, -40.4758390],
  [-20.6520436, -40.4759383],
  [-20.6525727, -40.4762685],
  [-20.6526538, -40.4763105],
  beachPoint,
];
export const beachDirectionsUrl = "https://www.google.com/maps/dir/?" + new URLSearchParams({
  api: "1",
  origin: apartmentPoint.join(","),
  destination: beachPoint.join(","),
  travelmode: "walking",
});
export const beachVideo = {
  id: "n_pI1Pb1n3E",
  title: "Praia do Morro vista do alto",
  author: "Jairo Drone 6369",
};

export function videoUrl(video) {
  return `https://www.youtube.com/watch?v=${video.id}`;
}
