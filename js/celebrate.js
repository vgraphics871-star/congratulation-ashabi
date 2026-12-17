/* Fireworks + confetti cannon on a canvas. Tap anywhere for a burst. */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = document.getElementById('fireworks');
  if (reduce || !cv) return;
  var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio||1, 2);
  function size(){ W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize', size);
  var cols = ['#f5b82e','#ffe39a','#ffffff','#ff6b6b','#4cc9f0','#9b5de5','#7dffb3'];
  var sparks = [], bits = [], rockets = [];

  function burst(x,y){
    var n = innerWidth < 600 ? 55 : 90, c1 = cols[Math.random()*cols.length|0], c2 = cols[Math.random()*cols.length|0];
    for (var i=0;i<n;i++){
      var a = Math.PI*2*i/n, sp = 1.5+Math.random()*4.2;
      sparks.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,c:i%2?c1:c2});
    }
  }
  function launch(x){
    rockets.push({x:x||(W*(.15+Math.random()*.7)),y:H,vy:-(9+Math.random()*3),ty:H*(.15+Math.random()*.3)});
  }
  function cannon(side){
    for (var i=0;i<70;i++){
      var a = (side? Math.PI*(1.05+Math.random()*.25) : -Math.PI*(.05+Math.random()*.25));
      var sp = 9+Math.random()*10;
      bits.push({x:side?W:0,y:H*.85,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,w:6+Math.random()*6,h:4+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0],life:1});
    }
  }
  function frame(){
    ctx.globalCompositeOperation='destination-out'; ctx.fillStyle='rgba(0,0,0,.18)'; ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    rockets = rockets.filter(function(r){
      r.y += r.vy; r.vy *= .985;
      ctx.fillStyle='#ffe39a'; ctx.fillRect(r.x,r.y,2.5,8);
      if (r.y <= r.ty || r.vy > -2){ burst(r.x,r.y); return false; } return true;
    });
    sparks = sparks.filter(function(p){
      p.x+=p.vx; p.y+=p.vy; p.vy+=.045; p.vx*=.985; p.life-=.011;
      if (p.life<=0) return false;
      ctx.globalAlpha=p.life; ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,2,0,6.3); ctx.fill(); return true;
    });
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
    bits = bits.filter(function(b){
      b.x+=b.vx; b.y+=b.vy; b.vy+=.35; b.vx*=.985; b.r+=b.vr; b.life-=.006;
      if (b.life<=0 || b.y>H+20) return false;
      ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.r); ctx.globalAlpha=Math.min(1,b.life*2); ctx.fillStyle=b.c; ctx.fillRect(-b.w/2,-b.h/2,b.w,b.h); ctx.restore(); return true;
    });
    requestAnimationFrame(frame);
  }
  frame();
  setTimeout(function(){cannon(0);cannon(1);},500);
  var n=0; (function loop(){ if(!document.hidden){ launch(); if(Math.random()>.5) launch(); } setTimeout(loop, 900+Math.random()*900); })();
  setTimeout(function(){launch();launch();launch();},300);
  document.addEventListener('pointerdown', function(e){ if(e.target.closest('a,button')) return; burst(e.clientX,e.clientY); });
  var again = document.getElementById('againBtn');
  if (again) again.addEventListener('click', function(){ cannon(0); cannon(1); launch(); launch(); launch(); });
})();
