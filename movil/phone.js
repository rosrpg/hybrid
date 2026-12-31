document.addEventListener('DOMContentLoaded', () => {
  // Actualizar reloj en todos los teléfonos
  function updateRPClocks() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    document.querySelectorAll('.rp-clock').forEach(el => {
      el.textContent = `${h}:${m}`;
    });
  }
  updateRPClocks();
  setInterval(updateRPClocks, 15000);

  // Delegación de eventos para soportar múltiples teléfonos en el mismo tema
  document.addEventListener('click', (e) => {
    // 1. Navegar entre pantallas
    const goBtn = e.target.closest('[data-go]');
    if (goBtn) {
      const phone = goBtn.closest('.rp-phone');
      if (!phone) return;
      
      const target = goBtn.getAttribute('data-go');
      // Si toca la barra inferior estando bloqueado, no hace nada
      if (goBtn.classList.contains('rp-home-bar')) {
        const isLocked = phone.querySelector('.rp-lock.active');
        if (isLocked) return;
      }

      phone.querySelectorAll('.rp-view').forEach(v => v.classList.remove('active'));
      const nextView = phone.querySelector(`.rp-view[data-view="${target}"]`);
      if (nextView) nextView.classList.add('active');
    }

    // 2. Cambiar fondo de pantalla
    const wallBtn = e.target.closest('[data-set-wall]');
    if (wallBtn) {
      const phone = wallBtn.closest('.rp-phone');
      if (!phone) return;
      phone.setAttribute('data-wallpaper', wallBtn.getAttribute('data-set-wall'));
    }
  });
});
