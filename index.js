/* index.js */
(function () {
    'use strict';

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 1. Hero 标题逐字拆分 */
    function splitHeroTitle() {
        var title = document.getElementById('heroTitle');
        if (!title) return;
        var text = title.getAttribute('data-text') || title.textContent.trim();
        title.innerHTML = '';
        text.split('').forEach(function (ch, i) {
            var span = document.createElement('span');
            span.className = 'char';
            span.textContent = ch;
            span.style.animationDelay = (i * 0.12) + 's';
            title.appendChild(span);
        });
    }

    /* 2. 滚动进度条 + 导航栏 + 视差 */
    var progressBar = document.getElementById('scrollProgress');
    var siteHeader = document.getElementById('siteHeader');
    var hero = document.getElementById('hero');
    var heroSlides = document.getElementById('heroSlides');
    var ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                var scrollY = window.scrollY || window.pageYOffset;

                if (progressBar) {
                    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
                    var pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
                    progressBar.style.width = Math.min(pct, 100) + '%';
                }

                if (siteHeader) {
                    if (scrollY > 40) {
                        siteHeader.classList.add('scrolled');
                    } else {
                        siteHeader.classList.remove('scrolled');
                    }
                }

                if (heroSlides && hero && !prefersReduced) {
                    var heroRect = hero.getBoundingClientRect();
                    if (heroRect.bottom > 0 && heroRect.top < window.innerHeight) {
                        var offset = scrollY * 0.15;
                        heroSlides.style.setProperty('--hero-parallax', offset + 'px');
                    }
                }

                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    /* 3. Hero 轮播 */
    function initHeroCarousel() {
        var heroEl = document.getElementById('hero');
        var slidesWrap = document.getElementById('heroSlides');
        var dotsWrap = document.getElementById('heroDots');
        if (!heroEl || !slidesWrap || !dotsWrap) return;

        var slides = slidesWrap.querySelectorAll('.hero-slide');
        var dots = dotsWrap.querySelectorAll('.hero-dot');
        var title = document.getElementById('heroTitle');
        var sub = document.getElementById('heroSub');
        var total = slides.length;
        var current = 0;
        var timer = null;
        var INTERVAL = 5500;
        var paused = false;

        function retriggerTextAnim() {
            if (!title || !sub) return;
            var activeSlide = slides[current];

            var newTitle = activeSlide && activeSlide.getAttribute('data-title');
            if (newTitle) {
                title.setAttribute('data-text', newTitle);
            }

            var newSub = activeSlide && activeSlide.getAttribute('data-sub');
            if (newSub) {
                sub.textContent = newSub;
            }

            title.classList.remove('is-animating');
            sub.classList.remove('is-animating');
            splitHeroTitle();
            void title.offsetWidth;
            void sub.offsetWidth;
            title.classList.add('is-animating');
            sub.classList.add('is-animating');
        }

        function goTo(index) {
            if (index === current) return;
            var prev = current;
            current = (index + total) % total;

            slides[prev].classList.remove('is-active');
            slides[current].classList.add('is-active');

            dots.forEach(function (d, i) {
                d.classList.toggle('is-active', i === current);
                d.setAttribute('aria-selected', i === current ? 'true' : 'false');
            });

            retriggerTextAnim();
        }

        function next() { goTo(current + 1); }

        function startAuto() {
            if (prefersReduced) return;
            stopAuto();
            timer = window.setInterval(function () {
                if (!paused) next();
            }, INTERVAL);
        }

        function stopAuto() {
            if (timer) { window.clearInterval(timer); timer = null; }
        }

        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var idx = parseInt(dot.getAttribute('data-index'), 10);
                if (!isNaN(idx)) { goTo(idx); startAuto(); }
            });
        });

        heroEl.addEventListener('mouseenter', function () { paused = true; });
        heroEl.addEventListener('mouseleave', function () { paused = false; });

        document.addEventListener('keydown', function (e) {
            var rect = heroEl.getBoundingClientRect();
            var visible = rect.bottom > 0 && rect.top < window.innerHeight;
            if (!visible) return;
            if (e.key === 'ArrowLeft') { goTo(current - 1); startAuto(); }
            else if (e.key === 'ArrowRight') { goTo(current + 1); startAuto(); }
        });

        var touchStartX = 0, touchStartY = 0;
        heroEl.addEventListener('touchstart', function (e) {
            var t = e.touches[0];
            touchStartX = t.clientX; touchStartY = t.clientY;
        }, { passive: true });

        heroEl.addEventListener('touchend', function (e) {
            if (!touchStartX) return;
            var t = e.changedTouches[0];
            var dx = t.clientX - touchStartX;
            var dy = t.clientY - touchStartY;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                if (dx < 0) goTo(current + 1); else goTo(current - 1);
                startAuto();
            }
            touchStartX = 0; touchStartY = 0;
        }, { passive: true });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopAuto(); else startAuto();
        });

        title.classList.add('is-animating');
        sub.classList.add('is-animating');
        startAuto();
    }

    /* 4. 丝绸之路概况弹窗 */
    function initOverview() {
        var openBtn = document.getElementById('openOverview');
        var overlay = document.getElementById('overviewOverlay');
        var closeBtn = document.getElementById('overviewClose');
        if (!openBtn || !overlay || !closeBtn) return;

        function openOverview() {
            overlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        }

        function closeOverview() {
            overlay.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        openBtn.addEventListener('click', openOverview);
        closeBtn.addEventListener('click', closeOverview);

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeOverview();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
                closeOverview();
            }
        });
    }

    /* 5. 初始化 */
    document.addEventListener('DOMContentLoaded', function () {
        splitHeroTitle();
        initHeroCarousel();
        initOverview();
        onScroll();
    });

    window.SilkRoadHero = {
        splitHeroTitle: splitHeroTitle,
        onScroll: onScroll
    };
})();