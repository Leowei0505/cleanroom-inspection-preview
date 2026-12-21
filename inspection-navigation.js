(() => {
  const update = () => {
    const angle = Number(window.screen.orientation?.angle ?? window.orientation ?? 90);
    const clockwise = ((angle % 360) + 360) % 360 === 270;
    const style = document.documentElement.style;
    style.setProperty('--inspection-nav-rotation', clockwise ? '90deg' : '-90deg');
    style.setProperty('--inspection-nav-top', clockwise ? '0px' : '100dvh');
    style.setProperty('--inspection-nav-left', clockwise ? '100dvw' : '0px');
  };
  update();
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', update);
  window.screen.orientation?.addEventListener('change', update);
})();