// Footer year
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// Image modal
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");

function openModal(src, caption) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalImg.src = src;
  modalCaption.textContent = caption || "";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalImg.src = "";
  modalCaption.textContent = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".thumb").forEach(btn => {
  btn.addEventListener("click", () => {
    const src = btn.getAttribute("data-full") || btn.querySelector("img")?.src;
    const cap = btn.getAttribute("data-caption") || "";
    if (src) openModal(src, cap);
  });
});

modal?.addEventListener("click", (e) => {
  const close = e.target.getAttribute("data-close");
  if (close) closeModal();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
});