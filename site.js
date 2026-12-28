const VIEWS = ["Final render", "Front", "Side", "Back", "Close-up detail", "Wireframe", "Texture maps"];
const home = document.getElementById("home"), detail = document.getElementById("detail");
let viewer = null, homeTitle = document.title;

function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
function slot(label, src, cls, lazy = true) {
  const box = el("div", { className: "slot " + cls });
  if (src) box.append(el("img", { src, alt: label, loading: lazy ? "lazy" : "eager" }));
  else box.append(el("span", { textContent: label }));
  return box;
}

document.getElementById("hero").append(slot("Your best render", HERO_IMAGE, "hero", false));
PROPS.forEach((p, i) => {
  const link = el("a", { href: "#prop-" + (i + 1) }, slot(p.title, p.renders[0], "card"), el("h3", { textContent: p.title }), el("p", { textContent: "View details" }));
  document.getElementById("grid").append(el("li", {}, link));
});

function modelSection(p) {
  const stage = el("div", { className: "stage slot" }, el("span", { textContent: "Complete model (FBX)" }));
  const status = el("p", { className: "status" });
  status.setAttribute("role", "status");
  const wire = el("button", { type: "button", textContent: "Wireframe", disabled: true });
  wire.setAttribute("aria-pressed", "false");
  const reset = el("button", { type: "button", textContent: "Reset view", disabled: true });
  const bar = el("div", { className: "bar" }, wire, reset);

  function load(source) {
    if (viewer) viewer.destroy();
    wire.setAttribute("aria-pressed", "false");
    try {
      viewer = createViewer(stage, source, text => {
        status.textContent = text;
        wire.disabled = reset.disabled = !text.includes("triangles");
      });
    } catch (e) { status.textContent = "This browser cannot show 3D models."; }
  }
  wire.onclick = () => {
    const on = wire.getAttribute("aria-pressed") !== "true";
    wire.setAttribute("aria-pressed", on);
    viewer.wireframe(on);
  };
  reset.onclick = () => viewer.reset();

  if (!p.model) {   // no model added yet: let the owner preview a file from their device
    const input = el("input", { type: "file", accept: ".fbx", className: "file" });
    input.onchange = () => input.files[0] && load(input.files[0]);
    bar.prepend(el("label", { className: "button" }, "Open an FBX file", input));
    stage.ondragover = e => e.preventDefault();
    stage.ondrop = e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) load(f); };
    status.textContent = "Preview only: a file opened here is not saved to the site.";
  } else setTimeout(() => load(p.model));

  return el("section", { className: "model" }, el("h2", { textContent: "3D model" }), stage, bar, status);
}

function route() {
  if (viewer) { viewer.destroy(); viewer = null; }
  const match = location.hash.match(/^#prop-(\d+)$/);
  const index = match ? match[1] - 1 : -1;
  const p = PROPS[index];
  home.hidden = !!p;
  detail.hidden = !p;
  detail.replaceChildren();
  if (!p) {
    document.title = homeTitle;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView(); else scrollTo(0, 0);
    return;
  }
  document.title = p.title;
  const heading = el("h2", { textContent: p.title, className: "title", tabIndex: -1 });
  const renders = el("div", { className: "renders" }, ...VIEWS.map((v, i) => slot(v, p.renders[i], i ? "" : "wide", i > 0)));
  const n = PROPS.length;
  const pager = el("div", { className: "pager" },
    el("a", { href: "#prop-" + ((index - 1 + n) % n + 1), textContent: "Previous prop" }),
    el("a", { href: "#prop-" + ((index + 1) % n + 1), textContent: "Next prop" }));
  detail.append(el("a", { href: "#work", textContent: "Back to all props" }), heading,
    el("p", { className: "intro", textContent: p.text }), renders, modelSection(p), pager);
  scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}
addEventListener("hashchange", route);
route();
