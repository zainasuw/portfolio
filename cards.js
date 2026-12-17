// TCSS 490 artifact cards. Built artifacts get a reflection and links; planned
// ones hold the idea. Adding the next artifact means editing one entry here.

const artifacts = [
  {
    number: 1,
    name: "Your Portfolio",
    status: "built",
    title: "This site",
    image: "demos/uxaudit/desktop.jpg",
    action: "View portfolio",
    live: "https://zainasuw.github.io/portfolio/",
    code: "https://github.com/zainasuw/portfolio",
    reflection: "Built in one evening. The first version came out too plain, and it took a few rounds to get to something that looks professional. The cards load from one small file, so adding the next artifact is a two minute edit.",
  },
  {
    number: 2,
    name: "Something You Will Use",
    status: "built",
    title: "UXAudit",
    image: "images/course/checks.jpg",
    action: "Sample report",
    live: "demos/uxaudit/",
    code: "https://github.com/zainasuw/uxaudit",
    reflection: "My first idea kept growing every session, and by the end I could run it but couldn’t explain how half of it worked or fix it when something broke. So I scrapped it and scoped down to UXAudit: screenshots and measured page checks, no AI yet. I could follow every piece, and that mattered once things started breaking.",
  },
  {
    number: 3,
    name: "AI Inside It",
    status: "built",
    title: "UXAudit: AI design review",
    image: "images/home/uxaudit-report.webp",
    action: "Try UXAudit",
    live: "https://cvdvnu-uxaudit.hf.space",
    code: "https://github.com/zainasuw/uxaudit",
    reflection: "Adding the Gemini review took all of Saturday and into Sunday, and getting it online was its own fight: the free host ran out of memory, so I moved it to Hugging Face. Because I kept Artifact 2 small, I actually knew where to look when the deploy kept failing instead of just asking the AI to try again.",
  },
  {
    number: 4,
    name: "For Someone Else",
    status: "built",
    title: "Scrawdle",
    image: "images/course/scrawdle.png",
    action: "Play Scrawdle",
    live: "https://scrawdle.vercel.app",
    code: "https://github.com/kevlam1/Scrawdle",
    reflection: "Scrawdle is a daily drawing game built by a team of four: everyone gets the same animal parts, draws the creature, then sees what everyone else drew. I owned the drawing engine and the drawing experience end to end. I built the canvas from scratch in vanilla JavaScript: six tools with multiple brush types, a memory-budgeted undo, auto-save to the browser that survives reloads (including a fix for Safari private windows), and a stroke-by-stroke replay that redraws every drawing pixel-exact. I then designed the game’s visual identity and shipped it across every screen: illustrated tool icons, the arcade-style drawing screen, dark mode, and responsive layouts that keep the canvas usable on laptops, split-screen windows and phones. Along the way I added sharing, reporting, My drawings, colorblind-friendly color names, and the lobby invite flow, each as its own small pull request, while coordinating with three teammates and their AI agents in one codebase.",
  },
  {
    number: 5,
    name: "The Moonshot",
    status: "built",
    id: "moonshot",
    title: "HuskyHub",
    image: "images/home/huskyhub-now.webp",
    phone: "images/home/huskyhub-phone.webp",
    action: "Open HuskyHub",
    video: "videos/huskyhub-demo.mp4",
    videoCaptions: "videos/huskyhub-demo.vtt",
    videoPoster: "videos/huskyhub-demo-poster.jpg",
    live: "https://huskyhub.app",
    code: "https://github.com/zainasuw/moonshot",
    reflections: [
      {
        label: "Week 1",
        topic: "Finding a study room",
        text: "My first four designs felt crowded. I kept coming back to “Where can I study right now?” I put available rooms and booking links front and center, then launched HuskyHub.",
      },
      {
        label: "Week 2",
        topic: "Adding UW Tacoma",
        text: "I added a campus switcher for Seattle and Tacoma. That Sunday, every Seattle library photo disappeared because the libraries were closed. I fixed the bug and learned to check the app after hours.",
      },
      {
        label: "Week 3",
        topic: "Looking back at bus times",
        text: "I’d read “3 minutes away” as live tracking. That’s why the bus screen I built earlier shows a clock time for scheduled arrivals and only counts down when the bus is reporting live.",
      },
      {
        label: "Week 4",
        topic: "Checking room availability",
        text: "If only half the rooms report back, can I really say they’re all booked? I proposed showing “none confirmed free” instead and added tests for closures and stale data.",
      },
      {
        label: "Week 5",
        topic: "Final reflection",
        text: "Writing up HuskyHub for my portfolio made me rethink my first question. Finding a room quickly matters, but would I trust that answer enough to walk across campus?",
      },
    ],
  },
];

