// javascript/unload_guard.js
(function () {
  function getOpt(name, fallback) {
    try {
      if (window.opts && name in window.opts) return window.opts[name];
    } catch (e) {}
    return fallback;
  }

  function isAppBusy() {
    try {
      if (window.uiCurrentTask?.isWorking) return true;

      const app = window.gradioApp?.();
      if (!app) return false;

      // Interrupt button visible = generation in progress (most reliable check)
      const interrupt = app.querySelector('#txt2img_interrupt, #img2img_interrupt');
      if (interrupt && interrupt.offsetParent !== null) return true;

      // Generate button disabled = processing
      if (app.querySelector('#txt2img_generate')?.disabled) return true;
      if (app.querySelector('#img2img_generate')?.disabled) return true;
    } catch (e) {}
    return false;
  }

  window.addEventListener('beforeunload', (e) => {
    const enabled = getOpt('unload_guard_enabled', true);
    if (!enabled) return;

    const allowForgeReload = getOpt('unload_guard_allow_forge_reload', true);
    if (allowForgeReload) {
      const h1 = document.querySelector('body > h1');
      if (h1 && h1.innerText === 'Reloading...') return; // let Forge reloads pass
    }

    const onlyWhenBusy = getOpt('unload_guard_only_when_busy', true);
    if (onlyWhenBusy && !isAppBusy()) return;

    // Modern browsers ignore custom text here; empty string is recommended.
    e.preventDefault();
    e.returnValue = '';
  });
})();
