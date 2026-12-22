/* Light/dark, Everforest and project demo buttons */

let prev = "dark";
try {
  H.dataset.theme = localStorage.theme || "dark";
} catch (e) {}
$("t").onclick = () => {
  H.dataset.theme = H.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.theme = H.dataset.theme;
  } catch (e) {}
};
$("ev").onclick = () => {
  if (H.dataset.theme === "forest") H.dataset.theme = prev;
  else {
    prev = H.dataset.theme;
    H.dataset.theme = "forest";
  }
};
document
  .querySelectorAll("[data-o]")
  .forEach(
    (b) => (b.onclick = () => ($(b.dataset.o).textContent = b.dataset.v)),
  );
