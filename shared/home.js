/* Adds a small "⌂ HOME" button that goes back to the home base (skipping the report card). */
(function(){
  var a = document.createElement('a');
  a.href = '../#home';
  a.textContent = '⌂ HOME';
  a.setAttribute('aria-label', 'Back to Home Base');
  a.style.cssText = 'position:fixed;top:10px;left:10px;z-index:2147483647;padding:6px 12px;border-radius:8px;' +
    'background:rgba(10,12,24,.78);color:#fff;font:700 12px/1.2 system-ui,sans-serif;letter-spacing:.08em;' +
    'text-decoration:none;border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(4px);cursor:pointer';
  a.addEventListener('mousedown', function(e){ e.stopPropagation(); });
  a.addEventListener('click', function(e){ e.stopPropagation(); });
  // hide it while the game has the mouse locked (mid-match), show it again when unlocked
  document.addEventListener('pointerlockchange', function(){ a.style.display = document.pointerLockElement ? 'none' : ''; });
  (document.body ? Promise.resolve() : new Promise(function(r){ document.addEventListener('DOMContentLoaded', r); }))
    .then(function(){ document.body.appendChild(a); });
})();
