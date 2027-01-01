(() => {
  const panel = document.querySelector(".quote-rotator");
  const quote = document.getElementById("rotating-quote");
  const number = document.getElementById("quote-number");
  const quotes = [...document.querySelectorAll("#quote-items li")].map((item) => item.textContent);
  const toggle = document.getElementById("quote-rotation-toggle");
  if (!panel || !quote || !number || quotes.length !== 10 || !toggle) return;

  const interval = Number(toggle.dataset.intervalMs);
  if (!Number.isSafeInteger(interval) || interval < 1000) return;

  let index = 0;
  let timer = null;
  const stop = () => {
    if (timer !== null) clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    timer = setInterval(() => {
      index = (index + 1) % quotes.length;
      quote.textContent = quotes[index];
      number.textContent = String(index + 1);
    }, interval);
  };

  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    toggle.disabled = true;
    toggle.textContent = "Automatic rotation paused (reduced motion)";
    toggle.setAttribute("aria-pressed", "true");
    return;
  }

  start();
  toggle.addEventListener("click", () => {
    if (timer !== null) {
      stop();
      toggle.textContent = "Resume quotes";
      toggle.setAttribute("aria-pressed", "true");
    } else {
      start();
      toggle.textContent = "Pause quotes";
      toggle.setAttribute("aria-pressed", "false");
    }
  });
})();
