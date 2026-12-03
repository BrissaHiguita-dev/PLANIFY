import{g as p,a as g}from"./storage-D1d8UK3z.js";function h({container:s,navigateTo:c}){const e=p(),r=g(),i=e.filter(a=>!a.completed).length,o=e.filter(a=>a.completed).length,t=new Date,l=t.toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),n=t.getHours(),d=n<12?"¡Buenos días!":n<18?"¡Buenas tardes!":"¡Buenas noches!";s.innerHTML=`
    <section class="welcome-card">
      <div><span class="welcome-date">${l}</span><h1>${d}</h1>
      <h2>Bienvenida a PLANIFY 💜</h2>
      <p>Tu espacio personal para organizar tus días, cumplir tus metas y llevar el control de tu vida.</p></div>
      <div class="welcome-decoration"><span>✨</span><span>📅</span><span>💜</span></div>
    </section>
    <div class="section-heading"><h2>Resumen de tu organización</h2><p>Un vistazo rápido a tu progreso.</p></div>
    <div class="stats-grid">
      <article class="stat-card"><small><i class="fa-regular fa-hourglass-half"></i> Tareas pendientes</small><strong>${i}</strong></article>
      <article class="stat-card"><small><i class="fa-regular fa-circle-check"></i> Tareas completadas</small><strong>${o}</strong></article>
      <article class="stat-card"><small><i class="fa-regular fa-calendar"></i> Eventos guardados</small><strong>${r.length}</strong></article>
    </div>
    <div class="section-heading"><h2>Accesos rápidos</h2><p>Selecciona una sección para comenzar.</p></div>
    <div class="quick-access-grid">
      <button class="quick-card" data-go="tasks"><span>📝</span><h3>Mis tareas</h3><p>Organiza tus pendientes.</p></button>
      <button class="quick-card" data-go="calendar"><span>📅</span><h3>Calendario</h3><p>Planifica tus fechas.</p></button>
      <button class="quick-card" data-go="habits"><span>🌱</span><h3>Mis hábitos</h3><p>Construye nuevas rutinas.</p></button>
    </div>`,s.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>c(a.dataset.go)))}export{h as renderDashboard};
