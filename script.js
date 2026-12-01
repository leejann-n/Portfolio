/* data.js의 내용을 화면에 그리고, 클릭 동작(타임라인/상세 모달)을 처리합니다. */
(() => {
  const data = SITE_DATA;
  const $ = (id) => document.getElementById(id);

  // 요소 생성 도우미: el("a", { class: "x", href: "#" }, 자식1, 자식2)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  // 이미지 파일이 없으면 경로를 알려주는 대체 상자를 표시
  function image(src, alt, className) {
    const img = el("img", { class: className, alt });
    img.addEventListener("error", () => {
      img.replaceWith(el("span", { class: `${className || ""} img-missing`, title: src }, "이미지 없음"));
    });
    img.src = src;
    return img;
  }

  const list = (items) => el("ul", {}, ...items.map((text) => el("li", {}, text)));
  const meta = (p) => [p.period, p.type].filter(Boolean).join(" · ");
  const tags = (items) => el("span", { class: "tags" }, ...items.map((t) => el("span", { class: "badge" }, t)));

  /* ---------- 1. 첫 화면 ---------- */
  function renderProfile() {
    const p = data.profile;
    $("profile").append(
      image(p.image, `${p.name} 프로필 사진`, "avatar"),
      el("div", { class: "profile-info" },
        el("h1", {}, p.name),
        el("span", { class: "badge" }, p.title),
        el("p", { class: "intro" }, p.intro),
        el("ul", { class: "strengths", "aria-label": "강점" }, ...p.strengths.map((s) =>
          el("li", {}, el("strong", {}, s.title), el("span", {}, s.note)),
        )),
        el("div", { class: "contact" },
          el("a", { class: "btn", href: "#projects" }, "대표 작업 보기 ↓"),
          el("a", { class: "btn btn-light", href: `mailto:${p.email}` }, `✉ ${p.email}`),
        ),
      ),
    );
  }

  /* ---------- 2. About ---------- */
  function renderAbout() {
    $("about-body").append(...data.about.map((text) => el("p", {}, text)));
  }

  /* ---------- 3~4. 프로젝트 카드 ---------- */
  function projectCard(project, className) {
    const node = el("button", { type: "button", class: `glass hoverable card ${className}`, "aria-haspopup": "dialog" },
      el("span", { class: "thumb" }, image(project.thumbnail, "", "thumb-img")),
      el("span", { class: "card-body" },
        el("span", { class: "card-meta" }, meta(project)),
        el("span", { class: "card-title" }, project.title),
        el("span", { class: "card-summary" }, project.summary),
        tags(project.tags),
        el("span", { class: "card-action" }, "자세히 보기 ▶"),
      ),
    );
    node.addEventListener("click", () => openProject(project));
    return node;
  }

  function renderProjects() {
    $("project-list").append(...data.projects.map((p) => projectCard(p, "project-card")));
    $("side-list").append(...data.sideProjects.map((p) => projectCard(p, "side-card")));
  }

  /* ---------- 5. Skills ---------- */
  function renderSkills() {
    $("skill-list").append(...data.skills.map((s) =>
      el("li", { class: "glass hoverable skill-tile" },
        image(s.icon, "", "tech-icon"),
        el("span", { class: "skill-name" }, s.name),
        el("span", { class: "skill-note" }, s.note),
      ),
    ));
  }

  /* ---------- 6. Journey ---------- */
  function renderJourney() {
    $("journey-list").append(...data.journey.map((item, i) => {
      const expandable = item.details.length > 0;
      const panelId = `journey-panel-${i}`;
      const head = [
        el("span", { class: "exp-period" }, item.period),
        el("span", { class: "exp-main" },
          el("span", { class: "exp-role" }, item.title),
          el("span", { class: "badge" }, item.tag),
        ),
      ];
      const row = el("li", { class: "exp-item" });

      if (!expandable) {
        row.append(el("div", { class: "glass exp-card" }, el("div", { class: "exp-head static" }, ...head)));
        return row;
      }

      const button = el("button",
        { type: "button", class: "exp-head", "aria-expanded": "false", "aria-controls": panelId },
        ...head,
        el("span", { class: "chevron", "aria-hidden": "true" }),
      );
      const panel = el("div", { class: "exp-panel", id: panelId },
        el("div", { class: "exp-inner" }, list(item.details)),
      );
      row.append(el("div", { class: "glass hoverable exp-card" }, button, panel));
      button.addEventListener("click", () => {
        const open = row.classList.toggle("open");
        button.setAttribute("aria-expanded", String(open));
      });
      return row;
    }));
  }

  /* ---------- 프로젝트 상세 모달 ---------- */
  const modal = $("modal");
  const body = $("modal-body");

  function detailSection(heading, items) {
    return el("section", { class: "detail-section" }, el("h4", {}, heading), list(items));
  }

  function openProject(project) {
    $("modal-title").textContent = project.title;
    body.replaceChildren(
      el("p", { class: "card-meta" }, meta(project)),
      el("p", { class: "detail-summary" }, project.summary),
      tags(project.tags),
      detailSection("내가 한 일", project.role),
      ...project.sections.map((s) => detailSection(s.heading, s.items)),
      ...project.images.map((img) =>
        el("figure", { class: "detail-figure" },
          image(img.src, img.caption, "detail-img"),
          el("figcaption", {}, img.caption),
        ),
      ),
    );
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("modal-open");
  }

  $("modal-close").addEventListener("click", () => modal.close());

  // 바깥 영역을 클릭하면 닫기
  let pressedOutside = false;
  modal.addEventListener("pointerdown", (e) => { pressedOutside = e.target === modal; });
  modal.addEventListener("click", (e) => { if (pressedOutside && e.target === modal) modal.close(); });

  // 닫을 때(✕, Esc, 바깥 클릭) 정리
  modal.addEventListener("close", () => {
    body.replaceChildren();
    document.body.classList.remove("modal-open");
  });

  document.title = data.pageTitle;
  renderProfile();
  renderAbout();
  renderProjects();
  renderSkills();
  renderJourney();
  $("footer").textContent = data.footer;
})();
