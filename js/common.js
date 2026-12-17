/* Shared helpers: falling confetti, sparkles, photo placeholders, gentle parallax */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Photo fallback: if an image is missing, show a labelled placeholder frame
  document.querySelectorAll('.frame').forEach(function(f){
    var img = f.querySelector('img'); if(!img) return;
    f.setAttribute('data-src', img.getAttribute('src'));
    var miss = function(){ f.classList.add('missing'); };
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss);
  });

  if (reduce) return;

  // Falling confetti + twinkling sparkles
  var layer = document.querySelector('.float-layer');
  if (layer){
    var colors = (layer.getAttribute('data-colors') || '#008751,#f5b82e,#ff6b6b,#4cc9f0,#9b5de5,#ffffff').split(',');
    var count = window.innerWidth < 600 ? 22 : 40;
    for (var i=0;i<count;i++){
      var b = document.createElement('span'); b.className='bit';
      var w = 6+Math.random()*8;
      b.style.cssText = 'left:'+(Math.random()*100)+'vw;width:'+w+'px;height:'+(w*(Math.random()>.5?1:2.2))+'px;'+
        'background:'+colors[i%colors.length]+';border-radius:'+(Math.random()>.6?'50%':'2px')+';'+
        '--dx:'+((Math.random()-.5)*160)+'px;--rot:'+(360+Math.random()*720)+'deg;'+
        'animation:fall '+(9+Math.random()*10)+'s linear '+(-Math.random()*18)+'s infinite';
      layer.appendChild(b);
    }
    for (var s=0;s<8;s++){
      var sp = document.createElement('span'); sp.className='sparkle';
      sp.style.cssText='left:'+(Math.random()*95)+'vw;top:'+(Math.random()*90)+'vh;animation-delay:'+(Math.random()*3)+'s;width:'+(10+Math.random()*14)+'px;height:'+(10+Math.random()*14)+'px';
      layer.appendChild(sp);
    }
  }

  // Subtle pointer parallax for elements marked data-depth
  var items = document.querySelectorAll('[data-depth]');
  if (items.length && window.matchMedia('(pointer:fine)').matches){
    window.addEventListener('pointermove', function(e){
      var x = (e.clientX/innerWidth-.5), y = (e.clientY/innerHeight-.5);
      items.forEach(function(el){
        var d = parseFloat(el.getAttribute('data-depth'));
        el.style.transform = 'translate3d('+(-x*d)+'px,'+(-y*d)+'px,0)';
      });
    }, {passive:true});
  }
})();
