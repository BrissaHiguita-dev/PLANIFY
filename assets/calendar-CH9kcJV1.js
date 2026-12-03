import{a as A,g as Y,b as H,c as B,u as z,e as O,d as U}from"./storage-D1d8UK3z.js";const G=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],J=["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];function R({container:e}){let s=new Date,u=N(new Date),r=null;e.innerHTML=`
    <div class="page-heading">
      <div>
        <h1>Calendario 📅</h1>
        <p>Visualiza tus tareas, vencimientos y eventos importantes.</p>
      </div>
    </div>

    <!-- Botón y formulario encima del calendario -->
    <div class="calendar-create">
      <button class="primary-button" id="new-event" type="button">
        <i class="fa-solid fa-plus"></i> Nuevo evento
      </button>
    </div>

    <div class="event-form-panel" id="event-editor" hidden>
      <div class="panel-header">
        <h3>Agregar nuevo evento</h3>
      </div>

      <form id="event-form">
        <div class="form-group">
          <label for="event-title">Nombre del evento *</label>
          <input class="form-control" id="event-title" type="text"
            placeholder="Ej. Reunión de trabajo" required maxlength="100">
        </div>

        <div class="form-group">
          <label for="event-time">Hora del evento</label>
          <input class="form-control" id="event-time" type="time">
        </div>

        <div class="form-actions">
          <button class="primary-button" type="submit">
            <i class="fa-solid fa-plus"></i> Agregar evento
          </button>
          <button class="secondary-button" id="cancel-event" type="button">
            Cancelar
          </button>
        </div>
      </form>
    </div>

    <!-- Calendario mensual -->
    <div class="calendar-panel">
      <div class="calendar-toolbar">
        <button class="icon-button" id="previous" type="button"
          aria-label="Mes anterior">
          <i class="fa-solid fa-chevron-left"></i>
        </button>

        <h2 id="month-title"></h2>

        <button class="icon-button" id="next" type="button"
          aria-label="Mes siguiente">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      <div class="calendar-grid" id="calendar-grid"></div>

      <div class="calendar-legend">
        <span><i class="legend-dot event-dot"></i> Eventos</span>
        <span><i class="legend-dot task-dot"></i> Tareas</span>
      </div>
    </div>

    <!-- Agenda de la fecha seleccionada -->
    <div class="calendar-events panel">
      <div class="page-heading">
        <div>
          <h2 id="selected-title">Agenda</h2>
          <p>Selecciona una tarea o evento para ver y editar sus detalles.</p>
        </div>
      </div>

      <div class="task-list" id="event-list"></div>
    </div>

    <!-- Ventana de detalles -->
    <div class="calendar-modal-overlay" id="calendar-modal">
      <div class="calendar-modal" role="dialog" aria-modal="true"
        aria-labelledby="modal-title">

        <div class="calendar-modal-header">
          <h2 id="modal-title">Detalles</h2>
          <button type="button" class="icon-button" id="close-modal"
            aria-label="Cerrar">×</button>
        </div>

        <form id="detail-form">
          <div class="form-group">
            <label for="detail-title">Nombre *</label>
            <input class="form-control" id="detail-title" required maxlength="100">
          </div>

          <div class="form-group" id="description-group">
            <label for="detail-description">Descripción</label>
            <textarea class="form-control" id="detail-description"
              rows="3" maxlength="500"></textarea>
          </div>

          <div class="form-group">
            <label for="detail-date">Fecha *</label>
            <input class="form-control" id="detail-date" type="date" required>
          </div>

          <div class="form-group" id="time-group">
            <label for="detail-time">Hora</label>
            <input class="form-control" id="detail-time" type="time">
          </div>

          <div class="form-group" id="status-group">
            <label class="calendar-check-label">
              <input id="detail-completed" type="checkbox">
              Marcar tarea como completada
            </label>
          </div>

          <div class="calendar-modal-actions">
            <button type="button" class="delete-button" id="delete-item">
              Eliminar
            </button>
            <button type="button" class="secondary-button" id="cancel-modal">
              Cancelar
            </button>
            <button type="submit" class="primary-button">
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  `;const g=e.querySelector("#calendar-grid"),j=e.querySelector("#month-title"),D=e.querySelector("#event-list"),w=e.querySelector("#calendar-modal"),I=e.querySelector("#detail-form"),$=e.querySelector("#event-form"),x=e.querySelector("#event-editor");e.querySelector("#new-event").addEventListener("click",()=>{x.hidden=!1,x.scrollIntoView({behavior:"smooth",block:"start"}),e.querySelector("#event-title").focus()});function T(){$.reset(),x.hidden=!0}e.querySelector("#cancel-event").addEventListener("click",T),g.addEventListener("click",l=>{const t=l.target.closest(".calendar-day[data-date]");if(!t||!g.contains(t))return;u=t.dataset.date;const d=new Date(`${u}T12:00:00`);s=new Date(d.getFullYear(),d.getMonth(),1),b()});function h(){w.classList.remove("visible"),r=null}function F(l,t){r={type:l,id:t.id};const d=l==="task";e.querySelector("#modal-title").textContent=d?"Detalles de la tarea":"Detalles del evento",e.querySelector("#detail-title").value=t.title||"",e.querySelector("#detail-date").value=t.date||"",e.querySelector("#detail-description").value=t.description||"",e.querySelector("#detail-time").value=t.time||"",e.querySelector("#detail-completed").checked=!!t.completed,e.querySelector("#description-group").hidden=!d,e.querySelector("#status-group").hidden=!d,e.querySelector("#time-group").hidden=d,w.classList.add("visible"),e.querySelector("#detail-title").focus()}function b(){const l=s.getFullYear(),t=s.getMonth();j.textContent=`${G[t]} ${l}`,g.replaceChildren(),J.forEach(o=>{const a=document.createElement("div");a.className="calendar-weekday",a.textContent=o,g.append(a)});const d=new Date(l,t,1).getDay(),n=new Date(l,t+1,0).getDate(),m=new Date(l,t,0).getDate(),v=A(),y=Y();for(let o=0;o<42;o++){let a,L,C=!0;o<d?(a=m-d+o+1,L=new Date(l,t-1,a),C=!1):o>=d+n?(a=o-d-n+1,L=new Date(l,t+1,a),C=!1):(a=o-d+1,L=new Date(l,t,a));const E=N(L),S=v.filter(i=>i.date===E),q=y.filter(i=>i.date===E),p=document.createElement("button");p.type="button",p.className="calendar-day",p.dataset.date=E,C||p.classList.add("muted"),E===N(new Date)&&p.classList.add("today"),E===u&&p.classList.add("selected");const M=document.createElement("span");if(M.className="day-number",M.textContent=a,p.append(M),S.length||q.length){const i=document.createElement("div");i.className="day-dots";for(let f=0;f<Math.min(S.length,3);f++){const c=document.createElement("span");c.className="day-dot event-dot",i.append(c)}for(let f=0;f<Math.min(q.length,3);f++){const c=document.createElement("span");c.className="day-dot task-dot",i.append(c)}p.append(i)}if(S.length||q.length){const i=document.createElement("div");i.className="calendar-day-preview";const f=document.createElement("strong");f.textContent=`Agenda del ${a}`,i.append(f),q.forEach(c=>{const k=document.createElement("p");k.textContent=`🟣 ${c.title}${c.completed?" ✓":""}`,i.append(k)}),S.forEach(c=>{const k=document.createElement("p");k.textContent=`🟠 ${c.title}${c.time?` · ${c.time}`:""}`,i.append(k)}),p.append(i),p.setAttribute("aria-label",`${a}: ${q.length} tareas y ${S.length} eventos`)}g.append(p)}V()}function V(){const l=new Date(`${u}T12:00:00`).toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"});e.querySelector("#selected-title").textContent=`Agenda del ${l}`,D.replaceChildren();const t=Y().filter(n=>n.date===u),d=A().filter(n=>n.date===u);if(!t.length&&!d.length){D.innerHTML='<div class="empty-state">No hay tareas ni eventos para esta fecha.</div>';return}t.forEach(n=>{const m=document.createElement("button");m.type="button",m.className="task-item calendar-clickable-item calendar-task-item";const v=document.createElement("span");v.className="calendar-item-information";const y=document.createElement("strong");y.textContent=`🟣 ${n.title}`;const o=document.createElement("span");o.className="calendar-task-description",o.textContent=n.description||"Sin descripción";const a=document.createElement("span");a.className=n.completed?"calendar-status completed":"calendar-status pending",a.textContent=n.completed?"Completada":"Pendiente",v.append(y,o,a),m.append(v),m.addEventListener("click",()=>F("task",n)),D.append(m)}),d.forEach(n=>{const m=document.createElement("div");m.className="task-item calendar-event-item";const v=document.createElement("button");v.type="button",v.className="calendar-clickable-item calendar-event-open";const y=document.createElement("strong");y.textContent=`🟠 ${n.title}`;const o=document.createElement("span");o.className="task-meta",o.textContent=n.time||"Sin hora",v.append(y,o),v.addEventListener("click",()=>F("event",n));const a=document.createElement("button");a.type="button",a.className="delete-button",a.innerHTML='<i class="fa-solid fa-trash"></i>',a.setAttribute("aria-label","Eliminar evento"),a.addEventListener("click",()=>{confirm("¿Deseas eliminar este evento?")&&(H(n.id),b())}),m.append(v,a),D.append(m)})}I.addEventListener("submit",l=>{if(l.preventDefault(),!r)return;const t={title:e.querySelector("#detail-title").value.trim(),date:e.querySelector("#detail-date").value};!t.title||!t.date||(r.type==="task"?(t.description=e.querySelector("#detail-description").value.trim(),t.completed=e.querySelector("#detail-completed").checked,z(r.id,t)):(t.time=e.querySelector("#detail-time").value,O(r.id,t)),u=t.date,s=new Date(`${u}T12:00:00`),s=new Date(s.getFullYear(),s.getMonth(),1),h(),b())}),e.querySelector("#delete-item").addEventListener("click",()=>{!r||!confirm("¿Deseas eliminar este elemento?")||(r.type==="task"?U(r.id):H(r.id),h(),b())}),e.querySelector("#close-modal").addEventListener("click",h),e.querySelector("#cancel-modal").addEventListener("click",h),w.addEventListener("click",l=>{l.target===w&&h()}),e.querySelector("#previous").addEventListener("click",()=>{s=new Date(s.getFullYear(),s.getMonth()-1,1),b()}),e.querySelector("#next").addEventListener("click",()=>{s=new Date(s.getFullYear(),s.getMonth()+1,1),b()}),$.addEventListener("submit",l=>{l.preventDefault();const t=e.querySelector("#event-title"),d=e.querySelector("#event-time"),n=t.value.trim();n&&(B({id:crypto.randomUUID(),title:n,date:u,time:d.value}),T(),b())}),b()}function N(e){const s=e.getFullYear(),u=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${s}-${u}-${r}`}export{R as renderCalendar};
