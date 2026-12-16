// Runs in <head>: plays the opening animation once per visit, unless reduced motion is on.
try {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('intro-seen')) {
    document.documentElement.classList.add('intro');
    sessionStorage.setItem('intro-seen', '1');
  }
} catch (e) {}
