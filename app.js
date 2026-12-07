(() => {
  const G = window.GUIDE;
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor("#120d1c"); tg.setBackgroundColor("#120d1c"); } catch (e) {}
  }

  const $ = (s) => document.querySelector(s);
  const view = $("#view");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const heroImg = (key) => `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${key}.png`;
  const img = (key, cls) => `<img class="${cls}" src="${heroImg(key)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
  const num = (n) => n.toLocaleString("ru-RU");
  // иконка предмета/способности по названию; если нет — запасной значок
  const ICONS = window.ICONS || {};
  const iconKey = (name) => ICONS[name] || (/^Свиток/.test(name) ? "items/recipe" : null);
  const iconSrc = (k) => k.startsWith("img/") ? k : `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/${k}.png`;
  const ico = (name, fallback = "🎁", cls = "ico") => {
    const k = iconKey(name);
    return k
      ? `<img class="${cls}" src="${iconSrc(k)}" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${fallback}'))">`
      : `<span class="${cls} ico-fb">${fallback}</span>`;
  };

  // баннеры разделов (официальные арты «Тёмного карнавала» + коллажи из иконок)
  const BANNERS = {
    tiers: ["banner_tiers.jpg", "Тир-лист героев", "Кого брать в «Балаган безумия»"],
    antiques: ["banner_antiques.jpg", "Реликвии", "21 реликвия · рецепты и статы"],
    souvenirs: ["banner_souvenirs.jpg", "Сувениры", "Личные и общие · поиск по герою"],
    bosses: ["banner_bosses.jpg", "Боссы", "Автоматоны и Кольяччи"],
    enemies: ["banner_enemies.jpg", "Элитные враги", "Модификаторы и как с ними бороться"],
    rules: ["banner_rules.jpg", "Правила", "Маршрут, жизни, сложности, прокачка"],
    rewards: ["banner_rewards.jpg", "Награды", "Достижения и косметика"],
    ch2: ["banner_ch2.jpg", "Глава 2", "9 новых героев · The Summoning"],
  };
  const banner = (page) => {
    const b = BANNERS[page];
    return b ? `<div class="banner"><img src="img/${b[0]}" alt=""><div class="banner-txt"><div class="banner-t">${b[1]}</div><div class="banner-s">${b[2]}</div></div></div>` : "";
  };
  const rewardIcon = (t) =>
    /Puppet King|Клоун/.test(t) ? "img/sets.png" :
    /вард/i.test(t) ? "items/ward_observer" :
    /реликвии/.test(t) ? "items/ballista" :
    /Roshan/.test(t) ? "items/aegis" :
    /Сыграть|очко|Разблокировать/.test(t) ? "img/candy.png" : "img/treasure.png";
  const chipIco = (name) => (iconKey(name) ? ico(name, "", "chip-ico") : "");
  const heroById = Object.fromEntries(G.heroes.map((h) => [h.id, h]));
  const antByName = Object.fromEntries(G.antiques.map((a) => [a.name, a]));
  const catIcon = { "Атака": "🗡️", "Магия": "🔮", "Танк": "🛡️", "Поддержка": "💚", "Универсал": "🔱", "Способности": "✨", "Выживание": "❤️", "Личный": "⭐" };

  $("#upd").innerHTML = `обновлено<br>${G.updated}`;

  const TABS = [
    ["tiers", "🏆 Тиры"],
    ["antiques", "⚒️ Реликвии"],
    ["souvenirs", "🎁 Сувениры"],
    ["bosses", "👹 Боссы"],
    ["enemies", "💀 Враги"],
    ["rules", "📜 Правила"],
    ["rewards", "⭐ Награды"],
    ["ch2", "🔒 Глава 2"],
  ];

  // ---------- роутер ----------
  function go(hash) { location.hash = hash; }
  function route() {
    const h = location.hash.replace("#", "") || "tiers";
    const [page, arg] = h.split("/");
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.id === page));
    closeSheet();
    if (tg) { page === "hero" ? tg.BackButton.show() : tg.BackButton.hide(); }
    const render = PAGES[page] || PAGES.tiers;
    view.innerHTML = (PAGES[page] ? banner(page) : banner("tiers")) + render(arg);
    window.scrollTo(0, 0);
    if (page === "souvenirs") bindSouvenirs();
  }
  if (tg) tg.BackButton.onClick(() => history.length > 1 ? history.back() : go("tiers"));

  $("#tabs").innerHTML = TABS.map(([id, t]) => `<button class="tab" data-id="${id}">${t}</button>`).join("");
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (b) go(b.dataset.id);
  });

  // клики по элементам с data-go / data-ant
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (g) { haptic(); go(g.dataset.go); return; }
    const a = e.target.closest("[data-ant]");
    if (a) { haptic(); openAntique(a.dataset.ant); }
  });
  function haptic() { try { tg && tg.HapticFeedback.selectionChanged(); } catch (e) {} }

  // ---------- шторка ----------
  const sheet = $("#sheet"), sheetBg = $("#sheetBg");
  function openSheet(html) {
    sheet.innerHTML = `<button class="close" id="closeSheet">✕</button>` + html;
    sheet.classList.add("open"); sheetBg.classList.add("open");
    $("#closeSheet").onclick = closeSheet;
  }
  function closeSheet() { sheet.classList.remove("open"); sheetBg.classList.remove("open"); }
  sheetBg.onclick = closeSheet;

  function openAntique(name) {
    const a = antByName[name] || G.components.find((c) => c.name === name);
    if (!a) return;
    const users = G.heroes.filter((h) => h.antiques.includes(name));
    openSheet(`
      <div class="sheet-head">${ico(a.name, "⚒️", "sheet-img")}<h3>${esc(a.name)}</h3></div>
      <div class="chips" style="margin:6px 0 12px">
        ${a.cat ? `<span class="pill">${catIcon[a.cat] || ""} ${a.cat}</span>` : `<span class="pill">Компонент → ${esc(a.into)}</span>`}
        <span class="pill cog">💰 ${num(a.cost)}</span>
      </div>
      ${a.short ? `<div class="box">${esc(a.short)}</div>` : ""}
      ${a.stats ? `<h2 class="sec">Характеристики</h2><div class="chips">${a.stats.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
      <h2 class="sec">Рецепт</h2>
      <div class="build">${a.recipe.map((r) => {
        const isAnt = G.components.some((c) => c.name === r);
        return `<span class="chip" ${isAnt ? `data-ant="${esc(r)}"` : ""}>${chipIco(r)}${esc(r)}${isAnt ? " ›" : ""}</span>`;
      }).join('<span class="arrow">+</span>')}</div>
      ${users.length ? `<h2 class="sec">Кто собирает</h2><div class="chips">${users.map((h) => `<span class="chip" data-go="hero/${h.id}" style="cursor:pointer">${esc(h.name)}</span>`).join("")}</div>` : ""}
    `);
  }

  // ---------- страницы ----------
  const ratingTag = (r) => `<span class="rating ${r >= 0 ? "up" : "down"}">${r > 0 ? "+" : ""}${String(r).replace(".", ",")}</span>`;
  const costTag = (c) => c ? `<span class="pill cog">⚙ ${c}</span>` : `<span class="pill free">бесплатно</span>`;

  const PAGES = {
    tiers() {
      let html = `<div class="box">Рейтинг = насколько винрейт героя выше или ниже среднего (в процентных пунктах). <span class="note">Источник: ${esc(G.statsSource)}.</span></div>`;
      for (const t of G.tiers) {
        const list = G.heroes.filter((h) => h.tier === t.id);
        if (!list.length) continue;
        html += `<div class="tier-head"><div class="tier-badge" style="background:${t.color}">${t.id}</div><div class="tier-title">${t.title}</div></div><div class="stack">`;
        html += list.map((h) => `
          <div class="hero-row" data-go="hero/${h.id}">
            ${img(h.img, "hero-img")}
            <div class="hero-info">
              <div class="hero-name">${esc(h.name)} ${costTag(h.cost)}</div>
              <div class="hero-role">${esc(h.role)}</div>
              <div class="hero-items">${h.antiques.slice(0, 3).map((a) => ico(a, "", "mini-ico")).join("")}<span>${h.souvenirs.slice(0, 2).map((s) => esc(s.name)).join(", ")}</span></div>
            </div>
            ${ratingTag(h.rating)}
          </div>`).join("");
        html += `</div>`;
      }
      html += `<h2 class="sec">Готовые составы</h2><div class="stack">`;
      html += G.comps.map((c) => `
        <div class="card comp">
          <div class="comp-title">${esc(c.title)}</div><div class="note">${esc(c.note)}</div>
          <div class="comp-heroes">${c.heroes.map((id) => {
            const h = heroById[id];
            return `<div data-go="hero/${id}">${img(h.img, "")}${esc(h.name)}</div>`;
          }).join("")}</div>
        </div>`).join("");
      html += `</div><div class="box" style="margin-top:12px">⚙ ${esc(G.firstUnlock)}</div>`;
      html += `<div class="box" style="margin-top:8px;cursor:pointer" data-go="ch2">🔒 Скоро 9 новых героев — <b>Глава 2</b> ›</div>`;
      return html;
    },

    hero(id) {
      const h = heroById[id];
      if (!h) return `<div class="empty">Герой не найден</div>`;
      const tier = G.tiers.find((t) => t.id === h.tier);
      return `
        <div class="hero-hero">
          ${img(h.img, "")}
          <div class="over">
            <div class="chips" style="margin-bottom:6px"><span class="pill" style="background:${tier.color};color:#1a1030">${tier.id}-тир</span>${costTag(h.cost)}</div>
            <h1>${esc(h.name)}</h1>
            <div class="note">${esc(h.role)}</div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><b style="color:${h.rating >= 0 ? "var(--acc)" : "var(--acc2)"}">${h.rating > 0 ? "+" : ""}${String(h.rating).replace(".", ",")}</b><span>к среднему винрейту</span></div>
          <div class="stat"><b>${G.heroes.indexOf(h) + 1}/${G.heroes.length}</b><span>место</span></div>
          <div class="stat"><b>${h.cost ? "⚙ " + h.cost : "0"}</b><span>шестерёнок</span></div>
        </div>

        <h2 class="sec">⭐ Личные сувениры</h2>
        <div class="stack">${h.souvenirs.map((s) => `
          <div class="card souv">
            ${ico(s.name, "⭐", "souv-img")}
            <div><div class="souv-name">${esc(s.name)}</div><div class="souv-skill">${esc(s.skill)}</div><div class="souv-text">${esc(s.text)}</div></div>
          </div>`).join("")}</div>

        <h2 class="sec">⚒️ Реликвии по порядку</h2>
        <div class="ant-steps">${h.antiques.map((a, i) => `
          <div class="ant-step" data-ant="${esc(a)}">
            <span class="ant-n">${i + 1}</span>${ico(a, "⚒️", "ant-img")}
            <div class="ant-name">${esc(a)}</div>
          </div>`).join("")}</div>

        <h2 class="sec">🎁 Общие сувениры</h2>
        <div class="stack">
          ${[["Основной", h.picks.main], ["Запасной", h.picks.flex]].map(([k, n]) => `
          <div class="card souv">${ico(n, "🎁", "souv-img")}<div><div class="souv-skill">${k}</div><div class="souv-name">${esc(n)}</div></div></div>`).join("")}
        </div>

        <h2 class="sec">🎯 Как играть</h2>
        <div class="card"><ul class="tips">${h.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>

        <h2 class="sec">⚙ Странный обмен — приоритет</h2>
        <div class="card build">${h.exchange.map((e, i) => `<span class="chip">${i + 1}. ${esc(e)}</span>`).join('<span class="arrow">→</span>')}</div>
      `;
    },

    antiques() {
      const cats = ["Все", ...new Set(G.antiques.map((a) => a.cat))];
      const cur = PAGES._antCat || "Все";
      const list = G.antiques.filter((a) => cur === "Все" || a.cat === cur);
      return `
        <div class="note" style="margin:0 4px 10px">Собираются из предметов лавки прямо в забеге. Нажми на реликвию — рецепт и статы.</div>
        <div class="filters">${cats.map((c) => `<button class="f ${c === cur ? "on" : ""}" data-antcat="${c}">${catIcon[c] || ""} ${c}</button>`).join("")}</div>
        <div class="stack">${list.map((a) => `
          <div class="row" data-ant="${esc(a.name)}">
            ${ico(a.name, catIcon[a.cat] || "⚒️", "row-img")}
            <div class="row-main"><div class="row-title">${esc(a.name)}</div><div class="row-sub">${catIcon[a.cat] || ""} ${esc(a.cat)} · ${esc(a.short)}</div></div>
            <div class="row-end">💰 ${num(a.cost)}</div>
          </div>`).join("")}</div>
        <h2 class="sec">Промежуточные компоненты</h2>
        <div class="stack">${G.components.map((c) => `
          <div class="row" data-ant="${esc(c.name)}">
            ${ico(c.name, "🔩", "row-img")}
            <div class="row-main"><div class="row-title">${esc(c.name)}</div><div class="row-sub">→ ${esc(c.into)}</div></div>
            <div class="row-end">💰 ${num(c.cost)}</div>
          </div>`).join("")}</div>`;
    },

    souvenirs() {
      const heroes = [...G.heroes.map((h) => h.name), ...G.chapter2.heroes.map((h) => h.name + " (Глава 2)")];
      return `
        <input class="search" id="sSearch" placeholder="Поиск: сувенир, способность или герой">
        <select class="search" id="sHero"><option value="">Все герои</option>${heroes.map((n) => `<option>${esc(n)}</option>`).join("")}</select>
        <div class="filters" id="sCats">${["Все", "Личный", "Атака", "Способности", "Поддержка", "Выживание"].map((c, i) => `<button class="f ${i ? "" : "on"}" data-c="${c}">${catIcon[c] || ""} ${c}</button>`).join("")}</div>
        <div class="note" id="sCount" style="margin:0 4px 8px"></div>
        <div class="stack" id="sList"></div>`;
    },

    bosses() {
      return `<div class="stack">${G.bosses.map((b) => `
        <div class="card boss">
          <div class="boss-head">${ico(b.name, "👹", "boss-img")}<h3>${esc(b.name)}</h3></div>
          <div class="boss-meta"><span class="pill cog">${esc(b.stage)}</span><span class="pill">${esc(b.base)}</span><span class="pill">${esc(b.kind)}</span><span class="pill"><span class="hp">♥ ${esc(b.hp)}</span></span></div>
          <ul>${b.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <div class="tip">${esc(b.tip)}</div>
        </div>`).join("")}</div>
        <div class="note" style="margin:12px 4px">На «Арлекине» боссы первых двух этапов на 50% хп могут стать Eldritch. Боссов нельзя оглушить.</div>`;
    },

    enemies() {
      return `<div class="note" style="margin:0 4px 10px">Элитные враги с модификаторами. Узнай их по эффекту над головой.</div>
        <div class="stack">${G.enemies.map((e) => `
          <div class="row" style="cursor:default">
            ${ico(e.name, e.icon, "sq-img")}
            <div class="row-main"><div class="row-title">${esc(e.name)}</div><div class="row-sub">${esc(e.text)}</div></div>
          </div>`).join("")}</div>`;
    },

    rules() {
      return `
        <div class="box"><b>Как открыть:</b> ${esc(G.howToOpen)}</div>
        <h2 class="sec">Маршрут забега</h2>
        <div class="card note" style="color:var(--text)">${esc(G.route)}</div>
        <h2 class="sec">Правила</h2>
        <div class="stack">${G.rules.map((r) => `
          <div class="row" style="cursor:default">${iconKey(r.title) ? ico(r.title, r.icon, "sq-img") : `<div class="row-ico">${r.icon}</div>`}
          <div class="row-main"><div class="row-title">${esc(r.title)}</div><div class="row-sub">${esc(r.text)}</div></div></div>`).join("")}</div>
        <h2 class="sec">Сложности</h2>
        <div class="stack">${G.difficulties.map((d, i) => `
          <div class="row" style="cursor:default"><div class="row-ico" style="font-family:Unbounded;font-weight:800">${i + 1}</div>
          <div class="row-main"><div class="row-title">${esc(d.name)} <span class="note">· ${esc(d.en)}</span></div><div class="row-sub">${esc(d.text)}</div></div></div>`).join("")}</div>
        <h2 class="sec">${esc(G.exchange.title)}</h2>
        <div class="card"><div class="note" style="color:var(--text)">${esc(G.exchange.text)}</div>
        <div class="chips" style="margin-top:10px">${G.exchange.branches.map((b) => `<span class="chip">${esc(b)}</span>`).join("")}</div></div>`;
    },

    rewards() {
      return G.achievements.map((g) => `
        <h2 class="sec">${esc(g.group)}</h2>
        <div class="stack">${g.items.map((i) => {
          const k = rewardIcon(i);
          return `<div class="row" style="cursor:default"><img class="${k.startsWith("img/") ? "reward-img" : "sq-img"}" src="${iconSrc(k)}" alt="" loading="lazy"><div class="row-main"><div class="row-title" style="font-weight:500">${esc(i)}</div></div></div>`;
        }).join("")}</div>`).join("");
    },

    ch2() {
      const c = G.chapter2;
      return `
        <div class="box"><b>${esc(c.title)}</b><br>${esc(c.text)}</div>
        ${c.heroes.map((h) => `
          <h2 class="sec">${esc(h.name)}</h2>
          <div class="card">
            ${img(h.img, "hero-img")}
            <div class="stack" style="margin-top:10px">${h.souvenirs.map(([n, s, t]) => `
              <div class="souv">${ico(n, "⭐", "souv-img")}<div><div class="souv-name">${esc(n)}</div><div class="souv-skill">${esc(s)}</div><div class="souv-text">${esc(t)}</div></div></div>`).join("")}</div>
          </div>`).join("")}`;
    },
  };

  // фильтр категорий реликвий
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-antcat]");
    if (f) { PAGES._antCat = f.dataset.antcat; view.innerHTML = banner("antiques") + PAGES.antiques(); }
  });

  // ---------- сувениры: поиск и фильтры ----------
  function allSouvenirs() {
    const out = [];
    G.heroes.forEach((h) => h.souvenirs.forEach((s) => out.push({ name: s.name, skill: s.skill, text: s.text, cat: "Личный", hero: h.name })));
    G.chapter2.heroes.forEach((h) => h.souvenirs.forEach(([n, s, t]) => out.push({ name: n, skill: s, text: t, cat: "Личный", hero: h.name + " (Глава 2)" })));
    G.sharedSouvenirs.forEach((s) => out.push({ ...s, skill: "", hero: "" }));
    return out;
  }
  function bindSouvenirs() {
    const all = allSouvenirs();
    let cat = "Все";
    const q = $("#sSearch"), hs = $("#sHero");
    function draw() {
      const text = q.value.trim().toLowerCase();
      const hero = hs.value;
      const list = all.filter((s) =>
        (cat === "Все" || s.cat === cat) &&
        (!hero || s.hero === hero || (!s.hero && cat !== "Личный")) &&
        (!text || (s.name + " " + s.skill + " " + s.text + " " + s.hero).toLowerCase().includes(text)));
      $("#sCount").textContent = `${list.length} сувенир(ов)` + (hero ? ` · личные для ${hero} + общие` : "");
      $("#sList").innerHTML = list.length ? list.map((s) => `
        <div class="card souv">
          ${ico(s.name, catIcon[s.cat] || "🎁", "souv-img")}
          <div>
            <div class="souv-name">${esc(s.name)}</div>
            <div class="souv-skill">${s.hero ? esc(s.hero) + (s.skill ? " · " + esc(s.skill) : "") : "Общий · " + esc(s.cat)}</div>
            <div class="souv-text">${esc(s.text)}</div>
          </div>
        </div>`).join("") : `<div class="empty">Ничего не найдено</div>`;
    }
    q.oninput = draw; hs.onchange = draw;
    $("#sCats").onclick = (e) => {
      const b = e.target.closest(".f"); if (!b) return;
      cat = b.dataset.c;
      document.querySelectorAll("#sCats .f").forEach((x) => x.classList.toggle("on", x === b));
      draw();
    };
    draw();
  }

  window.addEventListener("hashchange", route);
  route();
})();
