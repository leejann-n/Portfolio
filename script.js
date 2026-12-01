/* data.js(내용) + workflow.js(v2 설정)를 워크플로 화면으로 그립니다. */
(() => {
  const data = SITE_DATA;
  const $ = (id) => document.getElementById(id);
  const projects = [...data.projects, ...data.sideProjects];
  const findProject = (id) => projects.find((p) => p.id === id);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  const image = (src, alt, className) => el("img", { class: className, src, alt });
  const list = (items) => el("ul", {}, ...items.map((t) => el("li", {}, t)));
  const meta = (p) => [p.period, p.type].filter(Boolean).join(" · ");
  const chips = (items, className = "chips") => el("ul", { class: className }, ...items.map((t) => el("li", {}, t)));
  const skillsOf = (id) => data.skills.used.filter((s) => s.projects.includes(id)).map((s) => s.name);
  // data.js의 github 값이 비어 있으면 링크를 만들지 않습니다.
  const githubLinks = (label) => data.profile.github
    ? [el("a", { class: "gh", href: data.profile.github, target: "_blank", rel: "noopener noreferrer" }, label)]
    : [];

  const linkRow = (links) => links.length
    ? [
        el("div", { class: "links" }, ...links.map((l) =>
          el("a", { class: "btn btn-light", href: l.url, target: "_blank", rel: "noopener noreferrer" }, `${l.label} ↗`))),
        ...links.filter((l) => l.note).map((l) => el("p", { class: "note" }, `${l.label}: ${l.note}`)),
      ]
    : [];

  /* ---------- 워크플로 노드 ---------- */
  const steps = [...data.flow, ...WORKFLOW.extraNodes].filter((s) => findProject(s.project));
  const nodes = [];       // 실행 순서대로: { element, log }
  const connectors = [];

  function renderPipeline() {
    const me = data.profile;
    const start = el("div", { class: "node node-start" },
      image(me.image, `${me.name} 캐릭터`, "avatar"),
      el("span", { class: "node-step" }, "START"),
      el("strong", { class: "node-title" }, me.name),
      el("span", { class: "node-sub" }, me.role),
      el("span", { class: "node-contact" },
        el("a", { href: `mailto:${me.email}` }, me.email),
        ...(me.phone ? [el("span", {}, me.phone)] : []),
        ...githubLinks("GitHub"),
      ),
    );
    nodes.push({ element: start, log: `${me.name} · ${me.role}` });
    $("pipeline").append(el("li", {}, start));

    for (const step of steps) {
      const project = findProject(step.project);
      const isGame = project.id === WORKFLOW.game.project;
      const button = el("button",
        { type: "button", class: `node tone-${project.id}`, "data-project": project.id, "aria-haspopup": "dialog" },
        el("span", { class: "node-thumb" }, image(project.thumbnail, "")),
        el("span", { class: "node-step" }, step.title),
        el("strong", { class: "node-title" }, project.short),
        el("span", { class: "node-sub" }, step.note),
        el("span", { class: "node-tools" }, ...skillsOf(project.id).map((name) => el("span", {}, name))),
        el("span", { class: "node-open" }, isGame ? "▶ 게임 열기" : "자세히 보기"),
      );
      button.addEventListener("click", () => (isGame ? openGame(project) : openPanel(project)));

      const connector = el("span", { class: `connector tone-${project.id}`, "aria-hidden": "true" });
      connectors.push(connector);
      nodes.push({ element: button, log: `${step.title} · ${step.note} (${project.short})` });
      $("pipeline").append(el("li", {}, connector, button));
    }
  }

  /* ---------- ▶ 실행 ---------- */
  const runButton = $("run-button");
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, reduceMotion.matches ? 0 : ms));
  let running = false;

  function log(text, className) {
    $("log").append(el("li", { class: className }, text));
  }

  async function run() {
    if (running) return;
    running = true;
    runButton.disabled = true;
    runButton.textContent = "실행 중…";
    $("log").replaceChildren();
    nodes.forEach((n) => delete n.element.dataset.state);
    connectors.forEach((c) => delete c.dataset.state);

    for (let i = 0; i < nodes.length; i++) {
      if (i > 0) {
        connectors[i - 1].dataset.state = "flowing";
        await pause(600);
        connectors[i - 1].dataset.state = "done";
      }
      const { element } = nodes[i];
      element.dataset.state = "running";
      // 세로 흐름(모바일)에서는 켜지는 노드를 따라 내려갑니다.
      if (matchMedia("(max-width: 1099px)").matches) {
        element.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "nearest" });
      }
      await pause(550);
      element.dataset.state = "done";
      log(`✓ ${nodes[i].log}`);
    }
    log("완료. 노드를 눌러 자세히 살펴보세요.", "log-end");
    running = false;
    runButton.disabled = false;
    runButton.textContent = "↻ 다시 실행";
  }

  /* ---------- Journey ---------- */
  const timeline = () => data.journey.map((item) =>
    el("li", {},
      el("p", { class: "period" }, item.period),
      el("div", {},
        el("h3", {}, item.title, el("span", { class: "badge" }, item.tag)),
        ...(item.details.length ? [list(item.details)] : []),
      ),
    ));

  /* ---------- 상세 내용 ---------- */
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

  function openPanel(project) {
    $("panel-title").textContent = project.title;
    panel.className = `panel tone-${project.id}`;
    $("panel-body").replaceChildren(...detail(project));
    panel.showModal();
    $("panel-body").scrollTop = 0;
    syncScrollLock();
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
    gameProject = project;
    $("game-title").textContent = project.title;
    moveWindow(0, 0);
    game.showModal();
    syncScrollLock();
    loadGame(WORKFLOW.game.tabs[0]);
  }

  $("game-tabs").append(...WORKFLOW.game.tabs.map((tab) => {
    const button = el("button", { type: "button", "aria-pressed": "false" }, tab.label);
    button.addEventListener("click", () => loadGame(tab));
    return button;
  }));

  $("game-info").addEventListener("click", () => {
    game.close();
    openPanel(gameProject);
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
      // 제목 줄이 화면 밖으로 나가지 않게 제한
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

  game.addEventListener("close", () => {
    stage.replaceChildren();   // 게임과 소리를 완전히 종료
    syncScrollLock();
  });
  panel.addEventListener("close", () => {
    $("panel-body").replaceChildren();
    syncScrollLock();
  });

  for (const dialog of [panel, game]) {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  }
  // 패널 바깥을 누르면 닫기
  let pressedOutside = false;
  panel.addEventListener("pointerdown", (e) => { pressedOutside = e.target === panel; });
  panel.addEventListener("click", (e) => { if (pressedOutside && e.target === panel) panel.close(); });

  /* ---------- 전체 보기 ---------- */
  function renderAll() {
    const me = data.profile;
    const card = (project) => {
      const isGame = project.id === WORKFLOW.game.project;
      const play = el("button", { type: "button", class: "btn" }, "▶ 게임 열기");
      play.addEventListener("click", () => openGame(project));
      const more = el("button", { type: "button", class: "btn btn-light" }, "자세히 보기");
      more.addEventListener("click", () => openPanel(project));
      return el("article", { class: `summary-card tone-${project.id}` },
        el("p", { class: "meta" }, meta(project)),
        el("h3", {}, project.title),
        el("p", { class: "summary" }, project.summary),
        list(project.role),
        chips(project.tags),
        el("div", { class: "links" }, ...(isGame ? [play] : []), more,
          // 게임은 창으로 여므로 '게임 플레이' 링크는 중복 표시하지 않습니다.
          ...project.links.filter(() => !isGame).map((l) =>
            el("a", { class: "btn btn-light", href: l.url, target: "_blank", rel: "noopener noreferrer" }, `${l.label} ↗`))),
        ...project.links.filter((l) => l.note && !isGame).map((l) => el("p", { class: "note" }, `${l.label}: ${l.note}`)),
      );
    };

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
          ),
        ),
      ),
      el("h2", {}, "Skills"),
      el("ul", { class: "all-skills" }, ...data.skills.used.map((s) =>
        el("li", { class: `tone-${s.projects[0]}` }, el("strong", {}, s.name), el("span", {}, s.projects.map((id) => findProject(id)?.short).filter(Boolean).join(", "))))),
      el("p", { class: "learned" }, `학습한 기술 · ${data.skills.learned.join(" · ")}`),
      el("h2", {}, "Projects"),
      el("div", { class: "summary-grid" }, ...projects.map(card)),
      el("h2", {}, "Journey"),
      el("ol", { class: "timeline" }, ...timeline()),
    );
  }

  function setView(view) {
    const all = view === "all";
    document.body.dataset.view = view;
    $("all-view").hidden = !all;
    $("canvas-view").hidden = all;
    for (const button of document.querySelectorAll("[data-view-button]")) {
      button.setAttribute("aria-pressed", String(button.dataset.viewButton === view));
    }
  }

  for (const button of document.querySelectorAll("[data-view-button]")) {
    button.addEventListener("click", () => {
      const view = button.dataset.viewButton;
      // 주소에 #all을 남겨 '전체 보기' 링크를 바로 공유할 수 있게 합니다.
      history.replaceState(null, "", view === "all" ? "#all" : location.pathname + location.search);
      setView(view);
      scrollTo({ top: 0, behavior: "auto" });
    });
  }
  addEventListener("hashchange", () => setView(location.hash === "#all" ? "all" : "canvas"));

  /* ---------- 이메일 복사 ---------- */
  let toastTimer;
  $("copy-mail").addEventListener("click", async () => {
    const email = data.profile.email;
    let message = `${email} 복사했어요`;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // 브라우저가 복사를 막으면 주소를 보여줘서 직접 복사할 수 있게 합니다.
      message = `복사하지 못했어요. 직접 복사해 주세요: ${email}`;
    }
    $("copy-toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $("copy-toast").textContent = ""; }, 4000);
  });

  /* ---------- 시작 ---------- */
  const me = data.profile;
  $("brand-name").textContent = me.name;
  $("headline").textContent = me.headline;
  $("intro").textContent = me.intro;
  $("foot-mail").href = `mailto:${me.email}`;
  $("foot-mail").textContent = me.phone ? `${me.email} · ${me.phone}` : me.email;
  $("copyright").textContent = data.footer;
  if (me.github) {
    for (const link of [$("top-github"), $("foot-github")]) {
      link.href = me.github;
      link.hidden = false;
    }
  }
  renderPipeline();
  $("history-list").append(...timeline());
  renderAll();
  runButton.addEventListener("click", run);
  setView(location.hash === "#all" ? "all" : "canvas");
})();
