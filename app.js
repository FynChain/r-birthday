/* ============================================
   UNIFIED SPA — app.js
   7-Page Interactive Web App
   Navigation, Audio, Transitions, Love10 Canvas
   ============================================ */

(function () {
  'use strict';

  // ---- State ----
  var currentPage = 1;
  var isFirstVisit = true;
  var musicStarted = false;
  var isTransitioning = false;
  var love10Interval = null;
  var typingTimeout = null;
  var flowersAnimTimeout = null;

  // Store original flowers HTML for restart
  var originalFlowersHTML = '';

  // ---- DOM References ----
  var bgMusic = document.getElementById('bgMusic');
  var audioPopupOverlay = document.getElementById('audioPopupOverlay');
  var audioPopupBtn = document.getElementById('audioPopupBtn');
  var audioPopupBtnText = document.getElementById('audioPopupBtnText');
  var musicToggle = document.getElementById('musicToggle');
  var musicToggleIcon = document.getElementById('musicToggleIcon');
  var navContainer = document.getElementById('navContainer');
  var btnBack = document.getElementById('btnBack');
  var btnNext = document.getElementById('btnNext');
  var pageDots = document.querySelectorAll('.page-dot');
  var totalPages = 7;

  // ---- Audio Setup ----
  bgMusic.loop = true;
  bgMusic.volume = 0.7;

  function toggleMusic() {
    if (bgMusic.paused) {
      bgMusic.play().catch(function(){});
      musicToggleIcon.textContent = '🔊';
      musicToggle.classList.add('playing');
    } else {
      bgMusic.pause();
      musicToggleIcon.textContent = '🔇';
      musicToggle.classList.remove('playing');
    }
  }

  // Audio popup button
  audioPopupBtn.addEventListener('click', function () {
    if (!musicStarted) {
      bgMusic.play().catch(function(){});
      musicStarted = true;
    } else {
      // Resume if paused
      if (bgMusic.paused) {
        bgMusic.play().catch(function(){});
      }
    }
    musicToggleIcon.textContent = '🔊';
    musicToggle.classList.add('playing');
    musicToggle.classList.add('visible');
    audioPopupOverlay.classList.remove('visible');
  });

  // Music toggle button
  musicToggle.addEventListener('click', toggleMusic);

  // ---- Navigation ----
  function updateDots() {
    pageDots.forEach(function (dot, i) {
      if (i === currentPage - 1) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function showNav() {
    navContainer.classList.add('visible');
    updateNavButtons();
  }

  function hideNav() {
    navContainer.classList.remove('visible');
  }

  function updateNavButtons() {
    btnBack.disabled = (currentPage === 1);
    btnNext.disabled = false;
    updateDots();
  }

  function goToPage(targetPage, direction) {
    if (isTransitioning) return;
    if (targetPage < 1 || targetPage > totalPages) return;
    if (targetPage === currentPage) return;

    isTransitioning = true;

    var currentEl = document.getElementById('page-' + currentPage);
    var targetEl = document.getElementById('page-' + targetPage);

    var isForward = (direction === 'next');

    // Cleanup current page if needed
    if (currentPage === 7) {
      stopLove10();
      clearTypingEffect();
    }

    // Clear flowers timeout if leaving page 1
    if (currentPage === 1 && flowersAnimTimeout) {
      clearTimeout(flowersAnimTimeout);
      flowersAnimTimeout = null;
    }

    // Hide audio popup if visible
    audioPopupOverlay.classList.remove('visible');

    // Prepare target page for animation (must be visible but off-screen)
    targetEl.style.display = 'block';

    // Set exit animation on current page
    currentEl.classList.remove('active');
    currentEl.classList.add(isForward ? 'slide-up-exit' : 'slide-down-exit');

    // Set entry animation on target page
    targetEl.classList.add(isForward ? 'slide-up-enter' : 'slide-down-enter');

    // After animation completes
    setTimeout(function () {
      // Clean up current page
      currentEl.classList.remove('slide-up-exit', 'slide-down-exit', 'slide-up-enter', 'slide-down-enter', 'active');
      currentEl.style.display = 'none';

      // Set target page as active
      targetEl.classList.remove('slide-up-enter', 'slide-down-enter', 'slide-up-exit', 'slide-down-exit');
      targetEl.classList.add('active');

      currentPage = targetPage;
      isTransitioning = false;

      updateNavButtons();

      // Initialize target page
      onPageEnter(targetPage);
    }, 700);
  }

  // ---- Page Enter Logic ----
  function onPageEnter(pageNum) {
    if (pageNum === 1) {
      // Restart flowers animation
      restartFlowersAnimation();
      // Hide nav initially on page 1
      hideNav();
      // Show audio popup + nav after delay
      flowersAnimTimeout = setTimeout(function () {
        showAudioPopup();
        showNav();
      }, 5000);
    } else if (pageNum === 7) {
      // Start love10 canvas
      startLove10();
      // Start typing effect
      startTypingEffect();
      showNav();
    } else {
      // Pages 2-6: show nav
      showNav();
    }
  }

  // ---- Flowers Animation Restart ----
  function restartFlowersAnimation() {
    var wrapper = document.getElementById('flowersWrapper');
    if (!wrapper) return;

    // Replace innerHTML with stored original to restart all CSS animations
    if (originalFlowersHTML) {
      wrapper.innerHTML = originalFlowersHTML;
    }
  }

  // ---- Audio Popup ----
  function showAudioPopup() {
    if (!musicStarted) {
      audioPopupBtnText.textContent = 'Play Music';
    } else {
      audioPopupBtnText.textContent = bgMusic.paused ? 'Continue Play Song' : 'Continue Play Song';
    }
    audioPopupOverlay.classList.add('visible');
  }

  // ---- Love10 Canvas ----
  function startLove10() {
    var canvas = document.getElementById('loveCanvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var W = canvas.width = window.innerWidth;
    var H = canvas.height = window.innerHeight;
    var v = 56;
    var R = Math.random;
    var C = Math.cos;
    var Y = 6.3;

    var e = [];
    var h = [];
    var i, k;

    for (i = 0; i < Y; i += 0.2)
      h.push([
        W / 2 + 210 * Math.pow(Math.sin(i), 3),
        H / 2 + 13 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))
      ]);

    for (i = 0; i < Y; i += 0.4)
      h.push([
        W / 2 + 150 * Math.pow(Math.sin(i), 3),
        H / 2 + 9 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))
      ]);

    for (i = 0; i < Y; i += 0.8)
      h.push([
        W / 2 + 90 * Math.pow(Math.sin(i), 3),
        H / 2 + 5 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))
      ]);

    for (i = 0; i < v;) {
      var x = R() * W;
      var y = R() * H;
      var HH = (R() * 30) + 345;  // Red hues only: 345-375 (wraps to 0-15)
      if (HH >= 360) HH -= 360;
      var S = 40 * R() + 60;
      var B = 50 * R() + 30;
      var f = [];
      for (k = 0; k < v;)
        f[k++] = {
          x: x, y: y,
          X: 0, Y: 0,
          R: 1 - k / v + 1,
          S: R() + 1,
          q: ~~(R() * v),
          D: 2 * (i % 2) - 1,
          F: 0.2 * R() + 0.7,
          f: 'hsla(' + ~~HH + ',' + ~~S + '%,' + ~~B + '%,.1)'
        };
      e[i++] = f;
    }

    function path(d) {
      ctx.fillStyle = d.f;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.R, 0, Y, 1);
      ctx.closePath();
      ctx.fill();
    }

    love10Interval = setInterval(function () {
      ctx.fillStyle = 'rgba(0,0,0,.2)';
      ctx.fillRect(0, 0, W, H);
      var f, u, q, D, E, G, T, N;
      for (i = v; i--;) {
        f = e[i];
        u = f[0];
        q = h[u.q];
        if (!q) continue;
        D = u.x - q[0];
        E = u.y - q[1];
        G = Math.sqrt(D * D + E * E);
        if (10 > G) {
          if (0.95 < R()) {
            u.q = ~~(R() * v);
          } else {
            if (0.99 < R()) u.D *= -1;
            u.q += u.D;
            u.q %= v;
            if (0 > u.q) u.q += v;
          }
        }
        u.X += -D / G * u.S;
        u.Y += -E / G * u.S;
        u.x += u.X;
        u.y += u.Y;
        path(u);
        u.X *= u.F;
        u.Y *= u.F;
        for (k = 0; k < v - 1;) {
          T = f[k];
          N = f[++k];
          N.x -= 0.7 * (N.x - T.x);
          N.y -= 0.7 * (N.y - T.y);
          path(N);
        }
      }
    }, 25);
  }

  function stopLove10() {
    if (love10Interval) {
      clearInterval(love10Interval);
      love10Interval = null;
    }
    var canvas = document.getElementById('loveCanvas');
    if (canvas) {
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // ---- Typing Effect ----
  function startTypingEffect() {
    var textEl = document.getElementById('loveText');
    if (!textEl) return;

    var fullText = 'even without a relationship\nbetween us, you\'re still the one\ni choose';
    textEl.textContent = '';
    textEl.style.whiteSpace = 'pre-line';
    textEl.className = 'love-text typing';
    var idx = 0;

    function typeChar() {
      if (idx < fullText.length) {
        textEl.textContent += fullText[idx];
        idx++;
        typingTimeout = setTimeout(typeChar, 80);
      } else {
        textEl.classList.remove('typing');
        textEl.classList.add('typing-done');
      }
    }

    typingTimeout = setTimeout(typeChar, 1500);
  }

  function clearTypingEffect() {
    if (typingTimeout) {
      clearTimeout(typingTimeout);
      typingTimeout = null;
    }
    var textEl = document.getElementById('loveText');
    if (textEl) {
      textEl.textContent = '';
      textEl.className = 'love-text';
    }
  }

  // ---- Button Handlers ----
  btnNext.addEventListener('click', function () {
    if (isTransitioning) return;
    if (currentPage === 7) {
      // Loop back to page 1
      goToPage(1, 'next');
    } else {
      goToPage(currentPage + 1, 'next');
    }
  });

  btnBack.addEventListener('click', function () {
    if (isTransitioning) return;
    if (currentPage > 1) {
      goToPage(currentPage - 1, 'back');
    }
  });

  // ---- Initialization ----
  function init() {
    // Store original flowers HTML for animation restart
    var flowersContentEl = document.getElementById('flowersContent');
    if (flowersContentEl) {
      originalFlowersHTML = flowersContentEl.outerHTML;
    }

    // Show page 1
    var page1 = document.getElementById('page-1');
    page1.classList.add('active');
    page1.style.display = 'block';

    updateDots();

    // After 5 seconds: show audio popup + nav
    flowersAnimTimeout = setTimeout(function () {
      showAudioPopup();
      showNav();
    }, 5000);
  }

  // Run init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Handle window resize for love10 canvas
  window.addEventListener('resize', function () {
    if (currentPage === 7 && love10Interval) {
      stopLove10();
      startLove10();
    }
  });

})();
