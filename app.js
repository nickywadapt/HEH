document.addEventListener("click", (e) => {
  const card = e.target.closest?.(".card");
  if (!card) return;

  card.classList.toggle("is-flipped");
  card.setAttribute("aria-pressed", card.classList.contains("is-flipped") ? "true" : "false");
});
