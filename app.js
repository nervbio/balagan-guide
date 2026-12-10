(() => {
  const G = window.GUIDE;
  const S = window.STATS || { heroes: {}, pools: {}, souv: {} };
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor("#0b0908"); tg.setBackgroundColor("#0b0908"); } catch (e) {}
  }

  const $ = (s) => document.querySelector(s);
  const view = $("#view");
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CDN = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/";
  const heroImg = (key) => `${CDN}heroes/${key}.png`;
  const img = (key, cls) => `<img class="${cls}" src="${heroImg(key)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
  const num = (n) => Number(n).toLocaleString("ru-RU");
  const pct = (n, d = 1) => Number(n).toFixed(d).replace(".", ",") + "%";
  const signed = (n) => (n > 0 ? "+" : n < 0 ? "−" : "") + String(Math.abs(n)).replace(".", ",");

  // иконка предмета/способности по названию; если нет — запасной значок
  const ICONS = window.ICONS || {};
  // сначала — настоящие иконки события из файлов игры (img/dc), потом запасные из icons.js
  const gameIco = (name) => { const k = (S.souv[name] && S.souv[name].i) || (S.relicIcons && S.relicIcons[name]); return k && k.startsWith("img/") ? k : null; };
  const iconKey = (name) => gameIco(name) || ICONS[name] || (S.souv[name] && S.souv[name].i) || (S.relicIcons && S.relicIcons[name]) || (/^Свиток/.test(name) ? "items/recipe" : null);
  const iconSrc = (k) => k.startsWith("img/") ? k : `${CDN}${k}.png`;
  const ico = (name, fallback = "◆", cls = "ico") => {
    const k = iconKey(name);
    return k
      ? `<img class="${cls}" src="${iconSrc(k)}" alt="" decoding="async" onerror="if(!this.dataset.r){this.dataset.r=1;this.src=this.src.split('?')[0]+'?r='+Date.now()}else this.replaceWith(document.createTextNode('${fallback}'))">`
      : `<span class="${cls} ico-fb">${fallback}</span>`;
  };
  const chipIco = (name) => (iconKey(name) ? ico(name, "", "chip-ico") : "");

  const BANNERS = {
    tiers: ["banner_tiers.jpg", "Тир-лист героев", "Кого брать в «Балаган безумия»"],
    antiques: ["banner_antiques.jpg", "Реликвии", "25 реликвий · рецепты и статы"],
    souvenirs: ["banner_souvenirs.jpg", "Сувениры", `${Object.keys(S.souv).length || 184} сувениров · личные и общие`],
    bosses: ["banner_bosses.jpg", "Боссы", "Автоматоны и Кольяччи"],
    enemies: ["banner_enemies.jpg", "Элитные враги", "Модификаторы и как с ними бороться"],
    rules: ["banner_rules.jpg", "Правила", "Маршрут, жизни, сложности, прокачка"],
    rewards: ["banner_rewards.jpg", "Награды", "Достижения и косметика"],
    ch2: ["banner_ch2.jpg", "Глава 2", "11 новых героев · вышла 9 декабря"],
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

  const heroById = Object.fromEntries(G.heroes.map((h) => [h.id, h]));
  const heroByImg = Object.fromEntries(G.heroes.map((h) => [h.img, h]));
  const antByName = Object.fromEntries(G.antiques.map((a) => [a.name, a]));
  const stat = (h) => S.heroes[h.img];

  // тир героя — по свежей статистике (насколько винрейт выше среднего), иначе из data.js
  const tierOf = (h) => {
    const s = stat(h);
    if (!s) return h.tier;
    const v = s.str;
    return v >= 8 ? "S" : v >= 3 ? "A" : v >= -1 ? "B" : v >= -4.5 ? "C" : "D";
  };
  const tierColor = Object.fromEntries(G.tiers.map((t) => [t.id, t.color]));
  const wrClass = (wr) => (wr >= (S.wr || 51.5) ? "up" : "down");

  const updDate = (S.updated || "").split("-").reverse().join(".") || G.updated;
  $("#upd").innerHTML = `статистика<br><b>${updDate}</b>`;
  $("#foot").innerHTML = `Статистика: dotacounterpick.com${S.runs ? ` · ${num(S.runs)} забегов` : ""}. Сувениры и иконки: midwaymadness.org, Valve.<br>Фанатский гид, не связан с Valve.`;

  // ---------- вкладки ----------
  const SVG = {
    tiers: '<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
    antiques: '<path d="M12 3l7 6-7 12-7-12z"/><path d="M5 9h14M9.5 9 12 21l2.5-12"/>',
    souvenirs: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 6h18v3H3zM12 6v14M12 6c-2-3.5-6-3-5 0M12 6c2-3.5 6-3 5 0"/>',
    bosses: '<path d="M4 17 3 7l5 4 4-6 4 6 5-4-1 10z"/><path d="M4 20h16"/>',
    enemies: '<path d="M12 3a8 8 0 0 0-8 8c0 3 2 4.5 3 5v3h10v-3c1-.5 3-2 3-5a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 19v-2M14 19v-2"/>',
    rules: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M6 4a2 2 0 0 0-2 2v2h2M9 9h7M9 13h7M9 17h4"/>',
    ch2: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>',
    rewards: '<circle cx="12" cy="14" r="6"/><path d="M8 3l4 5 4-5"/><path d="m12 11 .9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z"/>',
  };
  const TABS = [
    ["tiers", "Тиры"], ["antiques", "Реликвии"], ["souvenirs", "Сувениры"], ["bosses", "Боссы"],
    ["enemies", "Враги"], ["rules", "Правила"], ["rewards", "Награды"], ["ch2", "Глава 2"],
  ];
  const tabs = $("#tabs");
  tabs.innerHTML = TABS.map(([id, t]) => `<button class="tab" data-id="${id}"><svg viewBox="0 0 24 24">${SVG[id]}</svg>${t}</button>`).join("");

  // прокрутка ленты на ПК: колесо мыши и перетаскивание
  tabs.addEventListener("wheel", (e) => {
    if (tabs.scrollWidth <= tabs.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { tabs.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });
  let drag = null, moved = false;
  tabs.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    drag = { x: e.clientX, left: tabs.scrollLeft }; moved = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { moved = true; tabs.classList.add("drag"); }
    tabs.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => { drag = null; tabs.classList.remove("drag"); });
  tabs.addEventListener("click", (e) => {
    if (moved) { moved = false; return; }
    const b = e.target.closest(".tab"); if (b) go(b.dataset.id);
  });

  // ---------- роутер ----------
  function go(hash) { location.hash = hash; }
  function route() {
    const h = location.hash.replace("#", "") || "tiers";
    const [page, arg] = h.split("/");
    document.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.id === page || (page === "hero" && t.dataset.id === "tiers");
      t.classList.toggle("on", on);
      if (on) t.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    closeSheet();
    if (tg) { page === "hero" ? tg.BackButton.show() : tg.BackButton.hide(); }
    const render = PAGES[page] || PAGES.tiers;
    view.innerHTML = (page === "hero" ? "" : banner(PAGES[page] ? page : "tiers")) + render(arg);
    window.scrollTo(0, 0);
    if (page === "souvenirs") bindSouvenirs(arg);
  }
  if (tg) tg.BackButton.onClick(() => (history.length > 1 ? history.back() : go("tiers")));

  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (g) { haptic(); go(g.dataset.go); return; }
    const a = e.target.closest("[data-ant]");
    if (a) { haptic(); openAntique(a.dataset.ant); return; }
    const s = e.target.closest("[data-souv]");
    if (s) { haptic(); openSouvenir(s.dataset.souv, s.dataset.hero); return; }
    if (e.target.closest("[data-back]")) { history.length > 1 ? history.back() : go("tiers"); }
  });
  function haptic() { try { tg && tg.HapticFeedback.selectionChanged(); } catch (e) {} }

  // ---------- шторка ----------
  const sheet = $("#sheet"), sheetBg = $("#sheetBg");
  function openSheet(html) {
    sheet.innerHTML = `<button class="close" id="closeSheet" aria-label="Закрыть">✕</button>` + html;
    sheet.scrollTop = 0;
    sheet.classList.add("open"); sheetBg.classList.add("open");
    $("#closeSheet").onclick = closeSheet;
  }
  function closeSheet() { sheet.classList.remove("open"); sheetBg.classList.remove("open"); }
  sheetBg.onclick = closeSheet;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  function openAntique(name) {
    const a = antByName[name] || G.components.find((c) => c.name === name);
    if (!a) return;
    const users = G.heroes.filter((h) => h.antiques.includes(name));
    openSheet(`
      <div class="sheet-head">${ico(a.name, "◆", "sheet-img")}<div><h3>${esc(a.name)}</h3>
        <div class="chips">${a.cat ? `<span class="pill">${esc(a.cat)}</span>` : `<span class="pill">Компонент → ${esc(a.into)}</span>`}<span class="pill cog">${num(a.cost)} золота</span></div></div></div>
      ${a.short ? `<div class="box" style="margin-top:12px">${esc(a.short)}</div>` : ""}
      ${a.stats ? `<h2 class="sec">Характеристики</h2><div class="chips">${a.stats.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
      <h2 class="sec">Рецепт</h2>
      <div class="build">${a.recipe.map((r) => {
        const isAnt = G.components.some((c) => c.name === r);
        return `<span class="chip" ${isAnt ? `data-ant="${esc(r)}"` : ""}>${chipIco(r)}${esc(r)}${isAnt ? " ›" : ""}</span>`;
      }).join('<span class="arrow">+</span>')}</div>
      ${users.length ? `<h2 class="sec">Кто собирает</h2><div class="chips">${users.map((h) => `<span class="chip link" data-go="hero/${h.id}">${esc(h.name)}</span>`).join("")}</div>` : ""}
    `);
  }

  // ---------- сувениры: общий справочник ----------
  const personal = {}; // name -> {hero, skill, text}
  G.heroes.forEach((h) => h.souvenirs.forEach((s) => (personal[s.name] = { hero: h.name, heroImg: h.img, skill: s.skill, text: s.text })));
  const mmName = {}; // mm id → имя героя
  G.heroes.forEach((h) => (mmName[h.img] = h.name));
  const sharedRu = Object.fromEntries(G.sharedSouvenirs.map((s) => [s.name, s.text]));
  const souvText = (name) => (personal[name] && personal[name].text) || (S.souv[name] && S.souv[name].ru) || sharedRu[name] || (S.souv[name] && S.souv[name].en) || "";

  function openSouvenir(name, heroImgKey) {
    const d = S.souv[name] || {};
    const p = personal[name];
    const ex = d.t === "x" || !!p;
    const owner = p ? p.hero : d.hero ? mmName[d.hero] || d.hero : "";
    const hs = heroImgKey && S.heroes[heroImgKey];
    const r = hs && hs.rep.souv[name];
    const pools = Object.entries(S.pools).filter(([, l]) => l.some((x) => x[0] === name)).map(([k]) => k);
    openSheet(`
      <div class="sheet-head">${ico(name, "◆", "sheet-img round")}<div><h3>${esc(name)}</h3>
        <div class="chips">${ex ? `<span class="pill cog">Личный · ${esc(owner)}</span>` : `<span class="pill">Общий · ${pools.length} героев</span>`}
        ${(d.tags || []).slice(0, 3).map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div></div></div>
      ${p && p.skill ? `<div class="souv-skill" style="margin-top:12px">Меняет: ${esc(p.skill)}</div>` : ""}
      <div class="box" style="margin-top:10px">${esc(souvText(name))}</div>
      ${r ? `<h2 class="sec">В реплеях на ${esc(mmName[heroImgKey])}</h2>
        <div class="kv"><div><b>${pct(r[1], 0)}</b><span>берут</span></div><div><b class="${r[2] >= (hs.rep.wr || 50) ? "up" : "down"}">${pct(r[2], 0)}</b><span>побед</span></div><div><b class="${r[3] >= 0 ? "up" : "down"}">${signed(r[3])}</b><span>к винрейту</span></div></div>
        <div class="small" style="margin-top:6px">${r[0]} забегов — данных пока мало, смотри как на подсказку.</div>` : ""}
      ${!ex && pools.length ? `<h2 class="sec">Кому выпадает</h2><div class="chips">${pools.map((k) => heroByImg[k] ? `<span class="chip link" data-go="hero/${heroByImg[k].id}">${esc(mmName[k])}</span>` : `<span class="chip">${esc(mmName[k] || k)}</span>`).join("")}</div>` : ""}
      ${p && heroByImg[p.heroImg] ? `<div style="margin-top:14px"><span class="chip link" data-go="hero/${heroByImg[p.heroImg].id}">Открыть ${esc(p.hero)} ›</span></div>` : ""}
    `);
  }

  // ---------- правдивая статистика: победные сборки игроков + реплеи ----------
  const winsOf = (imgKey) => (imgKey ? (S.heroes[imgKey] || {}).wins : S.wins) || { n: 0, relics: [], souv: [] };
  const winMaps = {};
  const winCount = (imgKey, kind, name) => {
    const k = (imgKey || "_all") + kind;
    if (!winMaps[k]) winMaps[k] = Object.fromEntries(winsOf(imgKey)[kind] || []);
    return winMaps[k][name] || 0;
  };
  // список «что берут»: реликвии или сувениры героя
  function takeList(h, kind) {
    const s = stat(h) || {};
    const w = winsOf(h.img);
    const repMap = (s.rep && s.rep[kind]) || {};
    const names = [...new Set([...(w[kind] || []).map((x) => x[0]), ...Object.keys(repMap)])];
    const rows = names.map((name) => ({ name, c: winCount(h.img, kind, name), r: repMap[name] }))
      .sort((a, b) => b.c - a.c || (b.r ? b.r[0] : 0) - (a.r ? a.r[0] : 0)).slice(0, 8);
    if (!rows.length) return `<div class="card note">Пока нет ни победных сборок, ни реплеев с ${kind === "relics" ? "реликвиями" : "сувенирами"} на этом герое.</div>`;
    return `<div class="card" style="padding:6px 12px">${rows.map(({ name, c, r }) => {
      const share = w.n ? (c / w.n) * 100 : 0;
      const attr = kind === "relics" ? `data-ant="${esc(name)}"` : `data-souv="${esc(name)}" data-hero="${h.img}"`;
      return `
        <div class="item-row link" ${attr}>
          ${ico(name, "◆", kind === "relics" ? "" : "round")}
          <div class="item-mid"><div class="item-name">${esc(name)}</div>
            <div class="bar"><i style="width:${share}%"></i></div>
            <div class="small">${r ? `реплеи: <b class="${r[3] >= 0 ? "up" : "down"}">${pct(r[2], 0)} побед</b> в ${r[0]} забегах` : "в реплеях не встречалась"}</div></div>
          <div class="item-end"><b>${c}<small>/${w.n}</small></b><span>победных сборок</span></div>
        </div>`;
    }).join("")}</div>`;
  }

  // тир-лист сувениров героя: наш расчёт по пулу героя, силе сувенира, выбору гида и данным реплеев
  function souvTiers(h) {
    const pool = S.pools[h.img] || [];
    const rep = (stat(h) && stat(h).rep.souv) || {};
    const scored = pool.map(([name, lvl]) => {
      const d = S.souv[name] || {};
      const ex = d.t === "x";
      let sc = ex ? 5 : (lvl === 1 ? 2 : 1) + (d.q || 1);
      if (h.picks.main === name) sc += 3; else if (h.picks.flex === name) sc += 2;
      const r = rep[name];
      let best = false;
      if (r) {
        if (r[0] >= 5 && r[3] >= 5) { sc += 3; best = true; } else if (r[3] > 0) sc += 1; else if (r[3] <= -5) sc -= 2;
      }
      const w = winCount(h.img, "souv", name);
      if (w >= 2) { sc += 2; best = true; } else if (w === 1) sc += 1;
      return { name, sc, ex, best, rs: r ? r[1] : 0, n: d.n || 99 };
    }).sort((a, b) => b.sc - a.sc || b.rs - a.rs || a.n - b.n || a.name.localeCompare(b.name));
    const sN = Math.min(6, Math.max(4, scored.filter((x) => x.sc >= 7).length));
    return [["S", scored.slice(0, sN)], ["A", scored.slice(sN, sN + 9)], ["B", scored.slice(sN + 9, sN + 19)], ["C", scored.slice(sN + 19)]]
      .filter(([, l]) => l.length);
  }

  // ---------- страницы ----------
  const costTag = (c) => (c ? `<span class="pill cog">⚙ ${c}</span>` : `<span class="pill free">бесплатно</span>`);

  const PAGES = {
    tiers() {
      let html = `<div class="box">Тиры и винрейты — по ${S.runs ? `<b>${num(S.runs)}</b> забегам` : "статистике"} (средний винрейт ${pct(S.wr || 51.5)}). Число под процентом — насколько герой выигрывает чаще среднего, с поправкой на ранг и тиммейтов.</div>`;
      for (const t of G.tiers) {
        const list = G.heroes.filter((h) => tierOf(h) === t.id).sort((a, b) => ((stat(b) || {}).str ?? b.rating) - ((stat(a) || {}).str ?? a.rating));
        if (!list.length) continue;
        html += `<div class="tier-head"><div class="ticket" style="--tc:${t.color}">${t.id}</div><div class="tier-title">${t.title} <span>· ${list.length}</span></div></div><div class="stack">`;
        html += list.map((h) => {
          const s = stat(h);
          return `
          <div class="hero-row" data-go="hero/${h.id}" style="--tc:${t.color}">
            ${img(h.img, "hero-img")}
            <div class="hero-info">
              <div class="hero-name">${esc(h.name)} ${costTag(h.cost)}</div>
              <div class="hero-role">${esc(h.role)}</div>
              <div class="hero-items">${(winsOf(h.img).relics.length >= 2 ? winsOf(h.img).relics.map((x) => x[0]) : h.antiques).slice(0, 3).map((a) => ico(a, "", "mini-ico")).join("")}<span>${h.souvenirs.slice(0, 2).map((x) => esc(x.name)).join(", ")}</span></div>
            </div>
            <div class="wr">${s ? `<b class="${wrClass(s.wr)}">${pct(s.wr)}</b><span>${signed(s.str)}</span>` : h.tier === "N" ? `<span>новый</span>` : `<b>${signed(h.rating)}</b>`}</div>
          </div>`;
        }).join("");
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
      html += `</div><div class="box" style="margin-top:12px">${esc(G.firstUnlock)}</div>`;
      return html;
    },

    hero(id) {
      const h = heroById[id];
      if (!h) return `<div class="empty">Герой не найден</div>`;
      const s = stat(h);
      const t = tierOf(h);
      const BANDS = ["Herald – Archon", "Legend – Ancient", "Divine – Immortal"];
      let html = `
        <div class="stage">
          <div class="ghost">${esc(h.name)}</div>
          <img class="render" src="img/renders/${h.img}.webp" alt="" onerror="this.outerHTML='<img class=portrait src=${heroImg(h.img)} alt>'">
          <button class="back" data-back aria-label="Назад">‹</button>
          <div class="over">
            <div class="chips"><span class="pill" style="background:${tierColor[t]};color:#120c0a">${t === "N" ? "Новый · статистики нет" : `${t}-тир`}</span>${h.ch === 2 ? `<span class="pill">Глава 2</span>` : ""}${costTag(h.cost)}</div>
            <h1>${esc(h.name)}</h1>
            <div class="role">${esc(h.role)}</div>
          </div>
        </div>`;
      if (s) {
        html += `
        <div class="card stats">
          <div class="stats-top">
            <div><b class="${wrClass(s.wr)}">${pct(s.wr)}</b><span>винрейт</span></div>
            <div><b>${signed(s.str)}</b><span>сила · #${s.rank}/20</span></div>
            <div><b>${pct(s.pick)}</b><span>пикрейт</span></div>
            <div><b>${num(s.runs)}</b><span>забегов</span></div>
          </div>
          <div class="bands">${s.bands.map((v, i) => `
            <div class="band"><div><span>${BANDS[i]}</span><b>${pct(v)}</b></div><div class="bar"><i style="width:${Math.max(0, Math.min(100, (v - 30) / 50 * 100))}%"></i></div></div>`).join("")}</div>
        </div>`;
      }

      html += `<h2 class="sec">Реликвии — совет гида</h2>
        <div class="ant-steps">${h.antiques.map((a, i) => `
          <div class="ant-step" data-ant="${esc(a)}">
            <span class="ant-n">${i + 1}</span>${ico(a, "◆", "ant-img")}
            <div class="ant-name">${esc(a)}</div>
          </div>`).join("")}</div>`;

      const tiers = souvTiers(h);
      if (tiers.length) {
        html += `<h2 class="sec">Сувениры — что брать <span class="cnt">${(S.pools[h.img] || []).length}</span></h2>
          <div class="card stier">${tiers.map(([tid, list]) => `
            <div class="stier-row"><div class="ticket sm" style="--tc:${tierColor[tid]}">${tid}</div>
              <div class="sicons">${list.map((x) => `<button class="sic${x.ex ? " ex" : ""}${x.best ? " best" : ""}" data-souv="${esc(x.name)}" data-hero="${h.img}" title="${esc(x.name)}">${ico(x.name, "◆", "")}</button>`).join("")}</div>
            </div>`).join("")}
          </div>
          <div class="legend"><span><i style="border:2px solid var(--brass)"></i>личный сувенир</span><span><i style="background:var(--good)"></i>лучший по реплеям</span><span>нажми на иконку — описание</span></div>`;
      }

      html += `<h2 class="sec">Личные сувениры</h2>
        <div class="stack">${h.souvenirs.map((x) => `
          <div class="card souv link" data-souv="${esc(x.name)}" data-hero="${h.img}">
            ${ico(x.name, "◆", "souv-img round")}
            <div><div class="souv-name">${esc(x.name)}</div><div class="souv-skill">${esc(x.skill)}</div><div class="souv-text">${esc(x.text)}</div></div>
          </div>`).join("")}</div>`;

      const gd = (G.guides || {})[h.id];
      if (gd) {
        html += `<h2 class="sec">Гайд · прокачка</h2>
          <div class="card guide-text">${esc(gd.skills)}</div>
          <h2 class="sec">Гайд · пути сборки</h2>
          <div class="stack">${gd.paths.map((p, i) => `
            <div class="card guide-path">
              <div class="gp-title"><span class="ant-n">${i + 1}</span>${esc(p.title)}</div>
              <div class="guide-text">${esc(p.text)}</div>
              <div class="gp-label">Сувениры</div>
              <div class="sicons">${p.souv.map((x) => `<button class="sic${personal[x] ? " ex" : ""}" data-souv="${esc(x)}" data-hero="${h.img}" title="${esc(x)}">${ico(x, "◆", "")}</button>`).join("")}</div>
              <div class="gp-label">Реликвии</div>
              <div class="gp-ants">${p.ant.map((a) => `<div class="gp-ant" data-ant="${esc(a)}">${ico(a, "◆", "mini-ico")}<span>${esc(a)}</span></div>`).join("")}</div>
            </div>`).join("")}</div>
          <h2 class="sec">Гайд · связки</h2>
          <div class="card"><ul class="tips">${gd.combos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <h2 class="sec">Гайд · порядок реликвий</h2>
          <div class="card guide-text">${esc(gd.build)}</div>`;
      }

      if (s && s.items.length) {
        html += `<h2 class="sec">Что собирают победители</h2>
          <div class="card" style="padding:6px 12px">${s.items.map(([key, name, share, wr, ev]) => `
            <div class="item-row">
              <img src="${CDN}items/${key}.png" alt="" loading="lazy">
              <div class="item-mid"><div class="item-name">${esc(name)}${ev ? ` <span class="pill red">ивент</span>` : ""}</div><div class="bar"><i style="width:${share}%"></i></div></div>
              <div class="item-end"><b>${Math.round(share)}%</b><span>побед ${pct(wr)}</span></div>
            </div>`).join("")}
          </div>
          <div class="small" style="margin:6px 4px 0">Предметы лавки у ${esc(h.name)}: процент — в какой доле забегов длиннее 30 минут он был собран${s.sample ? ` (выборка: ${num(s.sample)} забегов)` : ""}, «побед» — винрейт с ним. Данные dotacounterpick.com.</div>`;
      }

      const wn = winsOf(h.img).n;
      html += `<h2 class="sec">Реликвии — что берут победители</h2>${takeList(h, "relics")}
        <h2 class="sec">Сувениры — что берут победители</h2>${takeList(h, "souv")}
        <div class="small" style="margin:6px 4px 0">«${wn ? `N/${wn}` : "N"}» — в скольких выигранных забегах на ${esc(h.name)} игрок собрал реликвию или взял сувенир (матчи, которые игроки сами загружают на midwaymadness.org). «Реплеи» — винрейт по разбору ${S.replays || 155} реплеев dotacounterpick.com. Данных пока мало: смотри на число забегов.</div>`;

      if (s && s.partners.length) {
        html += `<h2 class="sec">Лучшие напарники</h2>
          <div class="mates">${s.partners.map(([k, wr, runs]) => {
            const m = heroByImg[k];
            return `<div class="mate" ${m ? `data-go="hero/${m.id}"` : ""}>${img(k, "")}<div>${esc(m ? m.name : k)}<span>${pct(wr)} · ${num(runs)}</span></div></div>`;
          }).join("")}</div>`;
      }

      html += `<h2 class="sec">Как играть</h2>
        <div class="card"><ul class="tips">${h.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <h2 class="sec">Странный обмен — приоритет</h2>
        <div class="card build">${h.exchange.map((e, i) => `<span class="chip">${i + 1}. ${esc(e)}</span>`).join('<span class="arrow">→</span>')}</div>`;
      return html;
    },

    antiques() {
      const cats = ["Все", "Популярные", ...new Set(G.antiques.map((a) => a.cat))];
      const cur = PAGES._antCat || "Все";
      const W = winsOf(null).n || 1;
      let list = G.antiques.filter((a) => cur === "Все" || cur === "Популярные" || a.cat === cur);
      if (cur === "Популярные") list = [...list].sort((a, b) => winCount(null, "relics", b.name) - winCount(null, "relics", a.name));
      const wtag = (name) => { const c = winCount(null, "relics", name); return `<span class="small" style="display:block;font-weight:500">${c ? `у ${Math.round(c / W * 100)}% победителей` : "нет в сборках"}</span>`; };
      return `
        <div class="note" style="margin:0 4px 10px">Собираются из предметов лавки прямо в забеге. Нажми на реликвию — рецепт и статы. «У N% победителей» — доля из ${winsOf(null).n} выигранных забегов, загруженных игроками на midwaymadness.org.</div>
        <div class="filters">${cats.map((c) => `<button class="f ${c === cur ? "on" : ""}" data-antcat="${c}">${c}</button>`).join("")}</div>
        <div class="stack">${list.map((a) => `
          <div class="row" data-ant="${esc(a.name)}">
            ${ico(a.name, "◆", "row-img")}
            <div class="row-main"><div class="row-title">${esc(a.name)}</div><div class="row-sub">${esc(a.cat)} · ${esc(a.short)}</div></div>
            <div class="row-end" style="text-align:right">${num(a.cost)}${wtag(a.name)}</div>
          </div>`).join("")}</div>
        <h2 class="sec">Промежуточные компоненты</h2>
        <div class="stack">${G.components.map((c) => `
          <div class="row" data-ant="${esc(c.name)}">
            ${ico(c.name, "◆", "row-img")}
            <div class="row-main"><div class="row-title">${esc(c.name)}</div><div class="row-sub">→ ${esc(c.into)}</div></div>
            <div class="row-end" style="text-align:right">${num(c.cost)}${wtag(c.name)}</div>
          </div>`).join("")}</div>`;
    },

    souvenirs() {
      const heroes = G.heroes;
      return `
        <div class="hpick" id="sHero">
          <button class="hp-btn on" data-h=""><div class="all">∗</div><span>Все</span></button>
          ${heroes.map((h) => `<button class="hp-btn" data-h="${h.img}">${img(h.img, "")}<span>${esc(h.name)}</span></button>`).join("")}
        </div>
        <div class="filters" id="sType">${[["", "Все"], ["x", "Личные"], ["s", "Общие"], ["p", "Популярные у победителей"]].map(([k, n], i) => `<button class="f ${i ? "" : "on"}" data-t="${k}">${n}</button>`).join("")}
          <span style="width:8px;flex:none"></span>
          ${["Атака", "Способности", "Выживание", "Призыв", "Контроль", "Мобильность", "Экономика"].map((c) => `<button class="f" data-tag="${c}">${c}</button>`).join("")}</div>
        <input class="search" id="sSearch" placeholder="Поиск: сувенир, способность, эффект">
        <div class="small" id="sCount" style="margin:0 4px 8px"></div>
        <div class="stack" id="sList"></div>`;
    },

    bosses() {
      return `<div class="stack">${G.bosses.map((b) => {
        const k = iconKey(b.name);
        return `
        <div class="card boss">
          <div class="boss-art">${k ? `<img src="${iconSrc(k)}" alt="" loading="lazy">` : ""}<div class="ttl"><h3>${esc(b.name)}</h3></div></div>
          <div class="boss-body">
            <div class="boss-meta"><span class="pill ${b.stage === "Финал" ? "red" : "cog"}">${esc(b.stage)}</span><span class="pill">${esc(b.base)}</span><span class="pill">${esc(b.kind)}</span><span class="pill"><span class="hp">♥ ${esc(b.hp)}</span></span></div>
            <ul>${b.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <div class="tip">${esc(b.tip)}</div>
          </div>
        </div>`;
      }).join("")}</div>
        <div class="note" style="margin:12px 4px">На «Арлекине» боссы первых двух этапов на 50% хп могут стать Eldritch. Боссов нельзя оглушить.</div>`;
    },

    enemies() {
      return `<div class="note" style="margin:0 4px 10px">Элитные враги с модификаторами. Узнай их по эффекту над головой.</div>
        <div class="stack">${G.enemies.map((e) => `
          <div class="row static">
            ${ico(e.name, e.icon, "sq-img")}
            <div class="row-main"><div class="row-title">${esc(e.name)}</div><div class="row-sub">${esc(e.text)}</div></div>
          </div>`).join("")}</div>`;
    },

    rules() {
      return `
        <div class="box"><b>Как открыть:</b> ${esc(G.howToOpen)}</div>
        ${G.patch ? `<h2 class="sec">${esc(G.patch.title)}</h2>
        <div class="card" style="padding:12px 16px"><ul class="tips" style="margin:0">${G.patch.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
        <h2 class="sec">Маршрут забега</h2>
        <div class="card note" style="color:var(--text)">${esc(G.route)}</div>
        <h2 class="sec">Правила</h2>
        <div class="stack">${G.rules.map((r) => `
          <div class="row static">${iconKey(r.title) ? ico(r.title, r.icon, "sq-img") : `<div class="row-ico">${r.icon}</div>`}
          <div class="row-main"><div class="row-title">${esc(r.title)}</div><div class="row-sub">${esc(r.text)}</div></div></div>`).join("")}</div>
        <h2 class="sec">Сложности</h2>
        <div class="stack">${G.difficulties.map((d, i) => `
          <div class="row static"><div class="row-ico num">${i + 1}</div>
          <div class="row-main"><div class="row-title">${esc(d.name)} <span class="small">· ${esc(d.en)}</span></div><div class="row-sub">${esc(d.text)}</div></div></div>`).join("")}</div>
        <h2 class="sec">${esc(G.exchange.title)}</h2>
        <div class="card"><div class="note" style="color:var(--text)">${esc(G.exchange.text)}</div>
        <div class="chips" style="margin-top:10px">${G.exchange.branches.map((b) => `<span class="chip">${esc(b)}</span>`).join("")}</div></div>`;
    },

    rewards() {
      return G.achievements.map((g) => `
        <h2 class="sec">${esc(g.group)}</h2>
        <div class="stack">${g.items.map((i) => {
          const k = rewardIcon(i);
          return `<div class="row static"><img class="${k.startsWith("img/") ? "reward-img" : "sq-img"}" src="${iconSrc(k)}" alt="" loading="lazy"><div class="row-main"><div class="row-title" style="font-weight:500">${esc(i)}</div></div></div>`;
        }).join("")}</div>`).join("");
    },

    ch2() {
      const c = G.chapter2;
      return `
        <div class="box"><b>${esc(c.title)}</b><br>${esc(c.text)}</div>
        <h2 class="sec">Новые герои</h2>
        <div class="comp-heroes" style="grid-template-columns:repeat(3,1fr);gap:8px">${c.heroes.map((id) => {
          const h = heroById[id];
          return `<div data-go="hero/${id}">${img(h.img, "")}${esc(h.name)}</div>`;
        }).join("")}</div>
        ${G.patch ? `<h2 class="sec">${esc(G.patch.title)}</h2>
        <div class="card" style="padding:12px 16px"><ul class="tips" style="margin:0">${G.patch.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}`;
    },

  };

  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-antcat]");
    if (f) { PAGES._antCat = f.dataset.antcat; view.innerHTML = banner("antiques") + PAGES.antiques(); }
  });

  // ---------- сувениры: поиск и фильтры ----------
  function allSouvenirs() {
    const names = new Set([...Object.keys(S.souv), ...Object.keys(personal), ...G.sharedSouvenirs.map((s) => s.name)]);
    return [...names].map((name) => {
      const d = S.souv[name] || {};
      const p = personal[name];
      const ex = d.t === "x" || !!p;
      const pools = Object.entries(S.pools).filter(([, l]) => l.some((x) => x[0] === name)).map(([k]) => k);
      const heroKey = p ? p.heroImg : d.hero;
      return {
        name, ex, tags: d.tags || [], text: souvText(name), skill: p ? p.skill : "",
        heroKey, heroName: heroKey ? mmName[heroKey] || "" : "",
        heroes: ex ? [heroKey] : pools, n: pools.length,
      };
    }).sort((a, b) => (a.ex - b.ex) || (b.n - a.n) || a.name.localeCompare(b.name));
  }
  function bindSouvenirs() {
    const all = allSouvenirs();
    let type = "", tag = "", hero = "";
    const q = $("#sSearch");
    function draw() {
      const text = q.value.trim().toLowerCase();
      const wc = (n) => winCount(hero || null, "souv", n);
      const base = type === "p" ? [...all].sort((a, b) => wc(b.name) - wc(a.name)) : hero ? [...all].sort((a, b) => b.ex - a.ex) : all;
      const list = base.filter((s) =>
        (!type || type === "p" || (type === "x" ? s.ex : !s.ex)) &&
        (!tag || s.tags.includes(tag)) &&
        (!hero || s.heroes.includes(hero)) &&
        (!text || (s.name + " " + s.skill + " " + s.text + " " + s.heroName).toLowerCase().includes(text)));
      $("#sCount").textContent = `${list.length} сувенир(ов)` + (hero ? ` · доступны ${mmName[hero]}` : "") + ` · справа — в скольких из ${winsOf(hero || null).n} выигранных забегов его взяли`;
      $("#sList").innerHTML = list.length ? list.slice(0, 200).map((s) => `
        <div class="row" data-souv="${esc(s.name)}" ${hero ? `data-hero="${hero}"` : ""}>
          ${ico(s.name, "◆", "souv-img round")}
          <div class="row-main">
            <div class="row-title">${esc(s.name)}</div>
            <div class="souv-skill">${s.ex ? `Личный · ${esc(s.heroName)}${s.skill ? " · " + esc(s.skill) : ""}` : `Общий · ${s.tags.slice(0, 2).map(esc).join(", ")}`}</div>
            <div class="row-sub">${esc(s.text)}</div>
          </div>
          <div class="row-end" style="text-align:right" title="В скольких выигранных забегах взяли">${wc(s.name)}<span class="small" style="display:block;font-weight:500">побед. сборок</span></div>
        </div>`).join("") : `<div class="empty">Ничего не найдено</div>`;
    }
    q.oninput = draw;
    $("#sHero").onclick = (e) => {
      const b = e.target.closest(".hp-btn"); if (!b) return;
      hero = b.dataset.h;
      document.querySelectorAll("#sHero .hp-btn").forEach((x) => x.classList.toggle("on", x === b));
      draw();
    };
    $("#sType").onclick = (e) => {
      const b = e.target.closest(".f"); if (!b) return;
      if (b.dataset.t !== undefined) {
        type = b.dataset.t;
        document.querySelectorAll("#sType [data-t]").forEach((x) => x.classList.toggle("on", x === b));
      } else {
        tag = tag === b.dataset.tag ? "" : b.dataset.tag;
        document.querySelectorAll("#sType [data-tag]").forEach((x) => x.classList.toggle("on", x.dataset.tag === tag));
      }
      draw();
    };
    draw();
  }

  window.addEventListener("hashchange", route);
  route();
})();

// Telegram держит страницу в кэше: если на сайте уже новая сборка — перезагружаемся на неё.
(function checkFresh() {
  const mine = ((document.querySelector('script[src*="app.js"]') || {}).src || "").match(/v=([\w.-]+)/);
  if (!mine) return;
  fetch("index.html?t=" + Date.now(), { cache: "no-store" })
    .then((r) => r.text())
    .then((t) => {
      const live = t.match(/app\.js\?v=([\w.-]+)/);
      if (!live || live[1] === mine[1]) return;
      const key = "reloaded-" + live[1];
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      location.replace(location.pathname + "?v=" + live[1] + location.hash);
    })
    .catch(() => {});
})();
