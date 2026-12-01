/* data.js의 내용을 화면에 그리고, 프로젝트 상세 모달을 처리합니다. */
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
  const tags = (items) => el("ul", { class: "tags" }, ...items.map((t) => el("li", {}, t)));
  const external = (link) =>
    el("a", { class: "btn btn-light", href: link.url, target: "_blank", rel: "noopener noreferrer" }, `${link.label} ↗`);
  const linkNotes = (links) =>
    links.filter((l) => l.note).map((l) => el("p", { class: "link-note" }, `${l.label}: ${l.note}`));

  /* ---------- 1. 첫 화면 ---------- */
  function renderProfile() {
    const p = data.profile;
    $("profile").append(
      el("div", { class: "hero-text" },
        el("h1", {}, p.headline),
        el("p", { class: "intro" }, p.intro),
        el("div", { class: "actions" },
          el("a", { class: "btn", href: "#projects" }, "대표 작업 보기"),
          el("a", { class: "btn btn-light", href: `mailto:${p.email}` }, "이메일 보내기"),
        ),
      ),
      el("div", { class: "id-card" },
        image(p.image, `${p.name} 캐릭터`, "avatar"),
        el("p", { class: "hero-name" }, p.name),
        el("p", { class: "hero-role" }, p.role),
        el("a", { class: "id-mail", href: `mailto:${p.email}` }, p.email),
      ),
    );
  }

  /* ---------- 2. 흐름 한 줄 ---------- */
  function renderFlow() {
    if (!data.flow.length) return document.querySelector(".flow").remove();
    $("flow-list").append(...data.flow.map((step) => {
      const link = el("a", { class: `flow-step tone-${step.project}`, href: `#project-${step.project}` },
        el("strong", {}, step.title),
        el("span", {}, step.note),
      );
      // 이동한 프로젝트 카드를 잠깐 강조합니다.
      link.addEventListener("click", () => {
        const card = $(`project-${step.project}`);
        if (!card) return;
        card.classList.remove("spotlight");
        void card.offsetWidth;
        card.classList.add("spotlight");
      });
      return el("li", {}, link);
    }));
  }

  /* ---------- 3~4. 프로젝트 ---------- */
  function projectRow(project) {
    // 이미지와 '자세히 보기' 버튼이 같은 상세 창을 엽니다.
    const media = el("button", { type: "button", class: "project-media", "aria-label": `${project.title} 자세히 보기`, "aria-haspopup": "dialog" },
      image(project.thumbnail, "", "thumb-img"));
    const more = el("button", { type: "button", class: "btn open-detail", "aria-haspopup": "dialog" }, "자세히 보기");
    for (const button of [media, more]) button.addEventListener("click", () => openProject(project));

    return el("article", { id: `project-${project.id}`, class: "project", style: `--tone: ${project.color}` },
      media,
      el("div", { class: "project-text" },
        el("p", { class: "project-meta" }, meta(project)),
        el("h3", {}, project.title),
        el("p", { class: "project-summary" }, project.summary),
        tags(project.tags),
        el("div", { class: "actions" }, more, ...project.links.map(external)),
        ...linkNotes(project.links),
      ),
    );
  }

  function renderProjects() {
    $("project-list").append(...data.projects.map(projectRow));
    $("side-list").append(...data.sideProjects.map(projectRow));
  }

  /* ---------- 5. Skills ---------- */
  function renderSkills() {
    const projects = [...data.projects, ...data.sideProjects];

    // 태그 안의 프로젝트 이름을 누르면 그 프로젝트의 상세 창이 열립니다.
    const projectLink = (id) => {
      const project = projects.find((p) => p.id === id);
      if (!project) return null;
      const button = el("button", { type: "button", class: `skill-project tone-${id}`, "aria-haspopup": "dialog" }, project.short);
      button.addEventListener("click", () => openProject(project));
      return button;
    };

    $("skill-list").append(...data.skills.used.map((s) =>
      el("li", { class: "skill-tag" },
        el("strong", {}, s.name),
        ...s.projects.map(projectLink).filter(Boolean),
      ),
    ));
    if (data.skills.learned.length) {
      $("skill-learned").textContent = `학습한 기술 · ${data.skills.learned.join(" · ")}`;
    }
  }

  /* ---------- 6. Journey ---------- */
  function renderJourney() {
    $("journey-list").append(...data.journey.map((item) =>
      el("li", {},
        el("p", { class: "journey-period" }, item.period),
        el("div", {},
          el("h3", {}, item.title, el("span", { class: "journey-tag" }, item.tag)),
          ...(item.details.length ? [list(item.details)] : []),
        ),
      ),
    ));
  }

  /* ---------- 푸터 ---------- */
  function renderFooter() {
    const email = data.profile.email;
    $("contact-mail").textContent = email;
    $("contact-mail").href = `mailto:${email}`;
    $("copyright").textContent = data.footer;
  }

  /* ---------- 스크롤하면 부드럽게 나타나기 ---------- */
  function revealOnScroll() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll(".hero-text, .id-card, .flow-list li, .section-title, .project, .skill-tag, .skill-learned, .journey > li, .footer .wrap > *").forEach((node) => {
      node.classList.add("reveal");
      observer.observe(node);
    });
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
      el("p", { class: "project-meta" }, meta(project)),
      el("p", { class: "detail-summary" }, project.summary),
      tags(project.tags),
      ...(project.links.length ? [el("div", { class: "actions" }, ...project.links.map(external))] : []),
      ...linkNotes(project.links),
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
  renderFlow();
  renderProjects();
  renderSkills();
  renderJourney();
  renderFooter();
  revealOnScroll();
})();
