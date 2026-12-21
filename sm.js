/* sm.js —— 商货分类筛选 + 商队路线视频弹窗 */
(function () {
    'use strict';

    /* ================= 1. 商货分类筛选 ================= */
    function initFilter() {
        var filterWrap = document.getElementById('goodsFilter');
        var grid = document.getElementById('shelfGrid');
        if (!filterWrap || !grid) return;

        var buttons = filterWrap.querySelectorAll('.filter-btn');
        var cards = grid.querySelectorAll('.shelf-card');

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var filter = btn.getAttribute('data-filter');
                buttons.forEach(function (b) {
                    var active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                cards.forEach(function (card) {
                    var cat = card.getAttribute('data-cat');
                    var show = (filter === 'all' || cat === filter);
                    card.classList.toggle('is-hidden', !show);
                });
            });
        });
    }

    /* ================= 2. 商队路线视频弹窗 ================= */
    function initVideo() {
        var overlay = document.createElement('div');
        overlay.className = 'route-video-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', '商队路线视频');

        var dialog = document.createElement('div');
        dialog.className = 'route-video-dialog';

        var closeBtn = document.createElement('button');
        closeBtn.className = 'route-video-close';
        closeBtn.setAttribute('type', 'button');
        closeBtn.setAttribute('aria-label', '关闭视频');
        closeBtn.innerHTML = '&times;';

        var titleEl = document.createElement('h3');
        titleEl.className = 'route-video-title';

        var videoEl = document.createElement('video');
        videoEl.className = 'route-video-player';
        videoEl.setAttribute('controls', '');
        videoEl.setAttribute('playsinline', '');
        videoEl.setAttribute('preload', 'metadata');

        var fallbackEl = document.createElement('p');
        fallbackEl.className = 'route-video-fallback';
        fallbackEl.textContent = '视频暂未找到，请检查视频文件路径是否正确。';
        fallbackEl.style.display = 'none';

        dialog.appendChild(closeBtn);
        dialog.appendChild(titleEl);
        dialog.appendChild(videoEl);
        dialog.appendChild(fallbackEl);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        var currentVideoUrl = '';

        function openVideo(nodeName, videoUrl) {
            titleEl.textContent = nodeName + ' · 影像';
            fallbackEl.style.display = 'none';
            videoEl.style.display = 'block';

            videoEl.pause();
            videoEl.removeAttribute('src');
            videoEl.load();

            currentVideoUrl = videoUrl || '';
            if (currentVideoUrl) {
                videoEl.src = currentVideoUrl;
                var playPromise = videoEl.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(function () { /* 自动播放被拦截 */ });
                }
            } else {
                showFallback();
            }

            overlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        }

        function showFallback() {
            videoEl.style.display = 'none';
            fallbackEl.style.display = 'block';
        }

        function closeVideo() {
            overlay.classList.remove('is-open');
            document.body.style.overflow = '';
            videoEl.pause();
            videoEl.removeAttribute('src');
            videoEl.load();
            currentVideoUrl = '';
        }

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeVideo();
        });
        closeBtn.addEventListener('click', closeVideo);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
                closeVideo();
            }
        });
        videoEl.addEventListener('error', function () {
            if (currentVideoUrl) showFallback();
        });

        var nodes = document.querySelectorAll('.route-node');
        nodes.forEach(function (node) {
            var dot = node.querySelector('.dot');
            var nameEl = node.querySelector('.name');
            if (!dot || !nameEl) return;

            var name = nameEl.textContent.trim();
            var videoUrl = dot.getAttribute('data-video') || '';

            dot.style.cursor = 'pointer';
            dot.setAttribute('tabindex', '0');
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', '查看' + name + '路线视频');

            function activate() {
                openVideo(name, videoUrl);
            }
            dot.addEventListener('click', activate);
            dot.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate();
                }
            });
        });
    }

    /* ================= 3. 滚动显现 ================= */
    function initReveal() {
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;
        var reveals = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            reveals.forEach(function (el) { el.classList.add('visible'); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(function (el) { io.observe(el); });
    }

    /* ================= 初始化 ================= */
    function init() {
        initFilter();
        initVideo();
        initReveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();