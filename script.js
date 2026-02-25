/* ============================================
   DADOS DOS EQUIPAMENTOS
   ============================================ */
const equipments = [
  // ACABAMENTO E PISO
  { name: 'Alisadora de Concreto 36" (Gasolina)', category: "ACABAMENTO E PISO", image: "assets/equipment/alisadora-concreto-36.png" },
  { name: "Politriz de Piso 5CV (Trifásica)", category: "ACABAMENTO E PISO", image: "assets/equipment/politriz-piso-5cv.png" },
  { name: "Cortadora de Concreto (Gasolina)", category: "ACABAMENTO E PISO", image: "assets/equipment/cortadora-concreto.png" },

  // COMPACTAÇÃO
  { name: "Compactador de Percussão 14KN (Gasolina) 4T", category: "COMPACTAÇÃO", image: "assets/equipment/compactador-percussao-14kn.png" },
  { name: "Placa Vibratória 15KN (Gasolina)", category: "COMPACTAÇÃO", image: "assets/equipment/placa-vibratoria-15kn.png" },
  { name: "Placa Vibratória 30KN Reversível (Gasolina)", category: "COMPACTAÇÃO", image: "assets/equipment/placa-vibratoria-30kn.png" },
  { name: "Rolo Compactador Gasolina 20KN (BF700 Rental)", category: "COMPACTAÇÃO", image: "assets/equipment/rolo-compactador-gaoslina-20kn.png" },
  { name: "Rolo Compactador Gasolina 28KN (BF 1200 Rental)", category: "COMPACTAÇÃO", image: "assets/equipment/rolo-compactador-gaoslina-28kn.png" },

  // CONCRETAGEM
  { name: "Betoneira Rental 400L Monofásico", category: "CONCRETAGEM", image: "assets/equipment/betoneira-400l-monofasico.png" },
  { name: "Betoneira Rental 400L Trifásico", category: "CONCRETAGEM", image: "assets/equipment/betoneira-400l-trifasico.png" },
  { name: "Betoneira Rental 400L (Gasolina)", category: "CONCRETAGEM", image: "assets/equipment/betoneira-400l-gasolina.png" },
  { name: "Peneira Elétrica Giratória Monofásica", category: "CONCRETAGEM", image: "assets/equipment/peneira-eletrica-giratoria.png" },
  { name: "Motor Elétrico Dupla Isolação (Monofásico)", category: "CONCRETAGEM", image: "assets/equipment/motor-eletrico-dupla-isolacao.png" },
  { name: "Motor Acionador à Gasolina", category: "CONCRETAGEM", image: "assets/equipment/motor-acionador-gasolina.png" },
  { name: "Vibrador de Concreto Pendular", category: "CONCRETAGEM", image: "assets/equipment/vibrador-concreto-pendular.png" },
  { name: 'Motobomba Auto Escorvante 3" x 3" (Gasolina)', category: "CONCRETAGEM", image: "assets/equipment/motobomba-auto-escorvante.png" },
  { name: 'Bomba Mangote (5m x 3")', category: "CONCRETAGEM", image: "assets/equipment/bomba-mangote.png" },

  // FERRAMENTAS
  { name: 'Serra Circular 7"', category: "FERRAMENTAS", image: "assets/equipment/serra-circular-7.png" },
  { name: 'Serra Circular 9"', category: "FERRAMENTAS", image: "assets/equipment/serra-circular-9.png" },
  { name: "Serra Mármore", category: "FERRAMENTAS", image: "assets/equipment/serra-marmore.png" },
  { name: 'Cortadora Angular 14" (Makitão)', category: "FERRAMENTAS", image: "assets/equipment/cortadora-angular-14.png" },
  { name: 'Serra Rápida 14" (Policorte)', category: "FERRAMENTAS", image: "assets/equipment/serra-rapida-14.png" },
  { name: 'Esmerilhadeira Angular 4½"', category: "FERRAMENTAS", image: "assets/equipment/esmerilhadeira-4.5.png" },
  { name: 'Esmerilhadeira Angular 7"', category: "FERRAMENTAS", image: "assets/equipment/esmerilhadeira-7.png" },
  { name: "Vibrador de Concreto Portátil (Alta Rotação)", category: "FERRAMENTAS", image: "assets/equipment/vibrador-concreto-portatil.png" },
  { name: "Lixadeira de Parede e Teto com LED", category: "FERRAMENTAS", image: "assets/equipment/lixadeira-parede-teto.png" },
  { name: "Misturador de Argamassa", category: "FERRAMENTAS", image: "assets/equipment/misturador-argamassa.png" },
  { name: "Martelo Demolidor 17kg – Sextavado", category: "FERRAMENTAS", image: "assets/equipment/martelo-demolidor-17kg.png" },
  { name: "Martelo Demolidor 30kg – Sextavado", category: "FERRAMENTAS", image: "assets/equipment/martelo-demolidor-30kg.png" },
  { name: "Martelete Combinado 3Kg - SDS Plus", category: "FERRAMENTAS", image: "assets/equipment/martelete-combinado-3kg.png" },
  { name: "Furadeira de Mandril", category: "FERRAMENTAS", image: "assets/equipment/furadeira-mandril.png" },
  { name: "Martelo Rompedor 5Kg – SDS Max", category: "FERRAMENTAS", image: "assets/equipment/martelo-rompedor-5kg.png" },
  { name: "Martelo Rompedor 10Kg – SDS Max", category: "FERRAMENTAS", image: "assets/equipment/martelo-rompedor-10kg.png" },
  { name: "Martelo Rompedor 12Kg – SDS Max", category: "FERRAMENTAS", image: "assets/equipment/martelo-rompedor-12kg.png" },
  { name: "Martelo Combinado 10Kg – SDS Max", category: "FERRAMENTAS", image: "assets/equipment/martelo-combinado-10kg.png" },

  // GERADORES
  { name: "Gerador a Gasolina 8KVA (Monofásico)", category: "GERADORES", image: "assets/equipment/gerador-8kva.png" },
  { name: "Torre de Iluminação Solar (mod. Stander com 3 Holofotes)", category: "GERADORES", image: "assets/equipment/torre-iluminacao-solar-mod-stander-com-3-holofotes.png" },
  { name: "Totem Solar (para Carregamento)", category: "GERADORES", image: "assets/equipment/totem-solar-para-carregamento.png" },

  // SERRAS DE BANCADA
  { name: 'Mesa Cortadora de Blocos 14"', category: "SERRAS DE BANCADA", image: "assets/equipment/mesa-cortadora-blocos-14.png" },
  { name: "Serra Circular de Bancada com Motofreio (NR12/NR18) - 5CV", category: "SERRAS DE BANCADA", image: "assets/equipment/serra-circular-bancada-5cv.png" },
  { name: 'Rosqueadeira Elétrica de ½" a 4" (750W) BSTP', category: "SERRAS DE BANCADA", image: "assets/equipment/rosqueadeira-eletrica.png" },

  // MOVIMENTAÇÃO E ELEVAÇÃO
  { name: "Guincho de Coluna 400kg (Monofásico)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/guincho-coluna-400kg.png" },
  { name: "Mini Grua 500Kg (Trifásico)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/mini-grua-500kg.png" },
  { name: "Balde para Guincho de Coluna (50L)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/balde-guincho-50l.png" },
  { name: "Talha Manual de Corrente (3T x 5m)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/talha-manual-corrente.png" },
  { name: "Plataforma Aérea Elétrica (Tipo Tesoura) 9,80m (JLG ES4246)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/plataformas-aereas.png" },
  { name: "Plataforma Aérea Elétrica (Tipo Tesoura) 7,80m (JLG ES3246)", category: "MOVIMENTAÇÃO E ELEVAÇÃO", image: "assets/equipment/plataformas-aereas.png" },

  // MÁQUINAS DE SOLDA
  { name: "Máquina de Solda Inversora 160A", category: "MÁQUINAS DE SOLDA", image: "assets/equipment/solda-inversora-160a.png" },
  { name: "Máquina de Solda Retificadora 250A", category: "MÁQUINAS DE SOLDA", image: "assets/equipment/solda-retificadora-250a.png" },
  { name: "Máquina de Solda Retificadora 400A", category: "MÁQUINAS DE SOLDA", image: "assets/equipment/solda-retificadora-400a.png" },
];

