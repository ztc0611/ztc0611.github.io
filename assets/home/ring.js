/* Runs light through the Mac mini tower's cables once, when most of it is in
   view. Clicking the tower plays it again. */
(() => {
  const art = document.querySelector('#mini-tower');
  if (!art || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const play = () => {
    if (art.classList.contains('running')) return;
    art.classList.add('running');
    setTimeout(() => art.classList.remove('running'), 4200);
  };
  art.addEventListener('click', play);
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    play();
  }, { threshold: 0.6 }).observe(art);
})();
