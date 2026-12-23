/* data.js(내용) + map.js(노선 설정)로 노선도를 그립니다. */
(() => {
  const data = SITE_DATA;
  const $ = (id) => document.getElementById(id);
  const projects = [...data.projects, ...data.sideProjects];
  const findProject = (id) => projects.find((p) => p.id === id);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = matchMedia("(hover: hover)");
  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  function svg(tag, attrs = {}, ...children) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  const image = (src, alt, className) => el("img", { class: className, src, alt });
  const list = (items) => el("ul", {}, ...items.map((t) => el("li", {}, t)));
  const meta = (p) => [p.period, p.type].filter(Boolean).join(" · ");
  const chips = (items) => el("ul", { class: "chips" }, ...items.map((t) => el("li", {}, t)));
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, reduceMotion.matches ? 0 : ms));
  const githubLinks = (label) => data.profile.github
    ? [el("a", { class: "gh", href: data.profile.github, target: "_blank", rel: "noopener noreferrer" }, label)]
    : [];
  const linkedinLinks = () => data.profile.linkedin
    ? [el("a", { href: data.profile.linkedin, target: "_blank", rel: "noopener noreferrer" }, "LinkedIn")]
    : [];

  /* ---------- 노선 만들기 ---------- */
  const lines = METRO.lines
    .map((cfg, i) => {
      const project = findProject(cfg.project);
      const flow = data.flow.find((f) => f.project === cfg.project);
      return {
        ...cfg,
        no: i + 1,
        id: cfg.project,
        project,
        name: cfg.name || `${flow ? flow.title : project?.short}선`,
        skills: data.skills.used.filter((s) => s.projects.includes(cfg.project)).map((s) => s.name),
      };
    })
    .filter((l) => l.project);
  const lineOf = (projectId) => lines.find((l) => l.id === projectId);
  const tone = (line) => `--accent:${line.color};--strong:${line.strong}`;
  const isGameLine = (line) => line.id === METRO.game.project;

  /* ---------- 지도 좌표 ---------- */
  const G = { w: 1200, x0: 60, xp: 620, step: 150, top: 100, gap: 130, tx: 984, branchEnd: 780 };
  G.h = G.top + (lines.length - 1) * G.gap + 90;
  lines.forEach((l, i) => { l.y = G.top + i * G.gap; });
  const trunk = lines.filter((l) => !l.branch);
  trunk.forEach((l, j) => { l.offset = (j - (trunk.length - 1) / 2) * 14; });
  G.ty = trunk.length ? trunk[Math.floor(trunk.length / 2)].y : G.top;

  lines.forEach((l) => {
    const n = l.skills.length;
    l.stations = [
      ...l.skills.map((name, k) => ({ kind: "skill", name, x: G.xp - G.step * (n - k) })),
      { kind: "project", name: l.project.short, x: G.xp },
    ];
    if (l.branch) {
      l.d = `M${G.x0} ${l.y} H${G.branchEnd}`;
      return;
    }
    const dy = G.ty + l.offset - l.y;
    const d = Math.abs(dy);
    // 바깥 노선일수록 조금 늦게 꺾어 비스듬한 구간이 겹치지 않게 합니다.
    const x1 = G.tx - 60 - d + Math.abs(l.offset) * 0.42;
    l.d = d < 1
      ? `M${G.x0} ${l.y} H${G.tx}`
      : `M${G.x0} ${l.y} H${x1} L${x1 + d} ${l.y + Math.sign(dy) * d} H${G.tx}`;
  });

  /* ---------- 주소(해시): #all, #wind, #contact ---------- */
  let currentView = "map";
  const setHash = (value) => history.replaceState(null, "", value ? `#${value}` : location.pathname + location.search);
  const viewHash = () => (currentView === "all" ? "all" : "");
  const shareLink = (value) => `${location.href.split("#")[0]}#${value}`;

  /* ---------- 상세 내용 ---------- */
  const linkRow = (links) => links.length
    ? [
        el("div", { class: "links" }, ...links.map((l) =>
          el("a", { class: "btn btn-light", href: l.url, target: "_blank", rel: "noopener noreferrer" }, `${l.label} ↗`))),
        ...links.filter((l) => l.note).map((l) => el("p", { class: "note" }, `${l.label}: ${l.note}`)),
      ]
    : [];

  function detail(project) {
    return [
      el("p", { class: "meta" }, meta(project)),
      el("p", { class: "summary" }, project.summary),
      chips(project.tags),
      ...linkRow(project.links),
      el("section", { class: "block" }, el("h3", {}, "내가 한 일"), list(project.role)),
      ...(project.steps ? [el("section", { class: "block" },
        el("h3", {}, project.stepsTitle),
        el("ol", { class: "mini-flow" }, ...project.steps.map((s) =>
          el("li", {}, el("strong", {}, s.title), el("span", {}, s.note)))),
      )] : []),
      ...project.sections.map((s) => el("section", { class: "block" }, el("h3", {}, s.heading), list(s.items))),
      ...project.images.map((img) =>
        el("figure", {}, image(img.src, img.caption), el("figcaption", {}, img.caption))),
    ];
  }

  const panel = $("panel");
  const game = $("game");
  const syncScrollLock = () => document.body.classList.toggle("modal-open", panel.open || game.open);
  let panelHash = "";

  function showPanel({ pill, title, style, nodes, hash }) {
    hideTip();
    $("panel-pill").textContent = pill;
    $("panel-title").textContent = title;
    panel.setAttribute("style", style);
    $("panel-body").replaceChildren(...nodes);
    panelHash = hash;
    if (!panel.open) panel.showModal();
    setHash(hash);
    $("panel-body").scrollTop = 0;
    syncScrollLock();
  }

  function openProject(project, skill) {
    const line = lineOf(project.id);
    showPanel({
      pill: line ? `${line.no}  ${line.name}` : "프로젝트",
      title: project.title,
      style: line ? tone(line) : "--strong:#2b3548",
      hash: project.id,
      nodes: [
        ...(skill ? [el("p", { class: "skill-note" }, el("strong", {}, skill), "는 이 프로젝트에서 사용한 기술이에요.")] : []),
        ...detail(project),
      ],
    });
  }

  /* 안내 문구 (이메일·링크 복사) */
  let toastTimer;
  function toast(message) {
    $("copy-toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $("copy-toast").textContent = ""; }, 4000);
  }

  async function copyText(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      // 브라우저가 복사를 막으면 직접 복사할 수 있게 보여줍니다.
      toast(`복사하지 못했어요. 직접 복사해 주세요: ${text}`);
    }
  }
  const copyEmail = () => copyText(data.profile.email, `${data.profile.email} 복사했어요`);

  /* 종착역: 연락처 */
  function openTerminal() {
    const me = data.profile;
    const copy = el("button", { type: "button", class: "btn btn-light" }, "이메일 복사");
    copy.addEventListener("click", copyEmail);
    const all = el("button", { type: "button", class: "btn" }, "전체 보기로 한눈에");
    all.addEventListener("click", () => { panel.close(); changeView("all"); });
    showPanel({
      pill: "종착역",
      title: `${METRO.terminal.name} · 연락하기`,
      style: "--strong:#2b3548",
      hash: "contact",
      nodes: [
        el("p", { class: "summary" }, `${me.headline} — ${me.intro}`),
        el("dl", { class: "contact-card" },
          el("div", {}, el("dt", {}, "Email"), el("dd", {}, el("a", { href: `mailto:${me.email}` }, me.email))),
          ...(me.phone ? [el("div", {}, el("dt", {}, "Phone"), el("dd", {}, me.phone))] : []),
          ...(me.github ? [el("div", {}, el("dt", {}, "GitHub"), el("dd", {}, ...githubLinks(me.github.replace(/^https?:\/\//, ""))))] : []),
          ...(me.linkedin ? [el("div", {}, el("dt", {}, "LinkedIn"), el("dd", {}, ...linkedinLinks()))] : []),
        ),
        el("div", { class: "links" }, copy, all),
        el("section", { class: "block" },
          el("h3", {}, "탑승한 노선"),
          el("ul", {}, ...lines.map((l) => el("li", {}, `${l.no}호선 ${l.name} — ${l.project.short}`))),
        ),
      ],
    });
  }

  $("panel-link").addEventListener("click", () => {
    if (panelHash) copyText(shareLink(panelHash), "이 화면의 링크를 복사했어요");
  });

  /* ---------- 열차 ---------- */
  let trainLayer;
  let moving = false;

  function runTrain(line, toLength) {
    if (reduceMotion.matches || !line.path) return Promise.resolve();
    const total = line.path.getTotalLength();
    const target = Math.min(toLength, total);
    const train = svg("g", { class: "train", style: `--c:${line.color}` },
      svg("rect", { x: -24, y: -11, width: 48, height: 22, rx: 10 }),
      svg("rect", { class: "glass", x: -15, y: -5, width: 8, height: 8, rx: 2 }),
      svg("rect", { class: "glass", x: -3, y: -5, width: 8, height: 8, rx: 2 }),
      svg("rect", { class: "glass", x: 9, y: -5, width: 8, height: 8, rx: 2 }),
    );
    const place = (len) => {
      const p = line.path.getPointAtLength(len);
      const q = line.path.getPointAtLength(Math.min(len + 2, total));
      const angle = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      train.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
    };
    place(0);
    trainLayer.append(train);
    const duration = Math.max(450, Math.min(1500, target * 1.5));
    return new Promise((resolve) => {
      const start = performance.now();
      const frame = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        place(target * eased);
        if (t < 1) return requestAnimationFrame(frame);
        setTimeout(() => train.remove(), 350);
        resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  // 역을 누르면 열차가 그 역까지 달려간 뒤 상세 내용이 열립니다.
  async function goTo(line, station) {
    if (moving) return;
    moving = true;
    hideTip();
    try { await runTrain(line, station.x - G.x0); } finally { moving = false; }
    if (isGameLine(line) && station.kind === "project") openGame(line.project);
    else openProject(line.project, station.kind === "skill" ? station.name : null);
  }

  /* ---------- 노선 강조 (마우스를 올리거나 노선을 선택) ---------- */
  let hoverLine = null;
  let pinnedLine = null;
  let svgRoot;

  function applyFocus() {
    const focus = hoverLine || pinnedLine;
    if (svgRoot) {
      if (focus) svgRoot.dataset.focus = focus; else delete svgRoot.dataset.focus;
      for (const node of svgRoot.querySelectorAll("[data-line]")) {
        node.classList.toggle("dim", Boolean(focus) && node.dataset.line !== focus);
      }
    }
    // 좁은 화면의 목록은 선택한 노선만 또렷하게 보여줍니다.
    for (const route of document.querySelectorAll(".route")) {
      route.classList.toggle("dim", Boolean(pinnedLine) && route.dataset.line !== pinnedLine);
    }
  }

  function renderLineCard() {
    const box = $("line-card");
    const line = lines.find((l) => l.id === pinnedLine);
    if (!line) { box.hidden = true; box.replaceChildren(); return; }
    const project = line.project;
    const go = el("button", { type: "button", class: "btn" }, isGameLine(line) ? "▶ 게임 열기" : "이 노선 자세히 보기");
    go.addEventListener("click", () => goTo(line, line.stations[line.stations.length - 1]));
    box.style.cssText = tone(line);
    box.replaceChildren(
      el("div", { class: "line-card-thumb" }, image(project.thumbnail, "")),
      el("div", { class: "line-card-body" },
        el("p", { class: "line-pill" }, el("span", { class: "pill-no" }, String(line.no)), line.name),
        el("h3", {}, project.title),
        el("p", { class: "meta" }, meta(project)),
        el("p", { class: "summary" }, project.summary),
        ...(line.skills.length ? [el("p", { class: "line-tools" }, el("span", {}, "사용한 기술"), ...line.skills.map((s) => el("b", {}, s)))] : []),
        el("div", { class: "links" }, go),
      ),
    );
    box.hidden = false;
  }

  function selectLine(id) {
    pinnedLine = pinnedLine === id ? null : id;
    for (const button of $("line-filter").children) {
      button.setAttribute("aria-pressed", String((button.dataset.line || "") === (pinnedLine || "")));
    }
    applyFocus();
    renderLineCard();
  }

  function renderFilter() {
    const all = el("button", { type: "button", class: "chip", "data-line": "", "aria-pressed": "true" }, "전체");
    all.addEventListener("click", () => { if (pinnedLine) selectLine(pinnedLine); });
    const buttons = lines.map((line) => {
      const b = el("button", { type: "button", class: "chip", "data-line": line.id, "aria-pressed": "false", style: tone(line) },
        el("span", { class: "chip-dot", "aria-hidden": "true" }), `${line.no} ${line.name}`);
      b.addEventListener("click", () => selectLine(line.id));
      return b;
    });
    $("line-filter").append(all, ...buttons);
  }

  /* ---------- 역에 마우스를 올렸을 때 미리보기 ---------- */
  const tip = $("tip");

  function hideTip() { tip.hidden = true; }

  function showTip(target, content) {
    if (!canHover.matches || panel.open || game.open) return;
    tip.replaceChildren(...content);
    tip.hidden = false;
    const card = $("map-card").getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    let left = rect.left + rect.width / 2 - card.left - w / 2;
    left = Math.max(12, Math.min(left, card.width - w - 12));
    let top = rect.top - card.top - h - 8;
    if (top < 60) top = rect.bottom - card.top + 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  function stationTip(line, st) {
    const project = line.project;
    if (st.kind === "skill") {
      return [
        el("p", { class: "tip-kicker" }, `${line.no} ${line.name} · 기술`),
        el("strong", { class: "tip-title" }, st.name),
        el("p", { class: "tip-text" }, `${project.short}에서 사용했어요.`),
        el("p", { class: "tip-hint" }, "누르면 열차가 그 프로젝트로 달려가요"),
      ];
    }
    return [
      el("div", { class: "tip-head" },
        el("span", { class: "tip-thumb" }, image(project.thumbnail, "")),
        el("div", {},
          el("p", { class: "tip-kicker" }, `${line.no} ${line.name} · 프로젝트`),
          el("strong", { class: "tip-title" }, project.short),
        ),
      ),
      el("p", { class: "tip-text" }, project.summary),
      chips(project.tags.slice(0, 3)),
      el("p", { class: "tip-hint" }, isGameLine(line) ? "누르면 게임이 바로 열려요" : "누르면 열차가 출발해요"),
    ];
  }

  /* ---------- 노선도 (넓은 화면) ---------- */
  const terminalNode = { el: null };
  const stationRows = [];   // 노선별 역 요소 (방향키 이동용)

  function renderMap() {
    svgRoot = svg("svg", { class: "metro-svg", viewBox: `0 0 ${G.w} ${G.h}`, role: "group", "aria-label": "노선도" });
    const root = svgRoot;

    const lineGroups = lines.map((line) => {
      const path = svg("path", { class: "track", d: line.d, stroke: line.color, pathLength: "1", style: `--glow:color-mix(in srgb, ${line.color} 55%, transparent)` });
      line.path = path;
      const pill = svg("g", { class: "pill", "data-line": line.id },
        svg("rect", { x: G.x0 - 22, y: line.y - 54, width: 148, height: 30, rx: 15, fill: line.color }),
        svg("circle", { cx: G.x0 - 7, cy: line.y - 39, r: 11, fill: "#080b11" }),
        svg("text", { class: "pill-no", x: G.x0 - 7, y: line.y - 34, style: `fill:${line.color}` }, String(line.no)),
        svg("text", { class: "pill-name", x: G.x0 + 14, y: line.y - 33 }, line.name),
      );
      pill.addEventListener("click", () => selectLine(line.id));
      return svg("g", { class: "line-group", "data-line": line.id },
        svg("path", { class: "track-halo", d: line.d }), path,
        svg("circle", { cx: G.x0, cy: line.y, r: 9, fill: line.color }),
        pill,
      );
    });

    stationRows.length = 0;
    let order = 0;
    const stations = lines.flatMap((line) => {
      const row = [];
      stationRows.push({ line, els: row });
      return line.stations.map((st) => {
        const isProject = st.kind === "project";
        const isGame = isGameLine(line) && isProject;
        const label = isProject
          ? `${line.project.short}, ${line.name}의 프로젝트 역. 누르면 ${isGame ? "게임이 열려요" : "자세한 내용이 열려요"}`
          : `${st.name}, ${line.project.short}에 사용한 기술. 누르면 프로젝트 내용이 열려요`;
        const g = svg("g", {
          class: `station ${st.kind}`, "data-line": line.id, transform: `translate(${st.x} ${line.y})`,
          role: "button", tabindex: "0", "aria-label": label, style: `--accent:${line.color};--strong:${line.strong};--i:${order++}`,
        },
          svg("circle", { class: "hit", r: 34 }),
          svg("circle", { class: "focus-ring", r: isProject ? 32 : 24 }),
          svg("circle", { class: "dot", r: isProject ? 20 : 11 }),
          ...(isProject ? [svg("circle", { class: "core", r: 7 })] : []),
          svg("text", { class: isProject ? "st-title" : "st-name", y: isProject ? 50 : 36 }, isProject ? line.project.short : st.name),
          svg("text", { class: "st-sub", y: isProject ? 70 : 53 },
            isProject ? (isGame ? "▶ 지금 플레이" : (line.project.period || line.project.type)) : "기술"),
        );
        g.station = st;
        row.push(g);
        const activate = () => goTo(line, st);
        g.addEventListener("click", activate);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
          else if (e.key.startsWith("Arrow")) { e.preventDefault(); moveFocus(g, e.key); }
        });
        const enter = () => { hoverLine = line.id; applyFocus(); showTip(g, stationTip(line, st)); };
        const leave = () => { hoverLine = null; applyFocus(); hideTip(); };
        g.addEventListener("pointerenter", enter);
        g.addEventListener("pointerleave", leave);
        g.addEventListener("focus", enter);
        g.addEventListener("blur", leave);
        return g;
      });
    });

    // 종착역
    const term = svg("g", {
      class: "station terminal", transform: `translate(${G.tx} ${G.ty})`, role: "button", tabindex: "0",
      "aria-label": `${METRO.terminal.name}, ${METRO.terminal.sub}. 누르면 연락처가 열려요`,
    },
      svg("rect", { class: "hit", x: -14, y: -52, width: 100, height: 160, fill: "transparent" }),
      svg("rect", { class: "focus-ring", x: -10, y: -48, width: 72, height: 96, rx: 36 }),
      svg("rect", { class: "capsule", x: 0, y: -38, width: 52, height: 76, rx: 26 }),
      svg("text", { class: "st-title term-title", x: 26, y: 68 }, METRO.terminal.name),
      svg("text", { class: "st-sub term-sub", x: 26, y: 88 }, METRO.terminal.sub),
    );
    term.addEventListener("click", openTerminal);
    term.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTerminal(); }
      else if (e.key.startsWith("Arrow")) { e.preventDefault(); moveFocus(term, e.key); }
    });
    const termEnter = () => showTip(term, [
      el("p", { class: "tip-kicker" }, "종착역"),
      el("strong", { class: "tip-title" }, METRO.terminal.name),
      el("p", { class: "tip-text" }, `${data.profile.headline} — ${data.profile.intro}`),
      el("p", { class: "tip-hint" }, "누르면 연락처가 열려요"),
    ]);
    term.addEventListener("pointerenter", termEnter);
    term.addEventListener("pointerleave", hideTip);
    term.addEventListener("focus", termEnter);
    term.addEventListener("blur", hideTip);
    terminalNode.el = term;

    trainLayer = svg("g", { class: "trains", "aria-hidden": "true" });
    root.append(...lineGroups, term, ...stations, trainLayer);
    $("metro-map").append(root);

    // 노선이 그려지고 역이 차례로 나타나는 첫 등장 연출
    // 화면이 아직 그려지지 않아도(백그라운드 탭 등) 반드시 시작되도록 타이머를 씁니다.
    void root.getBoundingClientRect();
    setTimeout(() => root.classList.add("ready"), 60);
    setTimeout(() => root.classList.add("settled"), reduceMotion.matches ? 60 : 2100);
  }

  // 방향키로 가까운 역으로 포커스를 옮깁니다.
  function moveFocus(from, key) {
    const rows = stationRows.map((r) => r.els);
    const mid = Math.max(0, trunk.length ? lines.indexOf(trunk[Math.floor(trunk.length / 2)]) : 0);
    let next = null;
    if (from === terminalNode.el) {
      if (key === "ArrowLeft") next = rows[mid]?.at(-1);
      else if (key === "ArrowUp") next = rows[0]?.at(-1);
      else if (key === "ArrowDown") next = rows[Math.max(0, trunk.length - 1)]?.at(-1);
    } else {
      const r = rows.findIndex((row) => row.includes(from));
      const k = rows[r].indexOf(from);
      if (key === "ArrowLeft") next = rows[r][k - 1];
      else if (key === "ArrowRight") next = rows[r][k + 1] || (lines[r].branch ? null : terminalNode.el);
      else if (key === "ArrowUp" || key === "ArrowDown") {
        const row = rows[r + (key === "ArrowUp" ? -1 : 1)];
        if (row) next = row.reduce((best, g) => (Math.abs(g.station.x - from.station.x) < Math.abs(best.station.x - from.station.x) ? g : best));
      }
    }
    next?.focus();
  }

  /* ---------- 노선도 (좁은 화면: 세로 목록) ---------- */
  function renderList() {
    const cards = lines.map((line) => {
      const project = el("button", { type: "button", class: "rail-project", "aria-haspopup": "dialog" },
        el("span", { class: "rail-thumb" }, image(line.project.thumbnail, "")),
        el("span", { class: "rail-text" },
          el("strong", {}, line.project.short),
          el("small", {}, isGameLine(line) ? "▶ 지금 플레이" : (line.project.period || line.project.type)),
        ),
      );
      project.addEventListener("click", () => (isGameLine(line) ? openGame(line.project) : openProject(line.project)));
      const skills = line.skills.map((name) => {
        const b = el("button", { type: "button", class: "rail-skill" }, name);
        b.addEventListener("click", () => openProject(line.project, name));
        return el("li", { class: "is-skill" }, b);
      });
      return el("article", { class: "route", "data-line": line.id, style: tone(line) },
        el("p", { class: "line-pill" }, el("span", { class: "pill-no" }, String(line.no)), line.name),
        el("ol", { class: "rail" }, ...skills, el("li", { class: "is-project" }, project)),
      );
    });

    const end = el("button", { type: "button", class: "route-terminal" },
      el("strong", {}, METRO.terminal.name), el("span", {}, METRO.terminal.sub));
    end.addEventListener("click", openTerminal);
    $("metro-list").append(...cards, end);
  }

  /* ---------- ▶ 전 노선 운행 ---------- */
  const runButton = $("run-all");
  let running = false;

  async function runAll() {
    if (running) return;
    running = true;
    runButton.disabled = true;
    runButton.textContent = "운행 중…";
    $("run-note").textContent = "열차가 출발했어요.";
    await Promise.all(lines.map(async (line, i) => {
      await pause(i * 220);
      await runTrain(line, line.path.getTotalLength());
    }));
    terminalNode.el.classList.remove("arrived");
    void terminalNode.el.getBoundingClientRect();
    terminalNode.el.classList.add("arrived");
    $("run-note").textContent = "모든 노선이 종착역 AI Agent에 도착했어요. 역을 눌러 자세히 보세요.";
    runButton.disabled = false;
    runButton.textContent = "↻ 다시 운행";
    running = false;
  }

  /* ---------- 시간표 (Journey) ---------- */
  function renderBoard() {
    $("board-list").append(...data.journey.map((item) =>
      el("li", {},
        el("span", { class: "when" }, item.period),
        el("span", { class: "what" },
          el("strong", {}, item.title),
          el("em", { class: "tag" }, item.tag),
          ...(item.details.length ? [el("small", {}, item.details.join(" · "))] : []),
        ),
      )));
  }

  /* ---------- 게임 창 ---------- */
  const stage = $("game-stage");
  let offset = { x: 0, y: 0 };
  let gameProject = null;

  function moveWindow(x, y) {
    offset = { x, y };
    game.style.translate = `${x}px ${y}px`;
  }

  function loadGame(tab) {
    for (const button of $("game-tabs").children) {
      button.setAttribute("aria-pressed", String(button.textContent === tab.label));
    }
    $("game-open").href = tab.url;
    // index.html을 더블클릭해서 열면 게임 코드가 실행되지 않습니다.
    if (location.protocol === "file:") {
      stage.replaceChildren(el("div", { class: "stage-message" },
        el("p", {}, "파일을 직접 열면 게임이 실행되지 않아요."),
        el("p", {}, "이 폴더의 preview.bat을 더블클릭해서 열어주세요."),
      ));
      return;
    }
    const frame = el("iframe", { src: tab.url, title: tab.label, allow: "autoplay; fullscreen" });
    frame.addEventListener("load", () => frame.focus());
    stage.replaceChildren(frame);
  }

  function openGame(project) {
    hideTip();
    gameProject = project;
    $("game-title").textContent = project.title;
    moveWindow(0, 0);
    if (!game.open) game.showModal();
    setHash(project.id);
    syncScrollLock();
    loadGame(METRO.game.tabs[0]);
  }

  $("game-tabs").append(...METRO.game.tabs.map((tab) => {
    const button = el("button", { type: "button", "aria-pressed": "false" }, tab.label);
    button.addEventListener("click", () => loadGame(tab));
    return button;
  }));

  $("game-info").addEventListener("click", () => {
    game.close();
    openProject(gameProject);
  });

  $("game-max").addEventListener("click", () => {
    const max = game.classList.toggle("maximized");
    $("game-max").setAttribute("aria-pressed", String(max));
    $("game-max").textContent = max ? "작게" : "크게";
    moveWindow(0, 0);
  });

  // 제목 줄을 끌어서 창 옮기기 (넓은 화면)
  $("game-bar").addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a") || game.classList.contains("maximized")) return;
    if (matchMedia("(max-width: 700px)").matches) return;
    const origin = { x: event.clientX - offset.x, y: event.clientY - offset.y };
    const rect = game.getBoundingClientRect();
    const base = { left: rect.left - offset.x, top: rect.top - offset.y };
    const bar = event.currentTarget;
    bar.setPointerCapture(event.pointerId);
    const move = (e) => {
      const x = Math.min(Math.max(e.clientX - origin.x, 120 - rect.width - base.left), innerWidth - 120 - base.left);
      const y = Math.min(Math.max(e.clientY - origin.y, -base.top), innerHeight - 48 - base.top);
      moveWindow(x, y);
    };
    const stop = () => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("lostpointercapture", stop);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("lostpointercapture", stop);
  });

  // 닫는 이벤트는 조금 늦게 도착하므로, 그 사이 새로 열렸다면 내용을 지우지 않습니다.
  game.addEventListener("close", () => {
    if (!game.open) {
      stage.replaceChildren();   // 게임과 소리를 완전히 종료
      if (!panel.open) setHash(viewHash());
    }
    syncScrollLock();
  });
  panel.addEventListener("close", () => {
    if (!panel.open) {
      $("panel-body").replaceChildren();
      panelHash = "";
      if (!game.open) setHash(viewHash());
    }
    syncScrollLock();
  });
  for (const dialog of [panel, game]) {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  }
  let pressedOutside = false;
  panel.addEventListener("pointerdown", (e) => { pressedOutside = e.target === panel; });
  panel.addEventListener("click", (e) => { if (pressedOutside && e.target === panel) panel.close(); });

  /* ---------- 전체 보기 ---------- */
  function renderAll() {
    const me = data.profile;
    const card = (project) => {
      const line = lineOf(project.id);
      const isGame = project.id === METRO.game.project;
      const play = el("button", { type: "button", class: "btn" }, "▶ 게임 열기");
      play.addEventListener("click", () => openGame(project));
      const more = el("button", { type: "button", class: "btn btn-light" }, "자세히 보기");
      more.addEventListener("click", () => openProject(project));
      return el("article", { class: "summary-card", style: line ? tone(line) : "" },
        el("p", { class: "line-pill" }, line ? `${line.no}  ${line.name}` : "프로젝트"),
        el("p", { class: "meta" }, meta(project)),
        el("h3", {}, project.title),
        el("p", { class: "summary" }, project.summary),
        list(project.role),
        chips(project.tags),
        el("div", { class: "links" }, ...(isGame ? [play] : []), more,
          ...project.links.filter(() => !isGame).map((l) =>
            el("a", { class: "btn btn-light", href: l.url, target: "_blank", rel: "noopener noreferrer" }, `${l.label} ↗`))),
        ...project.links.filter((l) => l.note && !isGame).map((l) => el("p", { class: "note" }, `${l.label}: ${l.note}`)),
      );
    };

    const print = el("button", { type: "button", class: "btn btn-light print-btn" }, "인쇄 / PDF로 저장");
    print.addEventListener("click", () => window.print());

    $("all-view").append(
      el("header", { class: "all-head" },
        image(me.image, "", "avatar"),
        el("div", {},
          el("h1", {}, `${me.name} · ${me.role}`),
          el("p", {}, `${me.headline} — ${me.intro}`),
          el("div", { class: "contact-links" },
            el("a", { href: `mailto:${me.email}` }, me.email),
            ...(me.phone ? [el("span", {}, me.phone)] : []),
            ...githubLinks("github.com/" + (me.github || "").split("/").filter(Boolean).pop()),
            ...linkedinLinks(),
          ),
        ),
        print,
      ),
      el("h2", {}, "Skills"),
      el("ul", { class: "all-skills" }, ...data.skills.used.map((s) => {
        const line = lineOf(s.projects[0]);
        return el("li", { style: line ? tone(line) : "" }, el("strong", {}, s.name),
          el("span", {}, s.projects.map((id) => findProject(id)?.short).filter(Boolean).join(", ")));
      })),
      el("p", { class: "learned" }, `학습한 기술 · ${data.skills.learned.join(" · ")}`),
      el("h2", {}, "Projects"),
      el("div", { class: "summary-grid" }, ...projects.map(card)),
      ...(data.moreProjects?.length ? [
        el("h2", {}, "More Projects"),
        el("div", { class: "more-grid" }, ...data.moreProjects.map((p) =>
          el("article", { class: "more-card" },
            el("h3", {}, p.title),
            el("p", { class: "summary" }, p.summary),
            ...(p.note ? [el("p", { class: "note" }, p.note)] : []),
            el("p", { class: "more-tags" }, p.tags.join(" · ")),
            el("p", { class: "more-links" }, ...p.links.map((l) =>
              el("a", { href: l.url, target: "_blank", rel: "noopener noreferrer", "aria-label": `${p.title} ${l.label}` }, `${l.label} ↗`))),
          ))),
      ] : []),
      el("h2", {}, "Journey"),
      el("ol", { class: "all-journey" }, ...data.journey.map((item) =>
        el("li", {},
          el("p", { class: "period" }, item.period),
          el("div", {},
            el("h3", {}, item.title, el("span", { class: "badge" }, item.tag)),
            ...(item.details.length ? [list(item.details)] : []),
          ),
        ))),
    );
  }

  function setView(view) {
    currentView = view;
    const all = view === "all";
    document.body.dataset.view = view;
    $("all-view").hidden = !all;
    $("map-view").hidden = all;
    for (const button of document.querySelectorAll("[data-view-button]")) {
      button.setAttribute("aria-pressed", String(button.dataset.viewButton === view));
    }
  }

  function changeView(view) {
    setView(view);
    setHash(viewHash());   // 주소에 #all을 남겨 '전체 보기' 링크를 바로 공유할 수 있게 합니다.
    scrollTo({ top: 0, behavior: "auto" });
  }

  for (const button of document.querySelectorAll("[data-view-button]")) {
    button.addEventListener("click", () => changeView(button.dataset.viewButton));
  }
  $("copy-mail").addEventListener("click", copyEmail);

  // 인쇄할 때는 항상 '전체 보기'(밝은 인쇄용 스타일)로 바꿔서 보냅니다.
  let viewBeforePrint = null;
  addEventListener("beforeprint", () => { viewBeforePrint = currentView; setView("all"); });
  addEventListener("afterprint", () => { if (viewBeforePrint) setView(viewBeforePrint); viewBeforePrint = null; });

  /* ---------- 주소로 바로 열기: #all, #프로젝트id, #contact ---------- */
  function openFromHash() {
    const key = location.hash.slice(1);
    if (key === "all") { setView("all"); return; }
    if (key === "contact") { openTerminal(); return; }
    const project = findProject(key);
    if (!project) return;
    if (project.id === METRO.game.project) openGame(project); else openProject(project);
  }

  addEventListener("hashchange", () => {
    const key = location.hash.slice(1);
    if (panel.open || game.open) {
      if (key === panelHash || (game.open && key === METRO.game.project)) return;
      panel.close(); game.close();
    }
    if (!key) { setView("map"); return; }
    setView(key === "all" ? "all" : "map");
    openFromHash();
  });

  /* ---------- 시작 ---------- */
  const me = data.profile;
  $("brand-name").textContent = me.name;
  $("eyebrow").textContent = `${me.name} · ${me.role}`;
  $("headline").textContent = me.headline;
  $("intro").textContent = me.intro;
  $("ticket-avatar").src = me.image;
  $("ticket-name").textContent = me.name;
  $("ticket-role").textContent = me.role;
  $("foot-mail").href = `mailto:${me.email}`;
  $("foot-mail").textContent = me.phone ? `${me.email} · ${me.phone}` : me.email;
  $("copyright").textContent = data.footer;
  if (data.skills.learned.length) $("learned").textContent = `그 외 학습한 기술 · ${data.skills.learned.join(" · ")}`;
  if (me.github) {
    for (const link of [$("top-github"), $("foot-github")]) {
      link.href = me.github;
      link.hidden = false;
    }
  }
  if (me.linkedin) {
    $("foot-linkedin").href = me.linkedin;
    $("foot-linkedin").hidden = false;
  }
  renderFilter();
  renderMap();
  renderList();
  renderBoard();
  renderAll();
  runButton.addEventListener("click", runAll);
  setView("map");
  openFromHash();
})();