/* ============================================
   DADOS DAS MARCAS
   ============================================ */
const brands = [
  { src: "assets/logo-husqvarna.png", alt: "Husqvarna" },
  { src: "assets/logo-vibromak.jpg", alt: "Vibromak" },
  { src: "assets/logo-balmer.png", alt: "Balmer" },
  { src: "assets/logo-finiti.png", alt: "Finiti" },
  { src: "assets/logo-konstrumack.png", alt: "Konstrumack" },
  { src: "assets/logo-makita.png", alt: "Makita" },
  { src: "assets/logo-matsuyama.png", alt: "Matsuyama" },
  { src: "assets/logo-menegotti.png", alt: "Menegotti" },
];

/* ============================================
   INICIALIZAÇÃO
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileMenu();
  initEquipmentFilter();
  initBrandsCarousel();
  initScrollAnimations();
  initSmoothScroll();
  initCopyright();
  initBackToTop();
});

/* ============================================
   HEADER - Efeito de scroll
   ============================================ */
function initHeader() {
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
  });
}

/* ============================================
   MOBILE MENU - Toggle
   ============================================ */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");
  const mobileLinks = mobileMenu.querySelectorAll(".mobile-menu__link");

  toggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("mobile-menu--open");
    if (isOpen) {
      mobileMenu.classList.remove("mobile-menu--open");
      iconMenu.style.display = "block";
      iconClose.style.display = "none";
    } else {
      mobileMenu.classList.add("mobile-menu--open");
      iconMenu.style.display = "none";
      iconClose.style.display = "block";
    }
  });

  // Fechar menu ao clicar em um link
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("mobile-menu--open");
      iconMenu.style.display = "block";
      iconClose.style.display = "none";
    });
  });
}