function linkButton(href, label, kind) {
  return `<a class="button button--sm button--${kind}" href="${href}" target="_blank" rel="noopener">${label} <span class="button__icon button__icon--up" aria-hidden="true">↗</span></a>`;
}

function artifactCard(a) {
  const built = a.status === "built";
  const inProgress = a.status === "progress";
  const hasReflection = built || inProgress;
  const sections = a.reflections ?? [{
    label: hasReflection ? "Reflection" : "Idea",
    text: hasReflection ? a.reflection : a.idea,
  }];
  const links = [a.live && linkButton(a.live, a.action || "Live site", "primary"), a.video && linkButton(a.video, "Demo video", "ghost"), a.code && linkButton(a.code, "GitHub", "ghost")]
    .filter(Boolean)
    .join("");
  return `
    <article id="${a.id || 'artifact-' + a.number}" class="artifact${hasReflection ? "" : " artifact--planned"}">
      <div class="artifact__meta">
        <p class="artifact__num">Artifact ${String(a.number).padStart(2, "0")}</p>
        <p class="artifact__name">${a.name}</p>
        <span class="badge${built ? "" : " badge--muted"}">${built ? "Shipped" : inProgress ? "In progress" : "Planned"}</span>
      </div>
      <div class="artifact__body">
        ${a.video ? `<div class="artifact__preview artifact__video">
          <video controls playsinline preload="metadata" poster="${a.videoPoster}" width="1920" height="1200" aria-label="${a.title} demo video, with captions">
            <source src="${a.video}" type="video/mp4">
            ${a.videoCaptions ? `<track kind="captions" src="${a.videoCaptions}" srclang="en" label="English">` : ""}
          </video>
        </div>` : a.image && a.live ? `<a class="artifact__preview" href="${a.live}" target="_blank" rel="noopener" tabindex="-1" aria-label="${a.action}">
          <img src="${a.image}" alt="" loading="lazy" width="1280" height="800">
          ${a.phone ? `<img class="artifact__phone" src="${a.phone}" alt="" loading="lazy" width="560" height="933">` : ""}
        </a>` : ""}
        <h3 class="card__title">${a.title}</h3>
        ${links && `<div class="card__actions">${links}</div>`}
        ${sections.map(({ label, topic, text }) => `
          <div class="artifact__entry">
            <h4 class="artifact__label">${label}${topic ? ` <span>${topic}</span>` : ""}</h4>
            ${text.split("\n\n").map((t) => `<p>${t}</p>`).join("")}
          </div>
        `).join("")}
      </div>
    </article>`;
}

document.getElementById("artifact-list").innerHTML = artifacts.map(artifactCard).join("");

// Local demos can run inside the portfolio. Keep the normal links for
// new tabs, outside deployments and browsers without a modal dialog.
const projectDemo = document.getElementById("project-demo");
if (projectDemo?.showModal) {
  const heading = projectDemo.querySelector("h2");
  const openTab = projectDemo.querySelector("a");
  const dismiss = projectDemo.querySelector("button");
  const closeDemo = () => projectDemo.close();
  dismiss.addEventListener("click", closeDemo);
  projectDemo.addEventListener("click", (event) => {
    if (event.target === projectDemo) closeDemo();
  });
  projectDemo.addEventListener("close", () => {
    projectDemo.querySelector("iframe")?.remove();
  });
  for (const link of document.querySelectorAll('.classwork a[href^="demos/"]')) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const title = link.closest("article").querySelector("h3").textContent;
      const frame = document.createElement("iframe");
      heading.textContent = title;
      openTab.href = link.href;
      frame.src = link.href;
      frame.title = title + " demo";
      frame.allowFullscreen = true;
      frame.addEventListener("load", () => {
        // Keep the portfolio in place when using the demo’s return link.
        frame.contentDocument?.querySelector('a[target="_top"]')?.addEventListener("click", (back) => {
          back.preventDefault();
          closeDemo();
        });
        frame.contentDocument?.addEventListener("keydown", (key) => {
          if (key.key === "Escape" && !key.defaultPrevented && !frame.contentDocument.fullscreenElement) closeDemo();
        });
      });
      projectDemo.append(frame);
      projectDemo.showModal();
    });
  }
}
