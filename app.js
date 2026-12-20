(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- общие данные страницы ---------- */
  document.title = SITE.title + ": отчёт по практике";
  $("#siteTitle").textContent = SITE.title;
  $("#siteSubtitle").textContent = SITE.subtitle;
  $("#siteStudent").textContent = SITE.student;
  $("#siteGroup").textContent = SITE.group;
  $("#footText").textContent = SITE.student + ", " + SITE.year;

  $("#steps").innerHTML = SITE.methodology
    .map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`)
    .join("");

  const reportBox = $("#fullReportBox");
  if (SITE.fullReport) {
    reportBox.innerHTML =
      `<div class="row"><a class="btn primary" href="${esc(SITE.fullReport)}" download>Скачать PDF</a>` +
      `<a class="btn" href="${esc(SITE.fullReport)}" target="_blank" rel="noopener">Открыть в новой вкладке</a></div>`;
    $("#heroReport").href = SITE.fullReport;
  } else {
    reportBox.innerHTML =
      `<p>Полный отчёт в формате PDF появится здесь. Положи файл в папку <code>reports</code> ` +
      `и впиши путь в поле <code>fullReport</code> файла <code>data.js</code>.</p>`;
  }

  /* ---------- карточки проектов ---------- */
  const grid = $("#grid");
  const chip = (ok, label) => `<span class="chip${ok ? "" : " off"}">${label}</span>`;
  const cardHtml = (p) => {
    const poster = (p.posters && (p.posters.tinkercad || p.posters.build)) || "";
    return `
      <button class="card" data-id="${esc(p.id)}" aria-label="Открыть: ${esc(p.title)}">
        <div class="card-img" style="background-image:url('${esc(poster)}')"></div>
        <div class="card-body">
          ${p.label ? `<span class="card-num">Практика ${esc(p.label)}</span>` : ""}
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.tagline || "")}</p>
          <div class="chips">
            ${chip(p.videos && p.videos.build, "Конструктор")}
            ${chip(p.videos && p.videos.tinkercad, "Tinkercad")}
            ${chip(p.report, "Отчёт")}
          </div>
        </div>
      </button>`;
  };
  grid.innerHTML = SITE.parts.map(([n, title, note]) => `
    <div class="part">
      <h3 class="part-title">${esc(title)}</h3>
      <p class="part-note">${esc(note)}</p>
      <div class="cards">${PROJECTS.filter((p) => p.part === n).map(cardHtml).join("")}</div>
    </div>`).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) location.hash = "p" + card.dataset.id;
  });

  /* ---------- окно проекта ---------- */
  const dlg = $("#dlg");
  const tabsEl = $("#tabs");
  const bodyEl = $("#dlgBody");
  let current = null;

  function highlight(src) {
    // экранируем, затем размечаем комментарии, строки, ключевые слова и числа за один проход
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b(?:void|int|long|byte|bool|boolean|char|const|unsigned|float|double|if|else|for|while|return|true|false|HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|MSBFIRST|new|static|struct|switch|case|break|continue|do|define|include)\b)|(\b(?:setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|millis|tone|noTone|random|randomSeed|shiftOut|strcmp|print|setCursor)\b(?=\())|(\b\d+(?:\.\d+)?\b)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "c-com" : m[2] ? "c-str" : m[3] ? "c-kw" : m[4] ? "c-fn" : "c-num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function videoTab(p) {
    const v = p.videos || {};
    const kinds = [["build", "На конструкторе"], ["tinkercad", "В Tinkercad"]];
    const first = kinds.find(([k]) => v[k]);
    const html = `
      <div class="seg" role="group" aria-label="Выбор видео">
        ${kinds.map(([k, label]) => `<button data-k="${k}" aria-pressed="false"${v[k] ? "" : " disabled"}>${label}</button>`).join("")}
      </div>
      <div id="player"></div>`;
    return { html, after() {
      const player = $("#player");
      const show = (k) => {
        bodyEl.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
        if (v[k]) {
          player.innerHTML = `<video controls preload="metadata" poster="${esc((p.posters || {})[k] || "")}" src="${esc(v[k])}"></video>`;
        } else {
          player.innerHTML = `<div class="empty">Это видео не снималось: задание показано преподавателю лично.</div>`;
        }
      };
      bodyEl.querySelectorAll(".seg button:not(:disabled)").forEach((b) => b.addEventListener("click", () => show(b.dataset.k)));
      if (first) show(first[0]); else player.innerHTML = `<div class="empty">Видео для этого проекта нет.</div>`;
    } };
  }

  function descTab(p) {
    let h = '<div class="desc">';
    if (p.goal) h += `<h3>Цель работы</h3><p>${esc(p.goal)}</p>`;
    if (p.wiring) h += `<h3>Схема подключения</h3><ul>${p.wiring.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    if (p.algorithm) h += `<h3>Алгоритм работы программы</h3><ol>${p.algorithm.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
    if (p.components) {
      const head = p.components[0].length === 3 ? ["Имя", "Количество", "Компонент"] : ["Компонент", "Количество"];
      h += `<h3>Таблица элементов</h3><div style="overflow-x:auto"><table><thead><tr>${head.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>` +
        p.components.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("") + `</tbody></table></div>`;
    }
    return { html: h + "</div>" };
  }

  function codeTab(p) {
    const lines = p.code.split("\n").length;
    return { html: `
      <div class="code-bar"><span>Скетч для Arduino IDE, ${lines} строк</span><button class="btn" id="copyBtn" type="button">Копировать код</button></div>
      <pre><code>${highlight(p.code)}</code></pre>`,
      after() {
        $("#copyBtn").addEventListener("click", async (e) => {
          const b = e.currentTarget;
          try { await navigator.clipboard.writeText(p.code); b.textContent = "Скопировано"; }
          catch { b.textContent = "Выдели код и нажми Ctrl+C"; }
          setTimeout(() => (b.textContent = "Копировать код"), 1800);
        });
      } };
  }

  function reportTab(p) {
    return { html: `
      <div class="row">
        <a class="btn primary" href="${esc(p.report)}" download>Скачать PDF</a>
        <a class="btn" href="${esc(p.report)}" target="_blank" rel="noopener">Открыть в новой вкладке</a>
      </div>
      <iframe class="pdf-frame" src="${esc(p.report)}" title="Отчёт: ${esc(p.title)}"></iframe>` };
  }

  function tabsFor(p) {
    const t = [["video", "Видео", videoTab]];
    if (p.goal || p.wiring || p.algorithm) t.push(["desc", "Описание", descTab]);
    if (p.code) t.push(["code", "Код", codeTab]);
    if (p.report) t.push(["report", "Отчёт", reportTab]);
    return t;
  }

  function openTab(p, id) {
    const def = tabsFor(p).find((t) => t[0] === id) || tabsFor(p)[0];
    tabsEl.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.t === def[0])));
    const view = def[2](p);
    bodyEl.innerHTML = view.html + (p.note && def[0] === "video" ? `<p class="empty" style="margin-top:16px">${esc(p.note)}</p>` : "");
    bodyEl.scrollTop = 0;
    if (view.after) view.after();
  }

  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    current = p;
    $("#dlgTitle").textContent = p.label ? `Практика ${p.label}. ${p.title}` : p.title;
    const tabs = tabsFor(p);
    tabsEl.innerHTML = tabs.map(([k, label]) => `<button class="tab" role="tab" data-t="${k}" aria-selected="false">${label}</button>`).join("");
    tabsEl.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => openTab(p, b.dataset.t)));
    openTab(p, tabs[0][0]);
    if (!dlg.open) dlg.showModal();
  }

  function closeProject() {
    bodyEl.innerHTML = ""; // останавливает видео
    current = null;
    if (dlg.open) dlg.close();
  }

  $("#dlgClose").addEventListener("click", () => {
    if (location.hash.startsWith("#p")) history.pushState("", document.title, location.pathname + location.search + "#projects");
    closeProject();
  });
  dlg.addEventListener("cancel", () => {
    if (location.hash.startsWith("#p")) history.pushState("", document.title, location.pathname + location.search + "#projects");
    bodyEl.innerHTML = "";
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) $("#dlgClose").click(); });

  function route() {
    const m = location.hash.match(/^#p([\w-]+)$/);
    if (m && PROJECTS.some((p) => p.id === m[1])) {
      if (!current || current.id !== m[1]) openProject(m[1]);
    } else if (dlg.open) {
      closeProject();
    }
  }
  window.addEventListener("hashchange", route);
  route();
})();
