  /* =============================================
     ABRI IMMOBILIER
     Tous droits réservés
     ============================================= */

/* ════ LOADER ════════ */
   (function () {
    const loader  = document.getElementById('pageLoader');
    const bar     = document.getElementById('loaderBar');
    const percent = document.getElementById('loaderPercent');
  
    if (!loader || !bar || !percent) return;
  
    // on retire le loader immédiatement
    if (sessionStorage.getItem('abri_loaded')) {
      loader.remove();
      return;
    }
  
    // Bloquer le scroll pendant le loader
    document.body.classList.add('is-loading');
  
    let current = 0;

  
    function tick() {
      if (current >= 92) return;
      current = Math.min(current + getStep(current), 92);
      update(current);
      setTimeout(tick, 40);
    }
  
    function update(val) {
      const rounded = Math.floor(val);
      bar.style.width     = val + '%';
      percent.textContent = rounded + '%';
    }
  
    function finish() {
      // Sprint final 92 → 100
      let v = current;
      const sprint = setInterval(() => {
        v = Math.min(v + 1, 100);
        update(v);
        if (v >= 100) {
          clearInterval(sprint);
          // Temps de lecture à 100% avant disparition
          setTimeout(hide, 600);
        }
      }, 30);
    }
  
    function hide() {
      loader.classList.add('loader--exit');
      document.body.classList.remove('is-loading');
      sessionStorage.setItem('abri_loaded', '1');
      setTimeout(() => loader.remove(), 750);
    }
  
    // Lancer la progression
    setTimeout(tick, 300);
  
    // Quand la page est vraiment chargée → sprint final vers 100%
    if (document.readyState === 'complete') {
      setTimeout(finish, 3500);
    } else {
      window.addEventListener('load', () => {
        // Attendre au moins 3.5s pour laisser le tracé SVG et la progression
        const elapsed = performance.now();
        const minDelay = Math.max(0, 3500 - elapsed);
        setTimeout(finish, minDelay);
      }, { once: true });
    }
  })();
  
  
  /* TOAST */
  function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
  
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
  
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });
  
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }
  
  /*  FORMAT PRIX  */
  function formatPrix(prix, statut) {
    if (statut === 'location') {
      return prix.toLocaleString('fr-FR') + ' €/mois';
    }
    return prix.toLocaleString('fr-FR') + ' €';
  }
  
  /*  DONNÉES BIENS  */
  const ALL_BIENS = [
    {
      id: 1, type: 'maison', statut: 'vente',
      titre: 'Maison de Village avec Terrasse', localisation: 'Fabrègues',
      prix: 389000, surface: 148, pieces: 5, chambres: 3, sallesDeBain: 2,
      description: 'Belle maison de village entièrement rénovée, alliant charme de l\'ancien et confort moderne. Cuisine ouverte sur salon, terrasse ensoleillée, garage. À deux pas du centre-village.',
      images: ['images_biens/AB-001/maison_AB-001.jpeg','images_biens/AB-001/cuisine_AB-001.jpeg','images_biens/AB-001/salon_AB-001.jpeg'],
      featured: true, dpe: 'C', ref: 'AB-001'
    },
    {
      id: 2, type: 'appartement', statut: 'vente',
      titre: 'Appartement T3 Vue Dégagée', localisation: 'Fabrègues',
      prix: 187000, surface: 68, pieces: 3, chambres: 2, sallesDeBain: 1,
      description: 'Bel appartement T3 au 3ème étage avec ascenseur, vue dégagée sur le village. Séjour lumineux, deux chambres, cuisine équipée, balcon. Parking en sous-sol inclus.',
      images: ['images_biens/AB-002/maison_AB-002.jpeg','images_biens/AB-002/entrer_AB-002.jpeg','images_biens/AB-002/salon_AB-002.jpeg'],
      featured: true, dpe: 'B', ref: 'AB-002'
    },
    {
      id: 3, type: 'maison', statut: 'vente',
      titre: 'Villa Contemporaine avec Piscine', localisation: 'Fabrègues',
      prix: 695000, surface: 210, pieces: 7, chambres: 4, sallesDeBain: 3,
      description: 'Magnifique villa contemporaine sur terrain de 800m², piscine, double garage, dressing master. Finitions haut de gamme, cuisine Boffi, domotique intégrée. Environnement calme.',
      images: ['images_biens/AB-003/exterieur_AB-003.jpeg','images_biens/AB-003/maison_AB-003.jpeg','images_biens/AB-003/chambre_AB-003.jpeg'],
      featured: true, dpe: 'A', ref: 'AB-003'
    },
    {
      id: 4, type: 'appartement', statut: 'vente',
      titre: 'Studio Rénové Centre Village', localisation: 'Fabrègues',
      prix: 97000, surface: 32, pieces: 1, chambres: 0, sallesDeBain: 1,
      description: 'Studio entièrement rénové en 2023, idéal investissement locatif ou résidence principale. Cuisine équipée, salle d\'eau moderne, lumineux. Loué actuellement 520€/mois.',
      images: ['images_biens/AB-004/appartement_AB-004.jpeg','images_biens/AB-004/salon_AB-004.jpeg','images_biens/AB-004/cuisine_AB-004.jpeg'],
      featured: true, dpe: 'D', ref: 'AB-004'
    },
    {
      id: 5, type: 'maison', statut: 'vente',
      titre: 'Maison de Plain-Pied Jardin', localisation: 'Mireval',
      prix: 342000, surface: 120, pieces: 5, chambres: 3, sallesDeBain: 2,
      description: 'Maison plain-pied de 120m² sur terrain de 500m², idéale famille. 3 chambres dont une suite parentale, séjour cathédrale, cuisine ouverte. Jardin arboré, garage double.',
      images: ['images_biens/AB-005/maison_AB-005.jpeg','images_biens/AB-005/salon_AB-005.jpeg','images_biens/AB-005/cuisine_AB-005.jpeg'],
      featured: false, dpe: 'C', ref: 'AB-005'
    }
  ];
  
  /*  DÉTECTION DE PAGE  */
  /* Évalué dans DOMContentLoaded pour être sûr que le body est lisible */
  function isAcheterPage() {
    return document.body.classList.contains('page-acheter');
  }
  
  /*  RÉSOLUTION CHEMIN IMAGE  */
  function resolveImg(path) {
    if (!path) return '';
    // Si c'est déjà une URL absolue (http/https), on la renvoie telle quelle
    if (path.startsWith('http')) return path;
    // Depuis le dossier pages/, on remonte avec ../
    return isAcheterPage() ? '../' + path : path;
  }
  
  function loadBiens() {
    renderBiens(ALL_BIENS);
  }
  
  /*  RENDU DES CARTES BIENS  */
  function renderBiens(biens) {
    const grid    = document.getElementById('biensGrid');
    const empty   = document.getElementById('biensEmpty');
    const footer  = document.querySelector('.biens__footer');
    const counter = document.getElementById('biensCount');
  
    if (!grid) return;
  
    // Trier
    const bienVente = biens
      .filter(b => b.statut === 'vente')
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  
    if (bienVente.length === 0) {
      grid.innerHTML = '';
      if (empty)   empty.style.display = 'block';
      if (footer)  footer.style.display = 'none';
      if (counter) counter.innerHTML = '';
      return;
    }
  
    if (empty)  empty.style.display = 'none';
    if (footer) footer.style.display = '';
  
    // Page biens-a-acheter → TOUS les biens | Accueil → 4 maximum
    const displayed = isAcheterPage() ? bienVente : bienVente.slice(0, 4);
  
    // Compteur (page biens uniquement)
    if (counter) {
      counter.innerHTML = `<strong>${displayed.length}</strong> bien${displayed.length > 1 ? 's' : ''} disponible${displayed.length > 1 ? 's' : ''}`;
    }
  
    grid.innerHTML = displayed.map((bien, idx) => buildCard(bien, idx)).join('');
  
    // Événements clic
    grid.querySelectorAll('.bien-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id, 10);
        const bien = ALL_BIENS.find(b => b.id === id);
        if (bien) openModal(bien);
      });
    });
  
    // Reveal observer
    grid.querySelectorAll('.bien-card').forEach(el => {
      el.style.animationDelay = `${Array.from(grid.children).indexOf(el) * 0.08}s`;
      revealObserver.observe(el);
    });
  }
  
  function buildCard(bien, idx) {
    const mainImg  = resolveImg(bien.images[0]) || 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80';
    const thumbs   = bien.images.slice(1, 3).map(resolveImg);
    const typeLabel = {
      maison:      'Maison',
      appartement: 'Appartement',
      terrain:     'Terrain',
      local:       'Local'
    }[bien.type] || bien.type;
  
    const dpeHtml  = bien.dpe
      ? `<span class="bien-card__dpe" data-dpe="${bien.dpe}">${bien.dpe}</span>`
      : '';
  
    const thumbsHtml = thumbs.map(src => `
      <div class="bien-card__thumb">
        <img src="${src}" alt="" loading="lazy" />
      </div>
    `).join('');
  
    return `
      <article class="bien-card reveal" data-id="${bien.id}" tabindex="0" role="button" aria-label="Voir le détail : ${bien.titre}">
        <div class="bien-card__gallery">
          <img class="bien-card__gallery-main" src="${mainImg}" alt="${bien.titre}" loading="${idx < 2 ? 'eager' : 'lazy'}" />
          <div class="bien-card__gallery-thumbs">${thumbsHtml}</div>
          <span class="bien-card__badge">${typeLabel} à vendre</span>
          ${dpeHtml}
        </div>
        <div class="bien-card__body">
          <div class="bien-card__meta">
            <span class="bien-card__type">${typeLabel}</span>
            <span class="bien-card__ref">Réf. ${bien.ref}</span>
          </div>
          <h3 class="bien-card__title">${bien.titre}</h3>
          <p class="bien-card__loc">${bien.localisation}</p>
          <div class="bien-card__specs">
            ${bien.surface ? `<span class="bien-card__spec"><span class="bien-card__spec-icon">📐</span> ${bien.surface} m²</span>` : ''}
            ${bien.pieces  ? `<span class="bien-card__spec"><span class="bien-card__spec-icon">🏠</span> ${bien.pieces} pièces</span>` : ''}
            ${bien.chambres ? `<span class="bien-card__spec"><span class="bien-card__spec-icon">🛏</span> ${bien.chambres} ch.</span>` : ''}
            ${bien.sallesDeBain ? `<span class="bien-card__spec"><span class="bien-card__spec-icon">🛁</span> ${bien.sallesDeBain} sdb</span>` : ''}
          </div>
          <div class="bien-card__footer">
            <div>
              <span class="bien-card__price">${formatPrix(bien.prix, bien.statut)}</span>
              <span class="bien-card__price-label">Honoraires inclus</span>
            </div>
            <button class="bien-card__cta" aria-label="Voir le détail">→</button>
          </div>
        </div>
      </article>
    `;
  }
  
  /*  MODAL BIEN  */
  let currentModalImgIdx = 0;
  let imageViewerEscHandler = null;
  let imageViewerNavHandler = null;
  let imageViewerImages = [];
  let imageViewerCurrentIdx = 0;
  
  function updateImageViewerImage() {
    const viewerImg = document.getElementById('imageViewerImg');
    if (!viewerImg || imageViewerImages.length === 0) return;
  
    const safeIdx = Math.max(0, Math.min(imageViewerCurrentIdx, imageViewerImages.length - 1));
    imageViewerCurrentIdx = safeIdx;
  
    const current = imageViewerImages[imageViewerCurrentIdx];
    viewerImg.src = current.src;
    viewerImg.alt = current.alt || 'Image du bien';
  }
  
  function goToNextImageViewerImage() {
    if (imageViewerImages.length <= 1) return;
    imageViewerCurrentIdx = (imageViewerCurrentIdx + 1) % imageViewerImages.length;
    updateImageViewerImage();
  }
  
  function goToPrevImageViewerImage() {
    if (imageViewerImages.length <= 1) return;
    imageViewerCurrentIdx = (imageViewerCurrentIdx - 1 + imageViewerImages.length) % imageViewerImages.length;
    updateImageViewerImage();
  }
  
  function openImageViewer(images, startIdx = 0) {
    let viewer = document.getElementById('imageViewer');
  
    if (!viewer) {
      viewer = document.createElement('div');
      viewer.id = 'imageViewer';
      viewer.className = 'image-viewer';
      viewer.setAttribute('aria-hidden', 'true');
      viewer.innerHTML = `
        <div class="image-viewer__backdrop" data-close="true"></div>
        <div class="image-viewer__inner">
          <button class="image-viewer__close" id="imageViewerClose" aria-label="Fermer l'image en grand">✕</button>
          <button class="image-viewer__nav image-viewer__nav--prev" id="imageViewerPrev" aria-label="Image précédente">‹</button>
          <img class="image-viewer__img" id="imageViewerImg" src="" alt="" />
          <button class="image-viewer__nav image-viewer__nav--next" id="imageViewerNext" aria-label="Image suivante">›</button>
        </div>
      `;
      document.body.appendChild(viewer);
  
      viewer.addEventListener('click', (e) => {
        if (e.target.dataset.close === 'true') {
          closeImageViewer();
        }
      });
  
      const closeBtn = viewer.querySelector('#imageViewerClose');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeImageViewer);
      }
  
      const prevBtn = viewer.querySelector('#imageViewerPrev');
      const nextBtn = viewer.querySelector('#imageViewerNext');
      if (prevBtn) prevBtn.addEventListener('click', goToPrevImageViewerImage);
      if (nextBtn) nextBtn.addEventListener('click', goToNextImageViewerImage);
    }
  
    imageViewerImages = Array.isArray(images) ? images : [];
    imageViewerCurrentIdx = Number.isInteger(startIdx) ? startIdx : 0;
    updateImageViewerImage();
  
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
  
    imageViewerEscHandler = (e) => {
      if (e.key === 'Escape') closeImageViewer();
    };
    imageViewerNavHandler = (e) => {
      if (e.key === 'ArrowRight') goToNextImageViewerImage();
      if (e.key === 'ArrowLeft') goToPrevImageViewerImage();
    };
  
    document.addEventListener('keydown', imageViewerEscHandler);
    document.addEventListener('keydown', imageViewerNavHandler);
  }
  
  function closeImageViewer() {
    const viewer = document.getElementById('imageViewer');
    if (!viewer) return;
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
  
    if (imageViewerEscHandler) {
      document.removeEventListener('keydown', imageViewerEscHandler);
      imageViewerEscHandler = null;
    }
  
    if (imageViewerNavHandler) {
      document.removeEventListener('keydown', imageViewerNavHandler);
      imageViewerNavHandler = null;
    }
  }
  
  function openModal(bien) {
    const modal   = document.getElementById('bienModal');
    const content = document.getElementById('modalContent');
    if (!modal || !content) return;
  
    currentModalImgIdx = 0;
  
    const typeLabel = {
      maison:      'Maison',
      appartement: 'Appartement',
      terrain:     'Terrain',
      local:       'Local'
    }[bien.type] || bien.type;
  
    const thumbsHtml = bien.images.map(resolveImg).map((src, i) => `
      <div class="modal__gallery-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
        <img src="${src}" alt="" loading="lazy" />
      </div>
    `).join('');
  
    content.innerHTML = `
      <div class="modal__gallery">
        <img class="modal__gallery-img" id="modalGalleryImg" src="${resolveImg(bien.images[0])}" alt="${bien.titre}" />
        <div class="modal__gallery-thumbs">${thumbsHtml}</div>
        <button class="modal__gallery-zoom" id="modalGalleryZoom" aria-label="Voir l'image en grand">🔍</button>
      </div>
      <div class="modal__body">
        <p class="modal__type">${typeLabel} · Réf. ${bien.ref}</p>
        <h2 class="modal__title" id="modalTitle">${bien.titre}</h2>
        <p class="modal__loc">📍 ${bien.localisation}</p>
  
        <div class="modal__specs">
          ${bien.surface     ? `<div class="modal__spec"><span class="modal__spec-val">${bien.surface} m²</span><span class="modal__spec-label">Surface</span></div>` : ''}
          ${bien.pieces      ? `<div class="modal__spec"><span class="modal__spec-val">${bien.pieces}</span><span class="modal__spec-label">Pièces</span></div>` : ''}
          ${bien.chambres    ? `<div class="modal__spec"><span class="modal__spec-val">${bien.chambres}</span><span class="modal__spec-label">Chambres</span></div>` : ''}
          ${bien.sallesDeBain ? `<div class="modal__spec"><span class="modal__spec-val">${bien.sallesDeBain}</span><span class="modal__spec-label">Salle(s) de bain</span></div>` : ''}
          ${bien.dpe         ? `<div class="modal__spec"><span class="modal__spec-val">${bien.dpe}</span><span class="modal__spec-label">DPE</span></div>` : ''}
        </div>
  
        <p class="modal__desc">${bien.description}</p>
  
        <div class="modal__footer">
          <div>
            <span class="modal__price">${formatPrix(bien.prix, bien.statut)}</span>
            <span class="modal__price-label">Honoraires inclus · ${bien.statut === 'vente' ? 'À vendre' : 'À louer'}</span>
          </div>
          <button class="modal__contact-btn" id="modalContactBtn">Nous contacter pour ce bien</button>
        </div>
      </div>
    `;
  
    // Galerie thumbs
    content.querySelectorAll('.modal__gallery-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const idx = parseInt(thumb.dataset.idx, 10);
        currentModalImgIdx = idx;
        document.getElementById('modalGalleryImg').src = resolveImg(bien.images[idx]);
        content.querySelectorAll('.modal__gallery-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  
    // Zoom image
    const zoomBtn = content.querySelector('#modalGalleryZoom');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const imagesForViewer = bien.images.map(resolveImg).map((src, i) => ({
          src,
          alt: `${bien.titre} - image ${i + 1}`
        }));
        openImageViewer(imagesForViewer, currentModalImgIdx);
      });
    }
  
    // Bouton contact
    const contactBtn = content.querySelector('#modalContactBtn');
    if (contactBtn) {
      contactBtn.addEventListener('click', () => {
        closeModal();
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
          // Pré-remplir le champ demande
          const select = document.getElementById('cDemande');
          if (select) select.value = 'achat';
          const msg = document.getElementById('cMessage');
          if (msg) msg.value = `Bonjour, je suis intéressé(e) par le bien "${bien.titre}" (Réf. ${bien.ref}). Pourriez-vous me recontacter ?`;
        }
      });
    }
  
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  
  function closeModal() {
    const modal = document.getElementById('bienModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  
  /*  FILTRES  */
  function applyFilters() {
    const type       = document.getElementById('filterType')?.value || '';
    const loc        = document.getElementById('filterLoc')?.value || '';
    const budget     = document.getElementById('filterBudget')?.value || '';
    const surfaceMin = Number(document.getElementById('filterSurfaceMin')?.value || 0);
    const piecesMin  = Number(document.getElementById('filterPiecesMin')?.value || 0);
    const chambresMin = Number(document.getElementById('filterChambresMin')?.value || 0);
  
    let filtered = ALL_BIENS.filter(b => b.statut === 'vente');
  
    if (type) filtered = filtered.filter(b => b.type === type);
    if (loc) filtered = filtered.filter(b => b.localisation === loc);
  
    if (budget) {
      const [min, max] = budget.split('-').map(Number);
      filtered = filtered.filter(b => b.prix >= min && b.prix <= max);
    }
  
    if (surfaceMin > 0) {
      filtered = filtered.filter(b => Number(b.surface || 0) >= surfaceMin);
    }
  
    if (piecesMin > 0) {
      filtered = filtered.filter(b => Number(b.pieces || 0) >= piecesMin);
    }
  
    if (chambresMin > 0) {
      filtered = filtered.filter(b => Number(b.chambres || 0) >= chambresMin);
    }
  
    renderBiens(filtered);
  }
  
  function resetFilters() {
    const filterType       = document.getElementById('filterType');
    const filterLoc        = document.getElementById('filterLoc');
    const filterBudget     = document.getElementById('filterBudget');
    const filterSurfaceMin = document.getElementById('filterSurfaceMin');
    const filterPiecesMin  = document.getElementById('filterPiecesMin');
    const filterChambresMin = document.getElementById('filterChambresMin');
  
    if (filterType) filterType.value = '';
    if (filterLoc) filterLoc.value = '';
    if (filterBudget) filterBudget.value = '';
    if (filterSurfaceMin) filterSurfaceMin.value = '';
    if (filterPiecesMin) filterPiecesMin.value = '';
    if (filterChambresMin) filterChambresMin.value = '';
  
    // Refermer et réinitialiser les filtres avancés
    const advFilters = [
      document.getElementById('advancedFilters'),
      document.getElementById('advancedFiltersPieces'),
      document.getElementById('advancedFiltersBedrooms')
    ].filter(Boolean);
    advFilters.forEach(g => g.setAttribute('hidden', ''));
  
    const filterMore = document.getElementById('filterMore');
    if (filterMore) {
      filterMore.setAttribute('aria-expanded', 'false');
      filterMore.textContent = 'Filtre +';
    }
  
    renderBiens(ALL_BIENS);
  }
  
  /*  REVEAL SCROLL  */
  let revealObserver;
  
  function initReveal() {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }
  
  /*  NAV SCROLL  */
  function initNavScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;
  
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    };
  
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  
  /*  MENU MOBILE  */
  function initMobileMenu() {
    const burger      = document.getElementById('navBurger');
    const mobileMenu  = document.getElementById('navMobile');
    const closeBtn    = document.getElementById('navMobileClose');
    const mobileLinks = document.querySelectorAll('.nav__mobile-link');
  
    if (!burger || !mobileMenu) return;
  
    function openMenu() {
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      burger.classList.add('active');
      document.body.classList.add('menu-open');
    }
  
    function closeMenu() {
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      burger.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  
    burger.addEventListener('click', () => {
      mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
    });
  
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
  
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
  }
  
  /*  FORMULAIRE CONTACT  */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
  
    form.addEventListener('submit', e => {
      e.preventDefault();
  
      // Validation
      let valid = true;
      const nom    = form.querySelector('[name="nom"]');
      const email  = form.querySelector('[name="email"]');
      const msg    = form.querySelector('[name="message"]');
      const consent = form.querySelector('[name="consent"]');
  
      [nom, email, msg].forEach(field => {
        field.classList.remove('error');
        if (!field?.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
      });
  
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('error');
        valid = false;
      }
  
      if (!consent?.checked) {
        showToast('Veuillez accepter les conditions d\'utilisation.');
        valid = false;
      }
  
      if (!valid) {
        showToast('Veuillez remplir tous les champs obligatoires.');
        return;
      }
  
      // Simulation envoi
      const btn = form.querySelector('.contact__form-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Envoi…';
      }
  
      setTimeout(() => {
        form.reset();
        const success = document.getElementById('contactSuccess');
        if (success) success.classList.add('show');
        showToast('✓ Message envoyé avec succès !');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Envoyer';
        }
        setTimeout(() => {
          if (success) success.classList.remove('show');
        }, 6000);
      }, 1200);
    });
  }
  
  /*  CUSTOM CURSOR (desktop)  */
  function initCursor() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
  
    const cursor = document.createElement('div');
    cursor.id = 'abri-cursor';
    Object.assign(cursor.style, {
      position:       'fixed',
      width:          '10px',
      height:         '10px',
      background:     'var(--brown-warm)',
      borderRadius:   '50%',
      pointerEvents:  'none',
      zIndex:         '99999',
      transform:      'translate(-50%, -50%)',
      transition:     'transform 0.15s ease, opacity 0.2s',
    });
  
    const ring = document.createElement('div');
    Object.assign(ring.style, {
      position:       'fixed',
      width:          '32px',
      height:         '32px',
      border:         '1px solid rgba(193,127,75,0.45)',
      borderRadius:   '50%',
      pointerEvents:  'none',
      zIndex:         '99998',
      transform:      'translate(-50%, -50%)',
      transition:     'transform 0.4s ease',
    });
  
    document.body.append(cursor, ring);
  
    let mx = 0, my = 0, rx = 0, ry = 0;
  
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });
  
    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();
  
    document.querySelectorAll('a, button, .bien-card, .filter-btn').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
        cursor.style.opacity   = '0.6';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.opacity   = '1';
      });
    });
  }
  
  /*  SMOOTH ACTIVE LINK  */
  function initActiveLinks() {
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav__link');
  
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.4 });
  
    sections.forEach(s => obs.observe(s));
  }
  
  /*  KEYBOARD ACCESSIBILITY  */
  function initKeyboard() {
    // Cards accessibles au clavier
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.bien-card');
        if (card) {
          e.preventDefault();
          const id = parseInt(card.dataset.id, 10);
          const bien = ALL_BIENS.find(b => b.id === id);
          if (bien) openModal(bien);
        }
      }
      if (e.key === 'Escape') {
        const modal = document.getElementById('bienModal');
        if (modal?.classList.contains('open')) closeModal();
      }
    });
  }
    
  /*  INIT  */
  document.addEventListener('DOMContentLoaded', () => {
  
    // Reveal observer init en premier
    initReveal();
  
    // Chargement des biens
    loadBiens();
  
    // Hero reveal immédiat
    setTimeout(() => {
      document.querySelectorAll('#hero .reveal').forEach(el => el.classList.add('visible'));
    }, 150);
  
    // Nav
    initNavScroll();
    initMobileMenu();
  
    // Filtres
    const filterSearch = document.getElementById('filterSearch');
    const filterReset = document.getElementById('filterReset');
    const filterMore = document.getElementById('filterMore');
    const advancedFilters = document.getElementById('advancedFilters');
    const advancedFiltersPieces = document.getElementById('advancedFiltersPieces');
    const advancedFiltersBedrooms = document.getElementById('advancedFiltersBedrooms');
    const biensEmptyReset = document.getElementById('biensEmptyReset');
  
    if (filterSearch) filterSearch.addEventListener('click', applyFilters);
    if (filterReset) filterReset.addEventListener('click', resetFilters);
  
    if (filterMore) {
      filterMore.addEventListener('click', () => {
        const groups = [advancedFilters, advancedFiltersPieces, advancedFiltersBedrooms].filter(Boolean);
        if (groups.length === 0) return;
  
        // true si au moins un groupe est encore caché → on doit tout afficher
        const shouldShow = groups.some(group => group.hasAttribute('hidden'));
  
        groups.forEach(group => {
          if (shouldShow) group.removeAttribute('hidden');
          else            group.setAttribute('hidden', '');
        });
  
        filterMore.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
        filterMore.textContent = shouldShow ? 'Filtre −' : 'Filtre +';
      });
    }
  
    // Fermer les filtres avancés + vider leurs valeurs
    function closeAdvancedFilters() {
      const groups = [advancedFilters, advancedFiltersPieces, advancedFiltersBedrooms].filter(Boolean);
      groups.forEach(group => group.setAttribute('hidden', ''));
      if (filterMore) {
        filterMore.setAttribute('aria-expanded', 'false');
        filterMore.textContent = 'Filtre +';
      }
      ['filterSurfaceMin', 'filterPiecesMin', 'filterChambresMin'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    }
  
    if (biensEmptyReset) biensEmptyReset.addEventListener('click', resetFilters);
  
    // Filtre au changement 
    ['filterType', 'filterLoc', 'filterBudget'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', applyFilters);
    });
  
    ['filterSurfaceMin', 'filterPiecesMin', 'filterChambresMin'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', applyFilters);
    });
  
    // Modal
    const modalClose   = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');
  
    if (modalClose)    modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  
    // Formulaire
    initContactForm();
  
    // Keyboard accessibility
    initKeyboard();
  
    // Cursor
    initCursor();
  
    // Active links
    initActiveLinks();
  
    // Observe éléments reveal après DOMContentLoaded
    document.querySelectorAll('.reveal').forEach(el => {
      if (!el.closest('#hero')) {
        revealObserver.observe(el);
      }
    });
  });