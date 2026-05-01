import{c as u,i as p}from"./styles-CKPYpMOc.js";const d="juventud-bialik-data",l={brand:{name:"Juventud Bialik",place:"Devoto, Buenos Aires",instagram:"https://www.instagram.com/juventudbialik/",email:"info@bialik-devoto.edu.ar"},hero:{kicker:"Bialik · Devoto · Desde 2018",title:"Somos Juventud Bialik",subtitle:"Identidad, comunidad y pertenencia",description:"Un espacio donde se forjan amistades, se vive la identidad judía y cada joven encuentra su lugar.",primaryCta:"Ver actividades",secondaryCta:"Sumate"},stats:[],groups:[],news:[],carousel:[],activities:[]},m=document.querySelector("#app"),t=(e="")=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"),v=e=>{const a=e.split(" ");return`${a.slice(0,-1).join(" ")} <span>${a.at(-1)||""}</span>`};async function b(){const e=localStorage.getItem(d);if(e)try{return{...l,...JSON.parse(e)}}catch{localStorage.removeItem(d)}try{const a=await fetch("/site-data.json",{cache:"no-store"});return{...l,...await a.json()}}catch{return l}}function h(e){m.innerHTML=`
    <header class="site-header" data-header>
      <a class="brand-mark" href="#inicio" aria-label="${t(e.brand.name)}">
        <span class="brand-symbol">JB</span>
        <span>
          <strong>${t(e.brand.name)}</strong>
          <small>${t(e.brand.place)}</small>
        </span>
      </a>
      <button class="nav-toggle" type="button" aria-label="Abrir menú" data-nav-toggle>
        <i data-lucide="menu"></i>
      </button>
      <nav class="site-nav" data-nav>
        <a href="#novedades">Novedades</a>
        <a href="#fotos">Fotos</a>
        <a href="#actividades">Actividades</a>
        <a href="#contacto">Contacto</a>
        <a class="nav-pill" href="${t(e.brand.instagram)}" target="_blank" rel="noreferrer">
          <i data-lucide="instagram"></i>
          Instagram
        </a>
      </nav>
    </header>

    <main>
      <section class="hero section-band" id="inicio">
        <div class="hero-media" aria-hidden="true">
          <img src="${t(e.carousel[0]?.image||"")}" alt="" />
        </div>
        <div class="hero-grid">
          <div class="hero-copy reveal">
            <p class="kicker">${t(e.hero.kicker)}</p>
            <h1>${v(t(e.hero.title))}</h1>
            <p class="hero-subtitle">${t(e.hero.subtitle)}</p>
            <p class="hero-description">${t(e.hero.description)}</p>
            <div class="hero-actions">
              <a class="button button-dark" href="#actividades">
                <i data-lucide="sparkles"></i>
                ${t(e.hero.primaryCta)}
              </a>
              <a class="button button-light" href="#contacto">
                <i data-lucide="send"></i>
                ${t(e.hero.secondaryCta)}
              </a>
            </div>
          </div>
          <aside class="hero-panel reveal" aria-label="Datos de la juventud">
            <div class="stats-grid">
              ${e.stats.map(a=>`
                <article class="stat-card">
                  <strong>${t(a.value)}</strong>
                  <span>${t(a.label)}</span>
                </article>
              `).join("")}
            </div>
            <div class="group-switcher" data-groups>
              <div class="mini-tabs" role="tablist">
                ${e.groups.map((a,s)=>`
                  <button type="button" class="${s===0?"active":""}" data-group-tab="${s}">
                    ${t(a.name)}
                  </button>
                `).join("")}
              </div>
              <div class="group-detail" data-group-detail></div>
            </div>
          </aside>
        </div>
      </section>

      <section class="section-band news-section" id="novedades">
        <div class="section-heading reveal">
          <p class="kicker">Qué está pasando</p>
          <h2>Novedades de la home</h2>
          <a class="admin-link" href="/admin.html">
            <i data-lucide="settings-2"></i>
            Editar panel
          </a>
        </div>
        <div class="news-grid">
          ${e.news.map((a,s)=>`
            <article class="news-card reveal" style="--delay:${s*90}ms">
              <div>
                <span class="news-date">${t(a.date)}</span>
                <span class="news-tag">${t(a.tag)}</span>
              </div>
              <h3>${t(a.title)}</h3>
              <p>${t(a.summary)}</p>
              <a href="${t(a.link)}" target="_blank" rel="noreferrer">
                Ver más
                <i data-lucide="arrow-up-right"></i>
              </a>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="section-band photo-section" id="fotos">
        <div class="section-heading reveal">
          <p class="kicker">Álbum vivo</p>
          <h2>Carrusel administrable</h2>
        </div>
        <div class="carousel reveal" data-carousel>
          <button class="carousel-arrow prev" type="button" aria-label="Foto anterior" data-carousel-prev>
            <i data-lucide="chevron-left"></i>
          </button>
          <div class="carousel-frame">
            ${e.carousel.map((a,s)=>`
              <figure class="slide ${s===0?"active":""}" data-slide="${s}">
                <img src="${t(a.image)}" alt="${t(a.title)}" />
                <figcaption>
                  <span>${String(s+1).padStart(2,"0")}</span>
                  <strong>${t(a.title)}</strong>
                  <p>${t(a.caption)}</p>
                </figcaption>
              </figure>
            `).join("")}
          </div>
          <button class="carousel-arrow next" type="button" aria-label="Foto siguiente" data-carousel-next>
            <i data-lucide="chevron-right"></i>
          </button>
          <div class="carousel-dots" data-carousel-dots>
            ${e.carousel.map((a,s)=>`
              <button class="${s===0?"active":""}" type="button" aria-label="Ir a foto ${s+1}" data-carousel-dot="${s}"></button>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section-band about-section" id="nosotros">
        <div class="about-grid">
          <div class="reveal">
            <p class="kicker">Quiénes somos</p>
            <h2>Una comunidad que se encuentra todos los sábados</h2>
            <p>Somos la juventud del Colegio Bialik de Devoto. Reunimos a chicas y chicos alrededor de la identidad judía, la amistad y el crecimiento personal.</p>
          </div>
          <div class="values-list">
            ${[["star","Identidad judía","Shabat, festividades, cultura e historia como eje de lo que hacemos."],["users-round","Amistad","Vínculos que se construyen en actividades, campamentos y proyectos."],["sprout","Crecimiento","Liderazgo, autonomía y aprendizaje en cada etapa."],["map","Israel","Conexión con la cultura israelí y la continuidad del pueblo judío."]].map(([a,s,i],o)=>`
              <article class="value-card reveal" style="--delay:${o*80}ms">
                <i data-lucide="${a}"></i>
                <div>
                  <h3>${s}</h3>
                  <p>${i}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section-band activities-section" id="actividades">
        <div class="section-heading reveal">
          <p class="kicker">Lo que hacemos</p>
          <h2>Actividades para todos los grupos</h2>
        </div>
        <div class="activities-grid">
          ${e.activities.map((a,s)=>`
            <article class="activity-card reveal" style="--delay:${s*65}ms">
              <div class="activity-icon"><i data-lucide="${t(a.icon)}"></i></div>
              <span>${t(a.tag)}</span>
              <h3>${t(a.title)}</h3>
              <p>${t(a.description)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="section-band contact-section" id="contacto">
        <div class="contact-grid">
          <div class="reveal">
            <p class="kicker">Querés sumarte</p>
            <h2>Escribinos y te contamos cómo participar</h2>
            <div class="contact-list">
              <a href="${t(e.brand.instagram)}" target="_blank" rel="noreferrer"><i data-lucide="instagram"></i>@juventudbialik</a>
              <a href="mailto:${t(e.brand.email)}"><i data-lucide="mail"></i>${t(e.brand.email)}</a>
              <span><i data-lucide="map-pin"></i>${t(e.brand.place)}</span>
            </div>
          </div>
          <form class="contact-form reveal" data-contact-form>
            <label>
              Nombre
              <input name="name" required placeholder="Tu nombre" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="tu@email.com" />
            </label>
            <label>
              Grupo de interés
              <select name="group">
                <option>Neder</option>
                <option>Jalutzim</option>
                <option>Centro</option>
                <option>Madrijim</option>
                <option>Información general</option>
              </select>
            </label>
            <label>
              Mensaje
              <textarea name="message" rows="4" placeholder="Contanos qué querés saber"></textarea>
            </label>
            <button class="button button-dark" type="submit">
              <i data-lucide="send"></i>
              Enviar mensaje
            </button>
            <p class="form-note" data-form-note></p>
          </form>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <strong>${t(e.brand.name)}</strong>
      <span>${t(e.brand.place)}</span>
      <a href="/admin.html">Panel admin</a>
    </footer>
  `,u({icons:p}),g(),$(e.groups),f(e.carousel.length),y(),k(e.brand.email)}function g(){const e=document.querySelector("[data-nav-toggle]"),a=document.querySelector("[data-nav]");e?.addEventListener("click",()=>a.classList.toggle("open"));const s=document.querySelector("[data-header]");window.addEventListener("scroll",()=>{s.classList.toggle("scrolled",window.scrollY>20)},{passive:!0})}function $(e){const a=document.querySelector("[data-group-detail]"),s=document.querySelectorAll("[data-group-tab]"),i=o=>{const n=e[o]||e[0];!n||!a||(a.innerHTML=`
      <span>${t(n.age)}</span>
      <h3>${t(n.name)}</h3>
      <p>${t(n.description)}</p>
      <small>${t(n.time)}</small>
    `,s.forEach(r=>r.classList.toggle("active",Number(r.dataset.groupTab)===o)))};s.forEach(o=>o.addEventListener("click",()=>i(Number(o.dataset.groupTab)))),i(0)}function f(e){if(!e)return;const a=document.querySelectorAll("[data-slide]"),s=document.querySelectorAll("[data-carousel-dot]");let i=0,o;const n=r=>{i=(r+e)%e,a.forEach(c=>c.classList.toggle("active",Number(c.dataset.slide)===i)),s.forEach(c=>c.classList.toggle("active",Number(c.dataset.carouselDot)===i)),clearInterval(o),o=setInterval(()=>n(i+1),6500)};document.querySelector("[data-carousel-prev]")?.addEventListener("click",()=>n(i-1)),document.querySelector("[data-carousel-next]")?.addEventListener("click",()=>n(i+1)),s.forEach(r=>r.addEventListener("click",()=>n(Number(r.dataset.carouselDot)))),o=setInterval(()=>n(i+1),6500)}function y(){const e=new IntersectionObserver(a=>{a.forEach(s=>{s.isIntersecting&&s.target.classList.add("visible")})},{threshold:.16});document.querySelectorAll(".reveal").forEach(a=>e.observe(a))}function k(e){const a=document.querySelector("[data-contact-form]"),s=document.querySelector("[data-form-note]");a?.addEventListener("submit",i=>{i.preventDefault();const o=Object.fromEntries(new FormData(a)),n=encodeURIComponent(`Consulta Juventud Bialik - ${o.group}`),r=encodeURIComponent(`Nombre: ${o.name}
Email: ${o.email}
Grupo: ${o.group}

${o.message}`);window.location.href=`mailto:${e}?subject=${n}&body=${r}`,s.textContent="Se abrió tu correo para enviar la consulta."})}b().then(h);