/* ============================================
   EQUIPMENT FILTER - Filtro de categorias
   ============================================ */
function initEquipmentFilter() {
  const grid = document.getElementById("equipment-grid");
  const filtersContainer = document.getElementById("equipment-filters");
  const buttons = filtersContainer.querySelectorAll(".equipment__filter-btn");

  // Arrow SVG
  const arrowSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>`;

  function renderEquipments(category) {
    const filtered = equipments.filter((e) => e.category === category);
    grid.innerHTML = "";

    filtered.forEach((equip, index) => {
      const card = document.createElement("div");
      card.className = "equipment__card";
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";

      card.innerHTML = `
        <div class="equipment__card-image">
          <img src="${equip.image}" alt="${equip.name}" loading="lazy">
          <span class="equipment__card-badge">${equip.category}</span>
        </div>
        <div class="equipment__card-body">
          <h3 class="equipment__card-name">${equip.name}</h3>
          <a href="https://wa.me/5585994109028?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es!%20%5BPor%20favor%2C%20enviar%20essa%20mensagem%5D" target="_blank" rel="noopener noreferrer" class="equipment__card-btn">
            Solicitar Orçamento
            ${arrowSVG}
          </a>
        </div>`;

      grid.appendChild(card);

      // Animar entrada do card
      setTimeout(() => {
        card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 100 * index);
    });
  }

  // Evento de clique nos botões de filtro
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remover classe ativa de todos
      buttons.forEach((b) => b.classList.remove("equipment__filter-btn--active"));
      // Adicionar ao clicado
      btn.classList.add("equipment__filter-btn--active");
      // Renderizar equipamentos da categoria
      renderEquipments(btn.dataset.category);
    });
  });

  // Renderizar categoria inicial
  renderEquipments("ACABAMENTO E PISO");
}

/* ============================================
   BRANDS CAROUSEL - Scroll infinito
   ============================================ */
function initBrandsCarousel() {
  const track = document.getElementById("brands-track");

  // Duplicar marcas 2 vezes (original + cópia) para loop contínuo
  const allBrands = [...brands, ...brands];

  allBrands.forEach((brand) => {
    const item = document.createElement("div");
    item.className = "brands__item";
    item.innerHTML = `<img src="${brand.src}" alt="${brand.alt}">`;
    track.appendChild(item);
  });
}

/* ============================================
   SCROLL ANIMATIONS - Intersection Observer
   ============================================ */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(
            entry.target.classList.contains("fade-in-left")
              ? "fade-in-left--visible"
              : entry.target.classList.contains("fade-in-right")
              ? "fade-in-right--visible"
              : "fade-in--visible"
          );
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "-80px 0px" }
  );

  document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right").forEach((el) => {
    observer.observe(el);
  });
}

/* ============================================
   SMOOTH SCROLL - Links âncora
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.getElementById("header").offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
      }
    });
  });
}

/* ============================================
   COPYRIGHT - Ano dinâmico
   ============================================ */
function initCopyright() {
  const el = document.getElementById("copyright");
  if (el) {
    el.textContent = `© ${new Date().getFullYear()} Tech Locações. Todos os direitos reservados.`;
  }
}

/* ============================================
   BACK TO TOP - Botão voltar ao topo
   ============================================ */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (btn) {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
