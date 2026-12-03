import{f as E,h as O,i as M,j as F,k as R,l as P,m as G,n as U}from"./storage-D1d8UK3z.js";const H=[{value:1,label:"Lun",short:"L"},{value:2,label:"Mar",short:"M"},{value:3,label:"Mié",short:"X"},{value:4,label:"Jue",short:"J"},{value:5,label:"Vie",short:"V"},{value:6,label:"Sáb",short:"S"},{value:0,label:"Dom",short:"D"}],x=[{value:"salud",label:"Salud y bienestar",icon:"💚"},{value:"estudio",label:"Estudio y aprendizaje",icon:"📚"},{value:"ejercicio",label:"Ejercicio",icon:"🏃"},{value:"productividad",label:"Productividad",icon:"🎯"},{value:"desarrollo",label:"Desarrollo personal",icon:"🌱"},{value:"otros",label:"Otros",icon:"✨"}];function v(e=new Date){const s=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${s}-${a}-${o}`}function q(e=""){return String(e).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[s])}function y(e){const[s,a,o]=e.split("-").map(Number);return new Date(s,a-1,o)}function g(e,s){const a=new Date(e);return a.setDate(a.getDate()+s),a}function A(e){const s=new Date(e),a=s.getDay();return s.setDate(s.getDate()-(a===0?6:a-1)),s.setHours(0,0,0,0),s}function j(e){return Array.from({length:7},(s,a)=>{const o=g(y(e),a-6);return{date:v(o),label:H.find(n=>n.value===o.getDay()).short}})}function K(e){return x.find(s=>s.value===e)||x[5]}function $(e,s){const a=y(s).getDay();return e.frequencyType==="weekly"?!0:e.frequencyType==="selected"?(Array.isArray(e.days)?e.days:[]).map(Number).includes(a):!0}function z(e){if(e.frequencyType==="selected"){const s=Array.isArray(e.days)?e.days:[],a=H.filter(o=>s.map(Number).includes(o.value)).map(o=>o.label);return a.length?a.join(", "):"Sin días seleccionados"}return e.frequencyType==="weekly"?`${Number(e.weeklyTarget)||1} veces por semana`:"Todos los días"}function V(e,s){return s.filter(a=>a.habitId===e).map(a=>a.date).sort()}function C(e,s,a){const o=V(e.id,s),n=new Set(o),i=e.createdAt?e.createdAt.slice(0,10):o[0]||a;if(e.frequencyType==="weekly"){const r=Math.max(1,Number(e.weeklyTarget)||1),d=A(y(a));let u=0,m=0,c=0;for(let h=0;h<520;h++){const w=g(d,-7*h),T=g(w,6),D=v(w),k=h===0?a:v(T),L=o.filter(N=>N>=D&&N<=k).length;if(h===0){L>=r&&(u=1);continue}if(L>=r)c++;else break}u+=c;let b=0;const S=A(y(i));for(let h=new Date(S);h<=d;h=g(h,7)){const w=v(h),T=v(g(h,6));o.filter(k=>k>=w&&k<=T).length>=r?(b++,m=Math.max(m,b)):b=0}return{current:u,best:m}}let p=0,f=0,t=0,l=y(a);(!$(e,a)||!n.has(a))&&(l=g(l,-1));for(let r=0;r<3650;r++){const d=v(l);if(d<i)break;if($(e,d))if(n.has(d))p++;else break;l=g(l,-1)}for(let r=y(i);r<=y(a);r=g(r,1)){const d=v(r);$(e,d)&&(n.has(d)?(t++,f=Math.max(f,t)):t=0)}return{current:p,best:f}}function I(e,s,a,o){let n=0,i=0;return e.forEach(p=>{const f=p.createdAt?p.createdAt.slice(0,10):a,t=f>a?f:a;if(!(t>o))if(p.frequencyType==="weekly"){const l=Math.max(1,Number(p.weeklyTarget)||1),r=A(y(t)),d=A(y(o));for(let u=new Date(r);u<=d;u=g(u,7)){const m=v(u),c=v(g(u,6)),b=m<t?t:m,S=c>o?o:c,h=Math.floor((y(S)-y(m))/864e5)+1,T=m===v(A(y(o)))?Math.min(l,h):l;n+=T;const D=s.filter(k=>k.habitId===p.id&&k.date>=b&&k.date<=S).length;i+=Math.min(D,T)}}else for(let l=y(t);l<=y(o);l=g(l,1)){const r=v(l);$(p,r)&&(n++,s.some(d=>d.habitId===p.id&&d.date===r)&&i++)}}),{expected:n,completed:i,percentage:n?Math.round(i/n*100):0}}function W(e,s,a){return j(a).map(o=>{const n=s.filter(i=>i.date===o.date&&e.some(p=>p.id===i.habitId)).length;return{...o,completed:n}})}function Y(e,s,a){const o=s.length;return[{icon:"🌱",title:"Primer paso",description:"Completa tu primer hábito.",unlocked:o>=1},{icon:"🔥",title:"Una semana de constancia",description:"Consigue una racha de 7 días en un hábito diario o programado.",unlocked:e.some(n=>n.frequencyType!=="weekly"&&C(n,s,a).best>=7)},{icon:"🏆",title:"Un mes de constancia",description:"Consigue una racha de 30 días en un hábito diario o programado.",unlocked:e.some(n=>n.frequencyType!=="weekly"&&C(n,s,a).best>=30)},{icon:"📚",title:"Coleccionista de hábitos",description:"Registra 10 hábitos en PLANIFY.",unlocked:e.length>=10},{icon:"💯",title:"Cien pequeñas victorias",description:"Acumula 100 registros de hábitos completados.",unlocked:o>=100},{icon:"⭐",title:"Día perfecto",description:"Completa todos los hábitos programados para hoy.",unlocked:e.length>0&&e.filter(n=>$(n,a)).length>0&&e.filter(n=>$(n,a)&&M(n.id,a)).length===e.filter(n=>$(n,a)).length},{icon:"📅",title:"Constancia semanal",description:"Mantén una racha de 4 semanas en un hábito semanal.",unlocked:e.some(n=>n.frequencyType==="weekly"&&C(n,s,a).best>=4)}]}function B(e,s,a){const o=Y(e,s,a);return`
    <section class="habits-achievements">
      <div class="section-heading">
        <div>
          <h2>Mis logros 🏆</h2>
          <p>Reconocimientos por tu esfuerzo y constancia.</p>
        </div>
        <span class="achievement-counter">
          ${o.filter(i=>i.unlocked).length} de ${o.length} desbloqueados
        </span>
      </div>

      <div class="achievements-grid">
        ${o.map(i=>`
          <article class="achievement-card ${i.unlocked?"unlocked":"locked"}">
            <div class="achievement-icon">
              ${i.unlocked?i.icon:"🔒"}
            </div>
            <div>
              <h3>${q(i.title)}</h3>
              <p>${q(i.description)}</p>
              <span class="achievement-status">
                ${i.unlocked?"¡Desbloqueado!":"Por desbloquear"}
              </span>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `}function J(){return`
    <section class="habits-form-panel" id="habit-form-panel" hidden>
      <h2 id="habit-form-title">Crear nuevo hábito</h2>

      <form id="habit-form" class="habit-form">
        <input type="hidden" id="habit-id">

        <div class="form-group">
          <label for="habit-name">Nombre del hábito *</label>
          <input type="text" id="habit-name" class="form-control"
            placeholder="Ej. Leer 20 minutos" maxlength="80" required>
        </div>

        <div class="form-group">
          <label for="habit-description">Descripción</label>
          <textarea id="habit-description" class="form-control"
            rows="3" placeholder="Describe tu hábito..."
            maxlength="300"></textarea>
        </div>

        <div class="form-group">
          <label for="habit-category">Categoría *</label>
          <select id="habit-category" class="form-control" required>
            ${x.map(e=>`
              <option value="${e.value}">
                ${e.icon} ${e.label}
              </option>
            `).join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="habit-notes">Notas personales</label>
          <textarea id="habit-notes" class="form-control"
            rows="3"
            placeholder="Escribe tus avances, observaciones o recordatorios..."
            maxlength="1000"></textarea>
        </div>

        <div class="form-group">
          <label for="habit-frequency">Frecuencia</label>
          <select id="habit-frequency" class="form-control">
            <option value="daily">Todos los días</option>
            <option value="selected">Días específicos</option>
            <option value="weekly">Veces por semana</option>
          </select>
        </div>

        <div class="form-group" id="habit-days-group" hidden>
          <label>Selecciona los días</label>
          <div class="habit-weekdays">
            ${H.map(e=>`
              <label class="weekday-option">
                <input type="checkbox" name="habit-days" value="${e.value}">
                <span>${e.label}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="form-group" id="habit-weekly-group" hidden>
          <label for="habit-weekly-target">Objetivo semanal</label>
          <select id="habit-weekly-target" class="form-control">
            ${[1,2,3,4,5,6,7].map(e=>`
              <option value="${e}">
                ${e} ${e===1?"vez":"veces"} por semana
              </option>
            `).join("")}
          </select>
        </div>

        <div class="habit-form-actions">
          <button type="submit" class="primary-button" id="habit-save-button">
            Guardar hábito
          </button>
          <button type="button" class="secondary-button" data-action="cancel">
            Cancelar
          </button>
        </div>
      </form>
    </section>
  `}function X(e,s,a){const o=M(e.id,a),n=$(e,a),i=C(e,s,a),p=j(a),f=K(e.category);return`
    <article class="habit-card">
      <div class="habit-card-main">
        <button
          type="button"
          class="habit-check ${o?"checked":""}"
          data-action="toggle"
          data-id="${q(e.id)}"
          ${n?"":'disabled title="Este hábito no está programado para hoy"'}
          aria-label="${o?"Desmarcar hábito":"Completar hábito"}"
        >
          ${o?"✓":""}
        </button>

        <div class="habit-info">
          <h3 class="${o?"habit-completed":""}">
            ${q(e.name)}
          </h3>

          <span class="habit-category">
            ${f.icon} ${q(f.label)}
          </span>

          ${e.description?`
            <p>${q(e.description)}</p>
          `:""}

          <span class="habit-frequency">
            ${q(z(e))}
          </span>

          <div class="habit-streaks">
            <span>🔥 Racha actual: ${i.current}</span>
            <span>🏆 Récord: ${i.best}</span>
          </div>

          ${o?'<span class="habit-status">¡Hábito completado hoy!</span>':n?'<span class="habit-status">Pendiente para hoy</span>':'<span class="habit-frequency">No programado para hoy</span>'}

          ${e.notes?`
            <details class="habit-notes-display">
              <summary>📝 Ver notas personales</summary>
              <p>${q(e.notes)}</p>
            </details>
          `:""}
        </div>
      </div>

      <div class="habit-card-footer">
        <div class="habit-history">
          <span class="history-label">Últimos 7 días</span>
          <div class="habit-history-days">
            ${p.map(t=>`
                <span class="habit-history-day ${s.some(r=>r.habitId===e.id&&r.date===t.date)?"completed":""}"
                  title="${t.date}">
                  ${t.label}
                </span>
              `).join("")}
          </div>
        </div>

        <div class="habit-actions">
          <button type="button" class="text-button"
            data-action="edit" data-id="${q(e.id)}">
            Editar
          </button>
          <button type="button" class="text-button delete-button"
            data-action="delete" data-id="${q(e.id)}">
            Eliminar
          </button>
        </div>
      </div>
    </article>
  `}function _(e,s,a){const o=y(a),n=v(A(o)),i=`${a.slice(0,7)}-01`,p=I(e,s,n,a),f=I(e,s,i,a),t=W(e,s,a),l=Math.max(1,...t.map(r=>r.completed));return`
    <section class="habits-statistics">
      <div class="statistics-cards">
        <article class="stat-card">
          <span class="stat-icon">📅</span>
          <span class="stat-label">Cumplimiento semanal</span>
          <strong>${p.percentage}%</strong>
          <p>${p.completed} de ${p.expected} cumplimientos</p>
        </article>

        <article class="stat-card">
          <span class="stat-icon">📈</span>
          <span class="stat-label">Cumplimiento mensual</span>
          <strong>${f.percentage}%</strong>
          <p>${f.completed} de ${f.expected} cumplimientos</p>
        </article>

        <article class="stat-card">
          <span class="stat-icon">🎯</span>
          <span class="stat-label">Hábitos registrados</span>
          <strong>${e.length}</strong>
          <p>Hábitos en tu lista</p>
        </article>
      </div>

      <div class="habits-chart-panel">
        <h3>Actividad de los últimos 7 días</h3>
        <p class="chart-description">
          Cantidad de hábitos completados cada día
        </p>

        <div class="habits-bar-chart">
          ${t.map(r=>{const d=r.completed?Math.max(5,r.completed/l*100):3;return`
              <div class="chart-column">
                <span class="chart-value">${r.completed}</span>
                <div class="chart-bar-area">
                  <div class="chart-bar"
                    style="height:${d}%"
                    title="${r.date}: ${r.completed} completados">
                  </div>
                </div>
                <span class="chart-day">${r.label}</span>
              </div>
            `}).join("")}
        </div>
      </div>
    </section>
  `}function Z({container:e}){const s=v();let a="all";function o(){const t=E(),l=O(),r=a==="all"?t:t.filter(c=>(c.category||"otros")===a),d=t.filter(c=>$(c,s)).length,u=t.filter(c=>$(c,s)&&M(c.id,s)).length,m=d?Math.round(u/d*100):0;e.innerHTML=`
      <div class="habits-section">
        <header class="section-heading">
          <div>
            <h1>Mis hábitos 🌱</h1>
            <p class="section-description">
              Construye pequeñas rutinas y alcanza tus objetivos.
            </p>
          </div>
        </header>

        <section class="habits-summary">
          <div>
            <span class="summary-label">Progreso de hoy</span>
            <h2>${u} de ${d} hábitos completados</h2>
          </div>
          <div class="habits-progress">
            <div class="progress-track">
              <div class="progress-fill" style="width:${m}%"></div>
            </div>
            <strong>${m}%</strong>
          </div>
        </section>

        <!-- BOTÓN ENCIMA DE LAS GRÁFICAS -->
        <div class="habits-create">
          <button type="button" class="primary-button" data-action="new">
            + Nuevo hábito
          </button>
        </div>

        <!-- FORMULARIO OCULTO HASTA PULSAR EL BOTÓN -->
        ${J()}

        <!-- ESTADÍSTICAS Y GRÁFICAS -->
        ${_(t,l,s)}

        <!-- LOGROS -->
        ${B(t,l,s)}

        <!-- LISTADO DE HÁBITOS -->
        <section class="habits-list-section">
          <div class="section-heading">
            <div>
              <h2>Mis hábitos registrados</h2>
              <p>${r.length} hábitos encontrados</p>
            </div>

            <div class="habit-filter">
              <label for="habit-filter">Filtrar:</label>
              <select id="habit-filter" class="form-control">
                <option value="all">Todas las categorías</option>
                ${x.map(c=>`
                  <option value="${c.value}"
                    ${a===c.value?"selected":""}>
                    ${c.icon} ${c.label}
                  </option>
                `).join("")}
              </select>
            </div>
          </div>

          <div class="habits-list">
            ${r.length?r.map(c=>X(c,l,s)).join(""):`
                <div class="empty-state">
                  <div class="empty-icon">🌱</div>
                  <h3>${t.length?"No hay hábitos en esta categoría":"Aún no tienes hábitos"}
                  </h3>
                  <p>${t.length?"Prueba seleccionando otra categoría.":"Comienza agregando un hábito que quieras incorporar a tu rutina."}
                  </p>
                </div>
              `}
          </div>
        </section>
      </div>
    `,f()}function n(t=null){const l=e.querySelector("#habit-form-panel"),r=e.querySelector("#habit-form");if(!l||!r)return;r.reset(),e.querySelector("#habit-id").value=(t==null?void 0:t.id)||"",e.querySelector("#habit-name").value=(t==null?void 0:t.name)||"",e.querySelector("#habit-description").value=(t==null?void 0:t.description)||"",e.querySelector("#habit-notes").value=(t==null?void 0:t.notes)||"",e.querySelector("#habit-category").value=(t==null?void 0:t.category)||"otros",e.querySelector("#habit-frequency").value=(t==null?void 0:t.frequencyType)||"daily",e.querySelector("#habit-weekly-target").value=(t==null?void 0:t.weeklyTarget)||1;const d=Array.isArray(t==null?void 0:t.days)?t.days.map(Number):[];e.querySelectorAll('[name="habit-days"]').forEach(u=>{u.checked=d.includes(Number(u.value))}),e.querySelector("#habit-form-title").textContent=t?"Editar hábito":"Crear nuevo hábito",e.querySelector("#habit-save-button").textContent=t?"Guardar cambios":"Guardar hábito",p(),l.hidden=!1,l.scrollIntoView({behavior:"smooth",block:"start"}),e.querySelector("#habit-name").focus()}function i(){const t=e.querySelector("#habit-form-panel"),l=e.querySelector("#habit-form");l&&l.reset(),t&&(t.hidden=!0)}function p(){const t=e.querySelector("#habit-frequency").value;e.querySelector("#habit-days-group").hidden=t!=="selected",e.querySelector("#habit-weekly-group").hidden=t!=="weekly"}function f(){e.onclick=d=>{const u=d.target.closest("[data-action]");if(!u)return;const m=u.dataset.action,c=u.dataset.id;if(m==="new"){n();return}if(m==="cancel"){i();return}if(m==="edit"){const b=E().find(S=>S.id===c);b&&n(b);return}if(m==="delete"){confirm("¿Deseas eliminar este hábito? También se eliminará su historial.")&&(F(c),o());return}if(m==="toggle"){const b=E().find(S=>S.id===c);if(!b||!$(b,s))return;M(c,s)?R(c,s):P(c,s),o()}};const t=e.querySelector("#habit-filter");t.onchange=()=>{a=t.value,o()};const l=e.querySelector("#habit-frequency");l.onchange=p;const r=e.querySelector("#habit-form");r.onsubmit=d=>{d.preventDefault();const u=e.querySelector("#habit-id").value,m=e.querySelector("#habit-name").value.trim(),c=e.querySelector("#habit-description").value.trim(),b=e.querySelector("#habit-notes").value.trim(),S=e.querySelector("#habit-category").value,h=e.querySelector("#habit-frequency").value,w=Array.from(e.querySelectorAll('[name="habit-days"]:checked')).map(k=>Number(k.value)),T=Number(e.querySelector("#habit-weekly-target").value);if(!m){alert("Escribe el nombre del hábito.");return}if(h==="selected"&&w.length===0){alert("Selecciona al menos un día para tu hábito.");return}const D={name:m,description:c,notes:b,category:S,frequencyType:h,days:h==="selected"?w:[],weeklyTarget:h==="weekly"?T:1};u?G(u,D):U({id:crypto.randomUUID(),...D,createdAt:new Date().toISOString()}),i(),o()}}o()}export{Z as renderHabits};
