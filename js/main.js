document.addEventListener("DOMContentLoaded", () => {
  // Inicializa a biblioteca de animações
  AOS.init({
    duration: 800,
    once: true,
    offset: 50,
  });

  // --- TELA DE CARREGAMENTO ---
  const loadingScreen = document.getElementById("loadingScreen");
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.style.opacity = "0";
        loadingScreen.style.visibility = "hidden";
      }
    }, 500); // Um pequeno atraso para garantir que tudo carregou
  });

  // --- BARRA DE NAVEGAÇÃO (NAVBAR) ---
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Efeito da navbar ao rolar a página
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Funcionalidade do menu hamburger (para telas menores)
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  // Fecha o menu ao clicar em um link (em telas menores)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (hamburger.classList.contains("active")) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  });

  // --- ATUALIZAÇÃO DO LINK ATIVO NO MENU CONFORME A ROLAGEM ---
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", navHighlighter);

  function navHighlighter() {
    let scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      let sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document
          .querySelector(".nav-menu a[href*=" + sectionId + "]")
          .classList.add("active");
      } else {
        document
          .querySelector(".nav-menu a[href*=" + sectionId + "]")
          .classList.remove("active");
      }
    });
  }

  // --- FILTRO DE PROJETOS ---
  const filterButtons = document.querySelectorAll(
    ".projects-filter .filter-btn"
  );
  const projectCards = document.querySelectorAll(
    ".projects-grid .project-card"
  );

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // Remove a classe 'active' de todos os botões
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        // Adiciona 'active' ao botão clicado
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          if (filter === "all" || filter === category) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // --- FILTRO DE NOTÍCIAS ---
  const newsFilterButtons = document.querySelectorAll(
    ".news-filter .news-filter-btn"
  );
  const newsCards = document.querySelectorAll(".news-grid .news-card");

  if (newsFilterButtons.length > 0 && newsCards.length > 0) {
    newsFilterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        newsFilterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.getAttribute("data-news-filter");

        newsCards.forEach((card) => {
          const category = card.getAttribute("data-news-category");
          if (filter === "all" || filter === category) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // --- BOTÃO "CARREGAR MAIS NOTÍCIAS" ---
  const loadMoreNewsBtn = document.getElementById("loadMoreNews");
  if (loadMoreNewsBtn) {
    const allNewsCards = Array.from(
      document.querySelectorAll("#newsGrid .news-card")
    );
    const initialVisibleCount = 6; // Número de notícias visíveis inicialmente
    let visibleCount = initialVisibleCount;

    // Esconde os cards excedentes inicialmente
    allNewsCards
      .slice(initialVisibleCount)
      .forEach((card) => (card.style.display = "none"));

    // Esconde o botão se não houver mais cards para mostrar
    if (allNewsCards.length <= initialVisibleCount) {
      loadMoreNewsBtn.style.display = "none";
    }

    loadMoreNewsBtn.addEventListener("click", () => {
      const nextVisibleCount = visibleCount + 3; // Carrega mais 3
      allNewsCards.slice(visibleCount, nextVisibleCount).forEach((card) => {
        card.style.display = "block";
      });
      visibleCount = nextVisibleCount;

      // Esconde o botão se todos os cards estiverem visíveis
      if (visibleCount >= allNewsCards.length) {
        loadMoreNewsBtn.style.display = "none";
      }
    });
  }

  // --- FORMULÁRIO DE CONTATO ---
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Impede o envio real do formulário

      // Coleta dados do formulário
      const name = (document.getElementById('name') || {}).value || '';
      const email = (document.getElementById('email') || {}).value || '';
      const phone = (document.getElementById('phone') || {}).value || '';
      const service = (document.getElementById('service') || {}).value || '';
      const message = (document.getElementById('message') || {}).value || '';

      // Monta texto para enviar via WhatsApp (número já informado pelo usuário)
      const waNumber = '5579998988115';

      // Mensagem profissional com emojis — monta texto e aplica encodeURIComponent
      const hora = new Date().getHours();
      const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';

      const clienteNome = name ? name.trim() : '';
      const interesse = service ? service.trim() : '';
      const corpo = message ? message.trim() : '';
      const telefoneContato = phone ? phone.trim() : '-';
      const emailContato = email ? email.trim() : '-';

      // Para máxima compatibilidade, use marcadores ASCII simples em vez de emojis
      let textPlain = saudacao + ',\n\n';
      if (clienteNome) textPlain += `Meu nome é ${clienteNome}.\n`;
      textPlain += `Gostaria de obter informações sobre ${interesse || 'os serviços oferecidos'}.\n`;
      if (corpo) textPlain += `\nMensagem:\n${corpo}\n`;
      textPlain += `\nContato:\n- Telefone: ${telefoneContato}\n- E-mail: ${emailContato}\n\n`;
      textPlain += `Aguardo retorno. Obrigado.\n\nAtenciosamente,\n${clienteNome}`;

      const url = `https://wa.me/${waNumber}?text=` + encodeURIComponent(textPlain);

      // Abre o chat do WhatsApp em nova aba/janela
      window.open(url, '_blank');

      // Mostra feedback rápido na página
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'flex';

      // Reset simples após 5s
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        if (formSuccess) formSuccess.style.display = 'none';
      }, 5000);
    });
  }

  // --- BOTÃO "VOLTAR AO TOPO" ---
  const backToTopButton = document.getElementById("backToTop");

  if (backToTopButton) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    });

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Carrega posts do blog (se a função estiver disponível)
  if (typeof loadBlogPosts === "function") loadBlogPosts();

  // --- REVEAL ON SCROLL E PARALLAX (About section) ---
  const revealElems = document.querySelectorAll('.about-text, .about-image');
  if (revealElems.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElems.forEach(el => observer.observe(el));

    // Parallax: move image slightly on scroll
    const parallaxImg = document.querySelector('.about-image[data-parallax] img');
    if (parallaxImg) {
      window.addEventListener('scroll', () => {
        const rect = parallaxImg.getBoundingClientRect();
        const windowH = window.innerHeight;
        // only apply when visible
        if (rect.top < windowH && rect.bottom > 0) {
          const percent = (windowH - rect.top) / (windowH + rect.height);
          const translate = (percent - 0.5) * 18; // range approx -9px to 9px
          parallaxImg.style.transform = `translateY(${translate}px)`;
        }
      }, { passive: true });
    }
  }

  // --- ABOUT CTA: open contact section modal/scroll ---
  const aboutContactBtn = document.getElementById('aboutContactBtn');
  if (aboutContactBtn) {
    aboutContactBtn.addEventListener('click', (e) => {
      // smooth scroll to contact section
      e.preventDefault();
      const target = document.querySelector('#contact');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});

// --- MODAIS (JANELAS POP-UP) ---

// Dados de exemplo para os modais (substitua pelo conteúdo real)
const projectData = {
  project1: {
    title: "Casa Alto Padrão",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    description:
      "Descrição detalhada do projeto da casa de alto padrão, incluindo os desafios, as soluções aplicadas e os resultados alcançados. Foco na integração entre arquitetura e engenharia estrutural.",
    details: [
      "Concreto armado",
      "Fundações profundas",
      "Área construída: 450m²",
    ],
  },
  project2: {
    title: "Edifício Comercial",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    description:
      "Detalhes sobre o projeto estrutural e de fundações para um edifício comercial de múltiplos andares. Otimização de materiais e cronograma foram os pontos-chave.",
    details: ["Estrutura mista", "Análise sísmica", "15 pavimentos"],
  },
  // Adicione os outros projetos aqui (project3, project4, etc.)
};

const newsData = {
  news1: {
    title: "O Futuro da Engenharia: BIM e Modelagem 3D Avançada",
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800",
    content:
      "<p>A tecnologia BIM (Building Information Modeling) está revolucionando a forma como projetamos e construímos. Descubra como essa metodologia pode otimizar seus projetos e reduzir custos significativamente.</p><p>A implementação do BIM permite uma visão holística do ciclo de vida de uma edificação, desde o conceito inicial até a demolição, facilitando a colaboração entre equipes e a detecção de conflitos antes do início da obra.</p>",
  },
  news2: {
    title: "Concreto Autoadensável: Vantagens e Aplicações",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    content:
      "<p>Conheça as características do concreto autoadensável e como ele pode acelerar sua obra mantendo alta qualidade estrutural. Sua fluidez permite preencher formas complexas sem a necessidade de vibração, reduzindo mão de obra e tempo.</p>",
  },
  // Adicione as outras notícias aqui (news3, news4, etc.)
};

const projectModal = document.getElementById("projectModal");
const projectModalContent = document.getElementById("projectModalContent");
const newsModal = document.getElementById("newsModal");
const newsModalContent = document.getElementById("newsModalContent");

function openProjectModal(projectId) {
  const data = projectData[projectId];
  if (!data) return;

  projectModalContent.innerHTML = `
        <img src="${data.img}" alt="${
    data.title
  }" style="width: 100%; height: 350px; object-fit: cover; border-radius: 20px 20px 0 0;">
        <div style="padding: 30px;">
            <h3 style="font-size: 28px; margin-bottom: 15px;">${data.title}</h3>
            <p style="margin-bottom: 25px; color: var(--text-secondary);">${
              data.description
            }</p>
            <ul style="list-style: none; padding: 0;">${data.details
              .map(
                (item) =>
                  `<li style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;"><i class="fas fa-check-circle" style="color: var(--accent-color);"></i> ${item}</li>`
              )
              .join("")}</ul>
        </div>
    `;
  projectModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  projectModal.classList.remove("active");
  document.body.style.overflow = "auto";
}

function openNewsModal(newsId) {
  const data = newsData[newsId];
  if (!data) return;

  newsModalContent.innerHTML = `
        <img src="${data.img}" alt="${data.title}" style="width: 100%; height: 350px; object-fit: cover; border-radius: 20px 20px 0 0;">
        <div style="padding: 30px;">
            <h3 style="font-size: 28px; margin-bottom: 15px;">${data.title}</h3>
            <div class="news-modal-text">${data.content}</div>
        </div>
    `;
  newsModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeNewsModal() {
  newsModal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Fechar modais ao clicar fora do conteúdo
window.onclick = function (event) {
  if (event.target == projectModal) {
    closeProjectModal();
  }
  if (event.target == newsModal) {
    closeNewsModal();
  }
};

// Disponibiliza as funções de modal globalmente para que o 'onclick' no HTML funcione
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.openNewsModal = openNewsModal;
window.closeNewsModal = closeNewsModal;

// --- BLOG / POSTS DINÂMICOS ---
let blogPosts = [];

async function loadBlogPosts() {
  try {
    const resp = await fetch("blog/posts.json");
    if (!resp.ok) return;
    blogPosts = await resp.json();
    renderIndexPreviews(3);
    if (document.getElementById("blogHero")) {
      renderBlogHero();
    }
    if (document.getElementById("blogList")) {
      renderBlogList();
      // inicializa filtros no blog (se houver query ?tag=...)
      try {
        const params = new URLSearchParams(window.location.search);
        const tag = params.get("tag");
        initNewsFilters(tag);
      } catch (e) {
        initNewsFilters();
      }
    }
  } catch (err) {
    console.error("Erro ao carregar posts do blog:", err);
  }
}

function renderIndexPreviews(limit = 3) {
  const grid = document.getElementById("newsGrid");
  if (!grid || !Array.isArray(blogPosts)) return;
  grid.innerHTML = "";
  const items = blogPosts.slice(0, limit);
  items.forEach((post) => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.setAttribute("data-aos", "fade-up");
    // badge de categoria com link para o blog filtrado pela tag principal
    const cat = (post.tags && post.tags[0]) || "Notícia";
    const catParam = encodeURIComponent(cat);
    card.innerHTML = `
            <div class="news-image">
                <img src="${post.img}" alt="${post.title}" loading="lazy">
                <a href="blog.html?tag=${catParam}" class="news-category">${cat}</a>
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span><i class="far fa-calendar"></i> ${new Date(
                      post.date
                    ).toLocaleDateString()}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.summary}</p>
                <a href="#" class="news-link" onclick="openPostModal('${
                  post.id
                }'); return false;">Ler Mais <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
    grid.appendChild(card);
  });
  if (window.AOS) AOS.refresh();
}

