document.addEventListener("DOMContentLoaded", function () {
  const baulBoxes = document.querySelectorAll(".baul-box");

  baulBoxes.forEach((box) => {
    const trigger = box.querySelector(".baul-input-row");
    const input = box.querySelector("input");
    const toggleBtn = box.querySelector(".baul-clear");
    const items = box.querySelectorAll(".baul-links li");

    // Abrir al hacer clic en la barra o escribir
    trigger.addEventListener("click", function (e) {
      if (e.target === toggleBtn && box.classList.contains("open")) {
        box.classList.remove("open");
      } else {
        box.classList.add("open");
        input.focus();
      }
    });

    // Filtro en vivo mientras se escribe en el buscador
    input.addEventListener("input", function () {
      const term = this.value.toLowerCase().trim();
      box.classList.add("open");

      items.forEach((li) => {
        const text = li.textContent.toLowerCase();
        li.style.display = text.includes(term) ? "" : "none";
      });
    });

    // Cerrar al hacer clic fuera del buscador
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target)) {
        box.classList.remove("open");
      }
    });
  });
});
