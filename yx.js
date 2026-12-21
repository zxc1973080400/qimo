/* yx.js —— 沿线城市：左侧线路切换右侧详情 */
(function () {
    'use strict';

    function init() {
        var rail = document.getElementById('cityRail');
        if (!rail) return;

        var items = rail.querySelectorAll('.rail-item');
        var details = document.querySelectorAll('.city-detail');

        function activate(target) {
            items.forEach(function (btn) {
                btn.classList.toggle('is-active', btn.getAttribute('data-target') === target);
            });
            details.forEach(function (d) {
                d.classList.toggle('is-active', d.getAttribute('data-city') === target);
            });
        }

        items.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var target = btn.getAttribute('data-target');
                if (target) activate(target);
            });
        });

        /* 支持键盘左右切换 */
        rail.addEventListener('keydown', function (e) {
            if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
            var list = Array.prototype.slice.call(items);
            var idx = list.indexOf(document.activeElement);
            if (idx === -1) return;
            e.preventDefault();
            var next = e.key === 'ArrowDown' ? idx + 1 : idx - 1;
            if (next < 0) next = list.length - 1;
            if (next >= list.length) next = 0;
            list[next].focus();
            list[next].click();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();