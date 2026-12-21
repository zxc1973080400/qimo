/* lightbox.js —— 点击 .zoomable 图片弹出大图与文字说明 */
(function () {
    'use strict';

    /* 1. 创建 DOM */
    var overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '图片预览');

    var dialog = document.createElement('div');
    dialog.className = 'lightbox-dialog';

    var closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.setAttribute('type', 'button');
    closeBtn.setAttribute('aria-label', '关闭预览');
    closeBtn.innerHTML = '&times;';

    var imgEl = document.createElement('img');
    imgEl.className = 'lightbox-img';
    imgEl.setAttribute('alt', '');

    var captionEl = document.createElement('p');
    captionEl.className = 'lightbox-caption';

    dialog.appendChild(closeBtn);
    dialog.appendChild(imgEl);
    dialog.appendChild(captionEl);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    /* 2. 打开 / 关闭 */
    function openLightbox(src, caption, alt) {
        imgEl.src = src;
        imgEl.alt = alt || caption || '';
        captionEl.textContent = caption || alt || '';
        captionEl.style.display = (caption || alt) ? 'block' : 'none';
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closeLightbox() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        imgEl.removeAttribute('src');
    }

    /* 3. 事件绑定 */
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeLightbox();
    });
    closeBtn.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            closeLightbox();
        }
    });

    /* 4. 为所有 .zoomable 图片绑定点击 */
    function bindZoomables() {
        var imgs = document.querySelectorAll('.zoomable');
        imgs.forEach(function (img) {
            if (img.dataset.lightboxBound) return;
            img.dataset.lightboxBound = '1';
            img.style.cursor = 'zoom-in';
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', '查看大图：' + (img.getAttribute('data-zoom') || img.alt || ''));

            function activate() {
                var caption = img.getAttribute('data-zoom') || img.alt || '';
                openLightbox(img.currentSrc || img.src, caption, img.alt);
            }
            img.addEventListener('click', activate);
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate();
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindZoomables);
    } else {
        bindZoomables();
    }

    window.SilkRoadLightbox = { open: openLightbox, close: closeLightbox, bind: bindZoomables };
})();