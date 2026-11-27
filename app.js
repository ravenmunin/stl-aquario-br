const MODELS = [
  // ── Personagens ──
  {
    id: 1,
    name: "Mickey Mouse Pescador",
    desc: "Mickey Mouse com vara de pesca — fan art imperdível para aquários temáticos.",
    emoji: "🎣",
    glowColor: "rgba(255,107,107,.2)",
    file: "Mickey mouse -Pescador - fan art_part1.zip",
    size: "18.2 MB", type: "zip", category: "personagens"
  },
  {
    id: 2,
    name: "Batman Aquático",
    desc: "Batman mergulhador em 150mm — peça espetacular para colecionadores.",
    emoji: "🦇",
    glowColor: "rgba(107,107,200,.2)",
    file: "aquatic_batman_150mm.stl",
    size: "33.5 MB", type: "stl", category: "personagens"
  },
  {
    id: 3,
    name: "Poseidon",
    desc: "Estátua de Poseidon majestosa em 150mm, detalhe impressionante.",
    emoji: "🔱",
    glowColor: "rgba(56,189,248,.25)",
    file: "poseidon_150mm.stl",
    size: "32.6 MB", type: "stl", category: "personagens"
  },
  {
    id: 4,
    name: "Tridente de Poseidon",
    desc: "Tridente icônico do deus do mar, perfeito como enfeite independente.",
    emoji: "⚡",
    glowColor: "rgba(56,189,248,.2)",
    file: "poseidon_trident.stl",
    size: "3.1 MB", type: "stl", category: "personagens"
  },
  {
    id: 5,
    name: "Guaxinim Pescador",
    desc: "Movie Hoppers — guaxinim charmoso com vara de pesca, muito fofo!",
    emoji: "🦝",
    glowColor: "rgba(167,139,250,.2)",
    file: "Guaxinim pescador -movie hoppers_part1.zip",
    size: "18.4 MB", type: "zip", category: "personagens"
  },
  {
    id: 6,
    name: "Coruja Corsária",
    desc: "The Swashbuckler da série Owls & Dragons — coruja pirata aventureira.",
    emoji: "🦉",
    glowColor: "rgba(251,191,36,.2)",
    file: "The Swashbuckler - Owls & Dragons_part1.zip",
    size: "20.4 MB", type: "zip", category: "personagens"
  },
  {
    id: 7,
    name: "Coruja Pescadora",
    desc: "The Fisherman da série Owls & Dragons — coruja à beira d'água.",
    emoji: "🦉",
    glowColor: "rgba(52,211,153,.2)",
    file: "The Fisherman - Owls & Dragons_part1.zip",
    size: "8.4 MB", type: "zip", category: "personagens"
  },

  // ── Peixes & Criaturas ──
  {
    id: 8,
    name: "Peixe Dourado",
    desc: "Peixe dourado elegante e realista para aquário.",
    emoji: "🐟",
    glowColor: "rgba(251,191,36,.25)",
    file: "gold_fish.stl",
    size: "26.1 MB", type: "stl", category: "peixes"
  },
  {
    id: 9,
    name: "Peixes Fofos",
    desc: "Conjunto de peixinhos estilizados e adoráveis para compor seu aquário.",
    emoji: "🐠",
    glowColor: "rgba(255,107,107,.2)",
    file: "Cute Fish_part1.zip",
    size: "10.5 MB", type: "zip", category: "peixes"
  },
  {
    id: 10,
    name: "Ornamento de Peixes",
    desc: "Ornamento decorativo com peixes em composição artística.",
    emoji: "🐡",
    glowColor: "rgba(56,189,248,.2)",
    file: "Fishes ornament_part1.zip",
    size: "1.4 MB", type: "zip", category: "peixes"
  },
  {
    id: 11,
    name: "Kraken",
    desc: "O lendário monstro marinho — peça imponente para qualquer aquário.",
    emoji: "🦑",
    glowColor: "rgba(107,107,200,.2)",
    file: "kraken3stl.stl",
    size: "2.4 MB", type: "stl", category: "peixes"
  },
  {
    id: 12,
    name: "Jogo do Tubarão Flexi",
    desc: "Jogo de pesca com tubarão articulado flexível — divertido e funcional!",
    emoji: "🦈",
    glowColor: "rgba(14,165,233,.25)",
    file: "Longest Flexi Fishing Shark Game_part1.zip",
    size: "38.1 MB", type: "zip", category: "peixes"
  },

  // ── Grutas & Pedras ──
  {
    id: 13,
    name: "Gruta de Concha",
    desc: "Gruta em formato de concha marinha — decoração natural e elegante.",
    emoji: "🐚",
    glowColor: "rgba(52,211,153,.2)",
    file: "Shell Cave.stl",
    size: "74.0 MB", type: "stl", category: "grutas"
  },
  {
    id: 14,
    name: "Arco de Gruta Marinha",
    desc: "Arco de caverna aquática imponente, cria um visual cinematográfico.",
    emoji: "🏔️",
    glowColor: "rgba(56,189,248,.2)",
    file: "Sea Cave Arch.stl",
    size: "49.6 MB", type: "stl", category: "grutas"
  },
  {
    id: 15,
    name: "Gruta com Esconderijos",
    desc: "Rock Cave Animal Hides — gruta com tocas para esconder peixes.",
    emoji: "🏠",
    glowColor: "rgba(167,139,250,.15)",
    file: "Rock Cave Animal Hides.3mf",
    size: "21.9 MB", type: "3mf", category: "grutas"
  },
  {
    id: 16,
    name: "Ruínas Submersas",
    desc: "Ruínas de templo antigo submerso — atmosfera misteriosa e bonita.",
    emoji: "🏛️",
    glowColor: "rgba(251,191,36,.15)",
    file: "ruin.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 17,
    name: "Design de Pedra 1",
    desc: "Formação rochosa para aquário — natural e altamente detalhada.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesign1.3mf",
    size: "0.6 MB", type: "3mf", category: "grutas"
  },
  {
    id: 18,
    name: "Design de Pedra 2",
    desc: "Pedra decorativa para aquário — composição versátil.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 19,
    name: "Design de Pedra 3",
    desc: "Pedra decorativa formato variado — ótima para composição natural.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl2.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 20,
    name: "Design de Pedra 4",
    desc: "Formação rochosa de aquário — detalhe texturizado.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl3.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 21,
    name: "Design de Pedra 5",
    desc: "Pedra arredondada para aquário natural — perfeita para cichlídeos.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl4.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 22,
    name: "Design de Pedra 6",
    desc: "Pedra plana decorativa — versátil para qualquer aquário.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl5.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },
  {
    id: 23,
    name: "Design de Pedra 7",
    desc: "Conjunto rochoso angular — estilo mais moderno e minimalista.",
    emoji: "🪨",
    glowColor: "rgba(107,107,107,.2)",
    file: "rockdesignstl6.stl",
    size: "2.4 MB", type: "stl", category: "grutas"
  },

  // ── Decorações ──
  {
    id: 24,
    name: "Submarino + Navio Afundado",
    desc: "Decoração 2 em 1 — submarino clássico e navio naufragado. Conjunto temático.",
    emoji: "⚓",
    glowColor: "rgba(14,165,233,.25)",
    file: "2 in 1 Aquarium decorations -Sunken Submarine - Sunken ship_part1.zip",
    size: "29.8 MB", type: "zip", category: "decoracoes"
  },
  {
    id: 25,
    name: "Decoração Aquática",
    desc: "Peça aquadecor estilizada para aquário com visual moderno.",
    emoji: "🌊",
    glowColor: "rgba(6,182,212,.2)",
    file: "aquadecor3.stl",
    size: "2.4 MB", type: "stl", category: "decoracoes"
  },
  {
    id: 26,
    name: "Madeira Flutuante 1",
    desc: "Galho de driftwood simulado em 3D — aspecto natural perfeito.",
    emoji: "🌿",
    glowColor: "rgba(52,211,153,.15)",
    file: "driftwood2.stl",
    size: "2.4 MB", type: "stl", category: "decoracoes"
  },
  {
    id: 27,
    name: "Madeira Flutuante 2",
    desc: "Formato alternativo de driftwood — composição orgânica.",
    emoji: "🌿",
    glowColor: "rgba(52,211,153,.15)",
    file: "driftwood3.stl",
    size: "2.4 MB", type: "stl", category: "decoracoes"
  },
  {
    id: 28,
    name: "Madeira Flutuante 3",
    desc: "Terceira variação de driftwood — tronco com ramos distintos.",
    emoji: "🌿",
    glowColor: "rgba(52,211,153,.15)",
    file: "driftwood5.stl",
    size: "2.4 MB", type: "stl", category: "decoracoes"
  },
  {
    id: 29,
    name: "Modelo Premium A",
    desc: "Modelo 3D exclusivo para aquário — alta qualidade e detalhe.",
    emoji: "⭐",
    glowColor: "rgba(251,191,36,.2)",
    file: "3482_9159.3mf",
    size: "14.6 MB", type: "3mf", category: "decoracoes"
  },
  {
    id: 30,
    name: "Modelo Premium B",
    desc: "Peça exclusiva de decoração aquática — acabamento refinado.",
    emoji: "💎",
    glowColor: "rgba(167,139,250,.2)",
    file: "3483_9100.3mf",
    size: "22.4 MB", type: "3mf", category: "decoracoes"
  },
  {
    id: 31,
    name: "Modelo Especial",
    desc: "Peça especial para aquário com design único.",
    emoji: "🌟",
    glowColor: "rgba(56,189,248,.2)",
    file: "model.3mf",
    size: "25.2 MB", type: "3mf", category: "decoracoes"
  },
  {
    id: 32,
    name: "Peça Decorativa",
    desc: "Enfeite exclusivo para aquário — versatilidade total.",
    emoji: "🎨",
    glowColor: "rgba(255,107,107,.15)",
    file: "d7d07fdf-d086-490d-9ae8-fea197.stl",
    size: "2.3 MB", type: "stl", category: "decoracoes"
  },
  {
    id: 33,
    name: "Enfeite Clássico",
    desc: "Decoração clássica de aquário — atemporal e elegante.",
    emoji: "🏺",
    glowColor: "rgba(52,211,153,.15)",
    file: "1.stl",
    size: "13.2 MB", type: "stl", category: "decoracoes"
  }
];

// ── GitHub Release base URL — will be updated after first release ──
const RELEASE_BASE = "DOWNLOAD_URL_PLACEHOLDER";

// ── Render ──
function getTypeClass(type) {
  if (type === "stl") return "badge-stl";
  if (type === "3mf") return "badge-3mf";
  return "badge-zip";
}

function buildCard(m) {
  const url = `${RELEASE_BASE}/${encodeURIComponent(m.file)}`;
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.category = m.category;
  card.style.setProperty("--glow-color", m.glowColor);
  card.innerHTML = `
    <div class="card-visual" style="--glow-color:${m.glowColor}">
      ${m.emoji}
    </div>
    <div class="card-body">
      <div class="card-name">${m.name}</div>
      <div class="card-desc">${m.desc}</div>
      <div class="card-meta">
        <span class="badge ${getTypeClass(m.type)}">.${m.type}</span>
        <span class="file-size">${m.size}</span>
      </div>
      <a class="btn-download" href="${url}" download>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3M2 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Download
      </a>
    </div>`;
  card.addEventListener("click", (e) => {
    if (!e.target.closest(".btn-download")) openModal(m, url);
  });
  return card;
}

function render(filter = "all") {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  const list = filter === "all" ? MODELS : MODELS.filter(m => m.category === filter);
  document.getElementById("count").textContent = list.length;
  list.forEach(m => grid.appendChild(buildCard(m)));
}

// ── Filters ──
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

// ── Modal ──
function openModal(m, url) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <span class="modal-emoji">${m.emoji}</span>
    <h2>${m.name}</h2>
    <p>${m.desc}</p>
    <div class="modal-info">
      <span class="badge ${getTypeClass(m.type)}">.${m.type}</span>
      <span class="file-size" style="color:var(--muted)">${m.size}</span>
    </div>
    <a class="btn-download" href="${url}" download>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3M2 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Baixar ${m.file}
    </a>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// ── Init ──
render();
