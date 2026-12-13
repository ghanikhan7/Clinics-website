(function () {
  const CONFIG = window.CLINIC_CONFIG;
  const UI = window.CLINIC_UI;
  const DOMAINS = window.CLINIC_DOMAINS;
  const TEAM = window.CLINIC_TEAM;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const params = new URLSearchParams(location.search);
  const urlLang = params.get('lang');
  let lang = (urlLang === 'ar' || urlLang === 'en')
    ? urlLang
    : (localStorage.getItem('clinic_lang') === 'ar' ? 'ar' : 'en');

  const pageDomainKey = document.body.dataset.domain || location.hash.replace('#', '') || 'general';
  let current = DOMAINS.find(d => d.k === pageDomainKey) || DOMAINS[0];

  function domainHref(file) {
    return `${file}?lang=${lang}`;
  }

  function render() {
    const u = UI[lang];
    const cfg = CONFIG[lang];
    const tr = current[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${cfg.clinic} | ${tr.bar} — ${tr.kicker}`;

    const root = $('#app');
    root.innerHTML = `
      <nav class="top-nav">
        <div class="wrap nav-in">
          <a class="brand" href="#top">
            <span class="brand-mark"></span>
            <span>${cfg.clinic}</span>
          </a>
          <div class="nav-links">
            <a href="#top">${u.navHome}</a>
            <a href="#treatments">${u.navTreatments}</a>
            <a href="#about">${u.navAbout}</a>
            <a href="#specialists">${u.navDoctors}</a>
            <a href="#faq">${u.navFaq}</a>
            <a href="#book">${u.navContact}</a>
          </div>
          <div class="nav-act">
            <div class="lang-sw" role="group" aria-label="Language switcher">
              <button type="button" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
              <button type="button" data-lang="ar" aria-pressed="${lang === 'ar'}">العربية</button>
            </div>
            <a class="btn btn-primary nav-cta" href="#book">${u.bookBtn}</a>
          </div>
        </div>
      </nav>

      <main id="top">
        <section class="hero">
          <div class="wrap hero-grid">
            <div>
              <span class="eyebrow">${tr.kicker}</span>
              <h1>${tr.h1}</h1>
              <p class="lead">${tr.lead}</p>
              <div class="cta-row">
                <a class="btn btn-primary" href="#book">${u.bookBtn}</a>
                <a class="btn btn-ghost" href="#treatments">${u.viewSvc}</a>
              </div>
              <div class="hero-meta">
                <div class="hero-doc">
                  <b>${cfg.doctor}</b>
                  <span>${tr.role} · ${tr.qual}</span>
                </div>
              </div>
            </div>

            <div class="hero-visual">
              <div class="hero-card">
                <img src="images/${current.scene}" alt="${tr.bar}">
              </div>
              <div class="hero-float top">
                <span class="dot"></span>
                <div>
                  <b>${u.openChip}</b>
                  <small>${u.openSub}</small>
                </div>
              </div>
              <div class="hero-float bot">
                <div class="hero-mini">
                  <img src="images/hero-doctor.png" alt="${cfg.doctor}">
                </div>
                <div>
                  <b>${tr.bar}</b>
                  <small>${tr.role}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="stats">
          <div class="wrap stats-in">
            ${cfg.stats.map(s => `<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
          </div>
        </div>

        <section id="treatments">
          <div class="wrap">
            <div class="sec-head">
              <span class="eyebrow">${u.svcEyebrow}</span>
              <h2>${u.svcTitle(tr.bar, cfg.clinic)}</h2>
              <p>${u.svcSub}</p>
            </div>
            <div class="cards">
              ${tr.svc.map((s, i) => `
                <article class="card">
                  <div class="card-top">
                    <span class="card-num">0${i + 1}</span>
                    <span class="card-dur">${s.dur}</span>
                  </div>
                  <h3>${s.name}</h3>
                  <p>${s.desc}</p>
                  <div class="card-actions">
                    <button type="button" class="link-btn sub" data-detail="${i}">${u.detailsBtn}</button>
                    <button type="button" class="link-btn" data-book="${s.name}">${u.bookThis} ${lang === 'ar' ? '←' : '→'}</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="band-soft">
          <div class="wrap split">
            <div class="media-frame">
              <div class="media-main">
                <img src="images/${current.scene}" alt="${tr.bar}" loading="lazy">
              </div>
              ${current.scene2 ? `<div class="media-sub"><img src="images/${current.scene2}" alt="${tr.bar}" loading="lazy"></div>` : ''}
            </div>
            <div>
              <span class="eyebrow">${current.k === 'lab' ? u.popTests : u.commonConcerns}</span>
              <h2>${tr.focusH}</h2>
              <p>${tr.focusP}</p>
              <div class="chips">
                ${tr.concerns.map(c => `<span>${c}</span>`).join('')}
              </div>
              <a class="btn btn-primary" href="#book">${current.k === 'lab' ? u.bookTest : u.bookConsult}</a>
            </div>
          </div>
        </section>

        <section id="about">
          <div class="wrap split">
            <div>
              <span class="eyebrow">${u.aboutEyebrow}</span>
              <h2>${u.aboutTitle(cfg.doctor, tr.role)}</h2>
              <p>${u.aboutText(tr.qual)}</p>
              <ul class="ticks">
                ${u.ticks.map(t => `<li>${t}</li>`).join('')}
              </ul>
              <a class="btn btn-primary" href="#book">${u.aboutCta}</a>
            </div>
            <div class="media-frame">
              <div class="media-main">
                <img src="images/doctor-patient.jpg" alt="${cfg.doctor}" loading="lazy">
              </div>
            </div>
          </div>
        </section>

        <section style="padding-top:0">
          <div class="wrap">
            <div class="sec-head">
              <span class="eyebrow">${u.galEyebrow}</span>
              <h2>${u.galTitle}</h2>
            </div>
            <div class="gallery">
              <figure class="g"><img src="images/reception.jpg" alt="${u.gal1}" loading="lazy"><figcaption>${u.gal1}</figcaption></figure>
              <figure class="g"><img src="images/room.jpg" alt="${u.gal2}" loading="lazy"><figcaption>${u.gal2}</figcaption></figure>
              <figure class="g"><img src="images/waiting.jpg" alt="${u.gal3}" loading="lazy"><figcaption>${u.gal3}</figcaption></figure>
            </div>
          </div>
        </section>

        <section class="band-soft" id="specialists">
          <div class="wrap">
            <div class="sec-head">
              <span class="eyebrow">${u.teamEyebrow}</span>
              <h2>${u.teamTitle}</h2>
              <p>${u.teamSub}</p>
            </div>
            <div class="tgrid">
              ${TEAM.map((m, i) => `
                <a class="t-card" href="${domainHref(m.file)}">
                  <div class="crop" style="background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 100}%"></div>
                  <div class="in">
                    <b>${u.teamDoc}</b>
                    <span>${m[lang]}</span>
                    <span class="go-domain">${u.teamVisit}</span>
                  </div>
                </a>
              `).join('')}
            </div>
            <p class="note">${u.teamNote}</p>
          </div>
        </section>

        <section id="reviews">
          <div class="wrap">
            <div class="sec-head">
              <span class="eyebrow">${u.revEyebrow}</span>
              <h2>${u.revTitle}</h2>
            </div>
            <div class="tm">
              ${u.reviews.map(r => `
                <div class="tc">
                  <div class="stars">★★★★★</div>
                  <p>${r.p}</p>
                  <div class="who">
                    ${r.img ? `<img src="images/${r.img}" alt="${r.name}" loading="lazy">` : `<div class="av">${r.av}</div>`}
                    <div><b>${r.name}</b><small>${r.sub}</small></div>
                  </div>
                </div>
              `).join('')}
            </div>
            <p class="note">${u.revNote}</p>
          </div>
        </section>

        <section class="band-soft" id="faq">
          <div class="wrap">
            <div class="sec-head">
              <span class="eyebrow">${u.faqEyebrow}</span>
              <h2>${u.faqTitle}</h2>
            </div>
            <div class="faq-list">
              ${tr.faqs.map((f, idx) => `
                <details class="faq-item" ${idx === 0 ? 'open' : ''}>
                  <summary>${f.q}</summary>
                  <div class="faq-ans">${f.a}</div>
                </details>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="book" id="book">
          <div class="wrap">
            <div class="sec-head" style="margin-bottom:36px">
              <span class="eyebrow">${u.bookEyebrow}</span>
              <h2>${u.bookTitle}</h2>
            </div>
            <div class="book-grid">
              <form class="form" id="bookingForm">
                <div class="two">
                  <label>
                    <span>${u.lblName}</span>
                    <input name="name" required placeholder="${u.phName}">
                  </label>
                  <label>
                    <span>${u.lblPhone}</span>
                    <input name="phone" required inputmode="tel" placeholder="${u.phPhone}">
                  </label>
                </div>
                <div class="two">
                  <label>
                    <span>${u.lblDate}</span>
                    <input name="date" type="date" required>
                  </label>
                  <label>
                    <span>${u.lblTime}</span>
                    <select name="time">
                      ${u.times.map(t => `<option>${t}</option>`).join('')}
                    </select>
                  </label>
                </div>
                <label>
                  <span>${u.lblReason}</span>
                  <select name="concern" id="concernSelect">
                    ${tr.svc.map(s => `<option>${s.name}</option>`).join('')}
                    <option>${u.otherReason}</option>
                  </select>
                </label>
                <label>
                  <span>${u.lblNotes}</span>
                  <textarea name="notes" rows="2" placeholder="${u.phNotes}"></textarea>
                </label>
                <button class="btn btn-primary" type="submit">${u.submitBtn}</button>
              </form>

              <div class="location-col">
                <div class="map-card">
                  <img src="images/clinic-map.jpg" alt="${u.mapTitle}">
                  <div class="map-pin">
                    <div class="pin-pulse"><div class="pin-dot"></div></div>
                    <div class="pin-tag">${cfg.clinic} · ${tr.bar}</div>
                  </div>
                  <div class="map-overlay">
                    <div>
                      <b>${u.mapPinLabel}</b>
                      <small>${cfg.address}</small>
                    </div>
                    <a class="map-dir" href="${CONFIG.mapUrl}" target="_blank" rel="noopener">${u.mapDirections}</a>
                  </div>
                </div>

                <div class="info-grid">
                  <div class="info-box">
                    <h3>${u.infoHours}</h3>
                    <p>${cfg.hours}</p>
                  </div>
                  <div class="info-box">
                    <h3>${u.infoCall}</h3>
                    <p><span class="ltr">${CONFIG.phone}</span></p>
                  </div>
                  <div class="info-box">
                    <h3>${u.infoVisit}</h3>
                    <p>${cfg.address}</p>
                  </div>
                  <div class="info-box">
                    <h3>${u.infoLang}</h3>
                    <p>${u.infoLangVal}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap">
          <div class="foot-grid">
            <div>
              <a class="brand" href="#top"><span class="brand-mark"></span><span>${cfg.clinic}</span></a>
              <p style="margin-top:14px">${tr.lead}</p>
            </div>
            <div>
              <h4>${u.footDomainsTitle}</h4>
              <div class="foot-domains">
                ${DOMAINS.map(d => `<a href="${domainHref(d.file)}">${d[lang].bar}</a>`).join('')}
              </div>
            </div>
            <div>
              <h4>${u.footContactTitle}</h4>
              <p>${cfg.address}</p>
              <p style="margin-top:8px">${cfg.hours}</p>
              <p style="margin-top:8px"><span class="ltr">${CONFIG.phone}</span></p>
            </div>
          </div>
          <div class="foot-bot">
            <span>© ${cfg.clinic}. ${u.footRights}</span>
            <span>${u.footDemo}</span>
          </div>
        </div>
      </footer>

      <div class="modal-backdrop" id="detailModal" aria-hidden="true">
        <div class="modal" role="dialog" aria-modal="true">
          <button type="button" class="modal-close" id="modalClose" aria-label="Close">×</button>
          <span class="eyebrow" id="modalDur"></span>
          <h3 id="modalTitle"></h3>
          <p id="modalDesc"></p>
          <p style="font-weight:600;color:var(--primary);margin-bottom:10px">${u.modalIncludes}</p>
          <ul class="modal-list" id="modalPts"></ul>
          <button type="button" class="btn btn-primary" id="modalBookBtn" style="width:100%">${u.modalBook}</button>
        </div>
      </div>

      <a class="wa" href="#book" aria-label="${u.infoCall}">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.3.1.9-.1 1.5z"/></svg>
      </a>
      <div class="toast" id="toast"></div>

      <nav class="bar" aria-label="${u.barLbl}">
        <span class="lbl">${u.barLbl}</span>
        ${DOMAINS.map(d => `<a href="${domainHref(d.file)}" ${d.k === current.k ? 'aria-current="page"' : ''}>${d[lang].bar}</a>`).join('')}
      </nav>
    `;

    bindEvents();
  }

  function bindEvents() {
    const u = UI[lang];
    const tr = current[lang];

    $$('.lang-sw button').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.lang;
        if (next === lang) return;
        lang = next;
        localStorage.setItem('clinic_lang', lang);
        const url = new URL(location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url.toString());
        render();
      });
    });

    const modal = $('#detailModal');
    let activeSvcName = '';

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    $$('[data-detail]').forEach(btn => {
      btn.addEventListener('click', () => {
        const svc = tr.svc[Number(btn.dataset.detail)];
        if (!svc) return;
        activeSvcName = svc.name;
        $('#modalDur').textContent = svc.dur;
        $('#modalTitle').textContent = svc.name;
        $('#modalDesc').textContent = svc.desc;
        $('#modalPts').innerHTML = svc.pts.map(p => `<li>${p}</li>`).join('');
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    $('#modalClose').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    $('#modalBookBtn').addEventListener('click', () => {
      closeModal();
      const sel = $('#concernSelect');
      if (sel && activeSvcName) sel.value = activeSvcName;
      $('#book').scrollIntoView({ behavior: 'smooth' });
    });

    $$('[data-book]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sel = $('#concernSelect');
        if (sel) sel.value = btn.dataset.book;
        $('#book').scrollIntoView({ behavior: 'smooth' });
      });
    });

    const activeBar = $('.bar a[aria-current="page"]');
    if (activeBar) activeBar.scrollIntoView({ inline: 'center', block: 'nearest' });

    $('#bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      if (/^\d{8,15}$/.test(CONFIG.whatsapp)) {
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${u.waText(data, tr.bar)}`, '_blank');
      }
      const toast = $('#toast');
      toast.textContent = u.toast;
      toast.classList.add('on');
      setTimeout(() => toast.classList.remove('on'), 3600);
      e.target.reset();
    });
  }

  render();
})();
