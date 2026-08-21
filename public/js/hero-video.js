(function(){
  var v = document.getElementById('heroVideo');
  if(window.matchMedia('(max-width: 860px)').matches){
    v.setAttribute('poster','/assets/hero-mobile-poster.jpg');
  }

  function tryPlay(){
    var p = v.play();
    if(p && typeof p.catch === 'function'){
      p.catch(function(){
        // Blocked by the browser's autoplay policy (e.g. iOS Low Power Mode).
        // Retry once on the visitor's first touch/click/scroll.
        var events = ['touchstart', 'click', 'scroll'];
        var retry = function(){
          v.play().catch(function(){});
          events.forEach(function(evt){ window.removeEventListener(evt, retry); });
        };
        events.forEach(function(evt){ window.addEventListener(evt, retry, { once: true, passive: true }); });
      });
    }
  }

  tryPlay();
})();
