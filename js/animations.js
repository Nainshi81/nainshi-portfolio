/* Scroll reveal, typing text and background glow */

if ("IntersectionObserver" in window) {
  H.classList.add("js");
  const o = new IntersectionObserver(
    (a) =>
      a.forEach(
        (x) =>
          x.isIntersecting &&
          (x.target.classList.add("in"), o.unobserve(x.target)),
      ),
    { threshold: 0 },
  );
  document.querySelectorAll(".r").forEach((x) => o.observe(x));
}
const W = [
  "I build WooCommerce plugins.",
  "I integrate APIs.",
  "I debug and ship reliable software.",
];
let w = 0,
  n = 0,
  d = 1;
function type() {
  n += d;
  $("type").textContent = W[w].slice(0, n) + "▍";
  let t = d > 0 ? 60 : 30;
  if (n === W[w].length) {
    d = -1;
    t = 1600;
  } else if (!n) {
    d = 1;
    w = (w + 1) % W.length;
  }
  setTimeout(type, t);
}
if (calm) $("type").textContent = W[0];
else {
  type();
  addEventListener("pointermove", (e) => {
    H.style.setProperty("--x", e.clientX + "px");
    H.style.setProperty("--y", e.clientY + "px");
  });
}
