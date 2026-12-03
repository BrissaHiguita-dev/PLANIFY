import{s as k,g as f,d as y,u as b}from"./storage-D1d8UK3z.js";function h(e,o,l){const t=document.createElement("article");t.className=`task-item task-card ${e.completed?"done":""}`;const p=e.date?new Date(`${e.date}T12:00:00`).toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"}):"Sin fecha",d=new Date;d.setHours(0,0,0,0);const m=e.date&&new Date(`${e.date}T00:00:00`)<d&&!e.completed;t.innerHTML=`
    <input type="checkbox" class="task-checkbox" aria-label="Marcar tarea como completada" ${e.completed?"checked":""}>
    <div class="task-information">
      <h3 class="task-title"></h3>
      <p class="task-description"></p>
      <div class="task-details">
        <span class="task-meta"><i class="fa-regular fa-calendar"></i> <span class="task-date"></span></span>
        <span class="task-status"></span>
      </div>
    </div>
    <button class="delete-button" type="button" aria-label="Eliminar tarea"><i class="fa-solid fa-trash"></i></button>
  `,t.querySelector(".task-title").textContent=e.title,t.querySelector(".task-description").textContent=e.description||"Sin descripción",t.querySelector(".task-date").textContent=p;const a=t.querySelector(".task-status");return e.completed?(a.textContent="Completada",a.className="task-status status-completed"):m?(a.textContent="Vencida",a.className="task-status status-overdue"):(a.textContent="Pendiente",a.className="task-status status-pending"),t.querySelector(".task-checkbox").addEventListener("change",()=>o(e.id)),t.querySelector(".delete-button").addEventListener("click",()=>l(e.id)),t}function S({container:e}){e.innerHTML=`
    <div class="page-heading">
      <div>
        <h1>Mis tareas 📝</h1>
        <p>Organiza tus actividades y cumple tus objetivos.</p>
      </div>
    </div>

    <!-- Botón para mostrar el formulario -->
    <div class="tasks-create">
      <button class="primary-button" type="button" id="new-task">
        <i class="fa-solid fa-plus"></i> Nueva tarea
      </button>
    </div>

    <!-- Formulario oculto inicialmente -->
    <div class="panel task-form-panel" id="task-editor" hidden>
      <div class="panel-header">
        <div>
          <h3 id="form-title">Agregar nueva tarea</h3>
          <p>Completa los datos de tu actividad.</p>
        </div>
      </div>

      <form id="task-form">
        <div class="form-group">
          <label for="task-title">Nombre de la tarea *</label>
          <input class="form-control" id="task-title" type="text" placeholder="Ej. Entregar proyecto" required maxlength="100">
        </div>

        <div class="form-group">
          <label for="task-description">Descripción de la tarea</label>
          <textarea class="form-control" id="task-description" placeholder="Describe los detalles de tu actividad..." rows="3" maxlength="500"></textarea>
        </div>

        <div class="form-group">
          <label for="task-date">Fecha de vencimiento *</label>
          <input class="form-control" id="task-date" type="date" required>
        </div>

        <div class="form-actions">
          <button class="primary-button" type="submit">
            <i class="fa-solid fa-floppy-disk"></i> Guardar tarea
          </button>
          <button class="secondary-button" type="button" id="cancel-task">
            Cancelar
          </button>
        </div>
      </form>
    </div>

    <div class="section-heading">
      <h2>Mis actividades</h2>
      <p>Consulta y administra tus tareas.</p>
    </div>

    <div class="task-list" id="task-list"></div>
  `;const o=e.querySelector("#task-list"),l=e.querySelector("#task-form"),t=e.querySelector("#task-editor"),p=e.querySelector("#new-task"),d=e.querySelector("#cancel-task");function m(){l.reset(),e.querySelector("#form-title").textContent="Agregar nueva tarea",t.hidden=!1,t.scrollIntoView({behavior:"smooth",block:"start"}),e.querySelector("#task-title").focus()}function a(){l.reset(),t.hidden=!0}function n(){const c=f().sort((s,r)=>s.completed!==r.completed?Number(s.completed)-Number(r.completed):(s.date||"").localeCompare(r.date||""));if(o.replaceChildren(),c.length===0){o.innerHTML=`
        <div class="empty-state">
          <i class="fa-regular fa-clipboard" style="font-size:35px"></i>
          <p>Aún no tienes tareas registradas.</p>
          <p>¡Agrega tu primera actividad!</p>
        </div>
      `;return}c.forEach(s=>{const r=h(s,i=>{const u=f().find(v=>v.id===i);u&&(b(i,{completed:!u.completed}),n())},i=>{confirm("¿Deseas eliminar esta tarea?")&&(y(i),n())});o.appendChild(r)})}p.addEventListener("click",m),d.addEventListener("click",a),l.addEventListener("submit",c=>{c.preventDefault();const s=e.querySelector("#task-title").value.trim(),r=e.querySelector("#task-description").value.trim(),i=e.querySelector("#task-date").value;if(!s||!i){alert("Completa el nombre y la fecha de vencimiento.");return}const u={id:crypto.randomUUID(),title:s,description:r,date:i,completed:!1,createdAt:new Date().toISOString()};k(u),a(),n()}),n()}export{S as renderTasks};
