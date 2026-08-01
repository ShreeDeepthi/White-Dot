(function(){
  var v = document.getElementById('heroVideo');
  if(window.matchMedia('(max-width: 860px)').matches){
    v.setAttribute('poster','/assets/hero-mobile-poster.jpg');
  }
})();