function renderBlogList() {
  const list = document.getElementById("blogList");
  if (!list || !Array.isArray(blogPosts)) return;
  list.innerHTML = "";
  // se houver um post em destaque, pule o primeiro elemento na lista
  const postsToRender = blogPosts.slice(
    document.getElementById("blogHero") ? 1 : 0
  );
  postsToRender.forEach((post) => {
    const el = document.createElement("div");
    el.className = "news-card";
    el.setAttribute("data-aos", "fade-up");
    const cat = (post.tags && post.tags[0]) || "Notícia";
    el.setAttribute("data-news-category", cat);
    el.innerHTML = `
            <div class="news-image">
                <img src="${post.img}" alt="${post.title}" loading="lazy">
                <div class="news-category">${cat}</div>
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span><i class="far fa-calendar"></i> ${new Date(
                      post.date
                    ).toLocaleDateString()}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.summary}</p>
                <a href="#" class="news-link" onclick="openPostModal('${
                  post.id
                }'); return false;">Ler Artigo <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
    list.appendChild(el);
  });
  if (window.AOS) AOS.refresh();
}

function initNewsFilters(initialTag) {
  const buttons = document.querySelectorAll(".news-filter .news-filter-btn");
  const cardsSelector = ".news-grid .news-card";

  function applyFilter(filter) {
    const cards = document.querySelectorAll(cardsSelector);
    cards.forEach((card) => {
      const cat = card.getAttribute("data-news-category") || "";
      if (filter === "all" || filter === cat) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
    // também ajustar visibilidade do post em destaque (hero)
    const heroContainer = document.getElementById("blogHero");
    if (heroContainer) {
      const heroEl = heroContainer.querySelector(".blog-hero");
      if (heroEl) {
        const heroCat = heroEl.getAttribute("data-news-category") || "";
        if (filter === "all" || filter === heroCat) {
          heroContainer.style.display = "block";
        } else {
          heroContainer.style.display = "none";
        }
      }
    }
  }

  buttons.forEach((btn) => {
    // reset existing handlers then attach
    btn.onclick = () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-news-filter");
      applyFilter(filter);
    };
  });

  // apply initial tag if provided
  if (initialTag) {
    const match = Array.from(buttons).find(
      (b) => b.getAttribute("data-news-filter") === initialTag
    );
    if (match) {
      match.click();
    } else {
      // fallback: show only posts matching tag
      applyFilter(initialTag);
    }
  }
}

function renderBlogHero() {
  const heroContainer = document.getElementById("blogHero");
  if (!heroContainer || !Array.isArray(blogPosts) || blogPosts.length === 0)
    return;
  const post = blogPosts[0];
  const mainTag = (post.tags && post.tags[0]) || "Notícia";
  heroContainer.innerHTML = `
        <div class="blog-hero">
            <div class="blog-hero-inner">
                <div class="hero-featured-image">
                    <img src="${post.img}" alt="${post.title}" loading="lazy">
                </div>
                <div class="hero-featured-content">
                    <div class="section-badge">Destaque</div>
                    <h1 class="section-title" style="font-size:34px; margin-top:10px;">${post.title}</h1>
                    <p class="section-subtitle" style="margin-top:12px;">${post.summary}</p>
                    <div style="margin-top:20px;">
                        <a href="#" class="btn btn-hero" onclick="openPostModal('${post.id}'); return false;">Ler artigo completo</a>
                    </div>
                </div>
            </div>
        </div>
    `;
  // marca o container com a categoria principal para permitir filtros
  const heroEl = heroContainer.querySelector(".blog-hero");
  if (heroEl) heroEl.setAttribute("data-news-category", mainTag);
  if (window.AOS) AOS.refresh();
}

function openPostModal(postId) {
  const post = blogPosts.find((p) => p.id === postId);
  if (!post) {
    // fallback para dados antigos
    return openNewsModal(postId);
  }

  newsModalContent.innerHTML = `
        <img src="${post.img}" alt="${post.title}" style="width:100%; height:350px; object-fit:cover; border-radius:20px 20px 0 0;">
        <div style="padding:30px;">
            <h3 style="font-size:28px; margin-bottom:15px;">${post.title}</h3>
            <div class="news-modal-text">${post.content}</div>
        </div>
    `;
  newsModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

window.openPostModal = openPostModal;
