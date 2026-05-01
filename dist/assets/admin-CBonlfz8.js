import{c as v,i as b}from"./styles-CKPYpMOc.js";const d="juventud-bialik-data",h=document.querySelector("#admin"),g={title:"",date:"",tag:"Nuevo",summary:"",link:"https://www.instagram.com/juventudbialik/"},f={title:"",caption:"",image:""};async function $(){const e=localStorage.getItem(d);return e?JSON.parse(e):(await fetch("/site-data.json",{cache:"no-store"})).json()}function r(e){localStorage.setItem(d,JSON.stringify(e,null,2))}const u=(e="")=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");function c(e){h.innerHTML=`
    <main class="admin-shell">
      <aside class="admin-sidebar">
        <a class="brand-mark" href="/">
          <span class="brand-symbol">JB</span>
          <span>
            <strong>Panel Bialik</strong>
            <small>Home editable</small>
          </span>
        </a>
        <nav>
          <a href="#novedades"><i data-lucide="newspaper"></i>Novedades</a>
          <a href="#carrusel"><i data-lucide="images"></i>Carrusel</a>
          <a href="#contenido"><i data-lucide="file-pen-line"></i>Contenido</a>
        </nav>
        <div class="admin-actions">
          <button type="button" data-save><i data-lucide="save"></i>Guardar local</button>
          <button type="button" data-export><i data-lucide="download"></i>Exportar JSON</button>
          <label class="import-button">
            <i data-lucide="upload"></i>
            Importar JSON
            <input type="file" accept="application/json" data-import />
          </label>
          <button type="button" class="ghost" data-reset><i data-lucide="rotate-ccw"></i>Restaurar publicado</button>
        </div>
      </aside>

      <section class="admin-content">
        <div class="admin-hero">
          <p class="kicker">Administración</p>
          <h1>Editá novedades y fotos de la home</h1>
          <p>Los cambios se guardan en este navegador. Para publicarlos en Vercel para todos, exportá el JSON y reemplazá <code>public/site-data.json</code>.</p>
          <a class="button button-dark" href="/" target="_blank"><i data-lucide="external-link"></i>Ver sitio</a>
        </div>

        <form class="editor-form" data-editor>
          <section class="editor-section" id="contenido">
            <div class="editor-heading">
              <h2>Portada</h2>
              <p>Texto principal del primer bloque.</p>
            </div>
            <div class="field-grid">
              ${n("hero.kicker","Kicker",e.hero.kicker)}
              ${n("hero.title","Título",e.hero.title)}
              ${n("hero.subtitle","Subtítulo",e.hero.subtitle)}
              ${p("hero.description","Descripción",e.hero.description)}
            </div>
          </section>

          <section class="editor-section" id="novedades">
            <div class="editor-heading">
              <div>
                <h2>Novedades</h2>
                <p>Tarjetas que aparecen en la home.</p>
              </div>
              <button type="button" data-add-news><i data-lucide="plus"></i>Agregar novedad</button>
            </div>
            <div class="editor-list" data-news-list>
              ${e.news.map((t,a)=>w(t,a)).join("")}
            </div>
          </section>

          <section class="editor-section" id="carrusel">
            <div class="editor-heading">
              <div>
                <h2>Carrusel de fotos</h2>
                <p>Usá URLs de imagen o pegá enlaces de archivos subidos a un CDN.</p>
              </div>
              <button type="button" data-add-slide><i data-lucide="plus"></i>Agregar foto</button>
            </div>
            <div class="editor-list" data-slide-list>
              ${e.carousel.map((t,a)=>y(t,a)).join("")}
            </div>
          </section>
        </form>
      </section>
    </main>
  `,v({icons:b}),k(e)}function n(e,t,a){return`
    <label>
      ${t}
      <input name="${e}" value="${u(a)}" />
    </label>
  `}function p(e,t,a){return`
    <label class="wide">
      ${t}
      <textarea name="${e}" rows="4">${u(a)}</textarea>
    </label>
  `}function w(e,t){return`
    <article class="editor-card" data-news-card="${t}">
      <div class="editor-card-top">
        <strong>Novedad ${t+1}</strong>
        <button type="button" class="icon-button danger" data-remove-news="${t}" aria-label="Eliminar novedad">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
      <div class="field-grid">
        ${n(`news.${t}.title`,"Título",e.title)}
        ${n(`news.${t}.date`,"Fecha",e.date)}
        ${n(`news.${t}.tag`,"Etiqueta",e.tag)}
        ${n(`news.${t}.link`,"Link",e.link)}
        ${p(`news.${t}.summary`,"Resumen",e.summary)}
      </div>
    </article>
  `}function y(e,t){return`
    <article class="editor-card" data-slide-card="${t}">
      <div class="editor-card-top">
        <strong>Foto ${t+1}</strong>
        <button type="button" class="icon-button danger" data-remove-slide="${t}" aria-label="Eliminar foto">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
      <div class="slide-preview">
        <img src="${u(e.image)}" alt="" />
      </div>
      <div class="field-grid">
        ${n(`carousel.${t}.title`,"Título",e.title)}
        ${n(`carousel.${t}.caption`,"Bajada",e.caption)}
        ${n(`carousel.${t}.image`,"URL de imagen",e.image)}
      </div>
    </article>
  `}function k(e){const t=document.querySelector("[data-editor]"),a=()=>{const o=new FormData(t),i=structuredClone(e);for(const[s,l]of o.entries())S(i,s,l);return i};document.querySelector("[data-save]").addEventListener("click",()=>{e=a(),r(e),E("Cambios guardados en este navegador.")}),document.querySelector("[data-export]").addEventListener("click",()=>{e=a(),r(e);const o=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(o),s=document.createElement("a");s.href=i,s.download="site-data.json",s.click(),URL.revokeObjectURL(i)}),document.querySelector("[data-add-news]").addEventListener("click",()=>{e=a(),e.news.push({...g}),r(e),c(e)}),document.querySelector("[data-add-slide]").addEventListener("click",()=>{e=a(),e.carousel.push({...f}),r(e),c(e)}),document.querySelectorAll("[data-remove-news]").forEach(o=>{o.addEventListener("click",()=>{e=a(),e.news.splice(Number(o.dataset.removeNews),1),r(e),c(e)})}),document.querySelectorAll("[data-remove-slide]").forEach(o=>{o.addEventListener("click",()=>{e=a(),e.carousel.splice(Number(o.dataset.removeSlide),1),r(e),c(e)})}),document.querySelector("[data-reset]").addEventListener("click",async()=>{localStorage.removeItem(d);const o=await fetch("/site-data.json",{cache:"reload"});c(await o.json())}),document.querySelector("[data-import]").addEventListener("change",async o=>{const[i]=o.target.files;if(!i)return;const s=JSON.parse(await i.text());r(s),c(s)})}function S(e,t,a){const o=t.split("."),i=o.pop(),s=o.reduce((l,m)=>l[m],e);s[i]=a}function E(e){const t=document.createElement("div");t.className="toast",t.textContent=e,document.body.append(t),setTimeout(()=>t.remove(),2600)}$().then(c);
