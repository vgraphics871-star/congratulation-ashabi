/* Typewriter reveal for the message. Full text is already in the HTML (works without JS). */
(function(){
  var el = document.getElementById('msg');
  var next = document.getElementById('nextWrap');
  var skip = document.getElementById('skipBtn');
  var full = el.textContent.trim();
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.setAttribute('aria-label', full);

  function finish(){
    clearTimeout(timer);
    el.textContent = full;
    next.classList.remove('hidden');
    skip.style.display = 'none';
  }
  if (reduce){ el.textContent = full; return; }

  // Split into grapheme clusters so emojis like ❤️ stay intact
  var chars = (window.Intl && Intl.Segmenter)
    ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(full), function(s){return s.segment;})
    : Array.from(full);

  next.classList.add('hidden');
  el.textContent = '';
  var caret = document.createElement('span'); caret.className='caret'; caret.setAttribute('aria-hidden','true');
  var textNode = document.createTextNode('');
  el.appendChild(textNode); el.appendChild(caret);
  var i = 0, timer;
  function tick(){
    if (i >= chars.length){ caret.remove(); next.classList.remove('hidden'); skip.style.display='none'; return; }
    var c = chars[i++]; textNode.nodeValue += c;
    var delay = 24;
    if (c === '\n') delay = 380; else if (/[.!?]/.test(c)) delay = 260; else if (c === ',') delay = 140;
    timer = setTimeout(tick, delay);
  }
  timer = setTimeout(tick, 900);
  skip.addEventListener('click', finish);
})();
