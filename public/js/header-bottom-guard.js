/* Shared across every route (loaded from the root layout), unlike site-animations.js
   which only runs on the home page. The header is always position:fixed, so on short
   pages / small viewports it can end up overlapping the footer's own branding once the
   user scrolls all the way down. Sliding it out of the way right at the very bottom
   avoids that overlap. */
(function(){
  const header = document.querySelector('header');
  if(!header) return;

  function updateNearBottom(){
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - header.offsetHeight;
    header.classList.toggle('near-bottom', nearBottom);
  }
  updateNearBottom();
  window.addEventListener('scroll', updateNearBottom, {passive:true});
  window.addEventListener('resize', updateNearBottom);
})();
