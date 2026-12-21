/* wh.js —— 时间线：点击"汉/唐/元/明"标记弹出时代简介（扩充版） */
(function () {
    'use strict';

    /* 各时代的简介内容 */
    var ERA_DATA = {
        han: {
            tag: '汉',
            title: '佛教东传',
            period: '公元 1 世纪前后',
            body: [
                '<p><strong>背景</strong>：西汉张骞两次出使西域，"凿空"之旅打通了中原与西域的往来。东汉时期，丝绸之路上的商队、使节与僧侣络绎不绝，佛教自天竺经西域传入中原，成为丝路上最重要的精神交流之一。</p>',
                '<p><strong>经过</strong>：佛教最初依附于黄老之学在民间流传，东汉明帝时"永平求法"的传说广为流传，摄摩腾、竺法兰等译经僧东来，洛阳白马寺被视为中国第一座官办佛寺。此后安世高、支娄迦谶等译经僧相继东来，译出大量经典。</p>',
                '<p><strong>影响</strong>：随着僧侣与商队往来，译经、建寺、造像之风渐起，敦煌、云冈、龙门石窟相继开凿，梵音与汉韵交融，形成独特的中国佛教艺术；佛教思想也深刻影响了中国的哲学、文学、音乐与绘画。</p>',
                '<ul>' +
                    '<li><strong>传播路径</strong>：天竺 → 西域 → 河西走廊 → 中原</li>' +
                    '<li><strong>代表人物</strong>：摄摩腾、竺法兰、安世高、支娄迦谶等译经僧</li>' +
                    '<li><strong>重要地标</strong>：洛阳白马寺、敦煌莫高窟、云冈石窟、龙门石窟</li>' +
                    '<li><strong>文化成果</strong>：佛经翻译、石窟艺术、寺院建筑、佛教音乐</li>' +
                    '<li><strong>丝路角色</strong>：僧侣与商队同行，信仰随驼铃东来</li>' +
                '</ul>'
            ].join('')
        },

        tang1: {
            tag: '唐',
            title: '造纸术西渐',
            period: '公元 8 世纪',
            body: [
                '<p><strong>背景</strong>：造纸术是中国古代四大发明之一，东汉蔡伦改进造纸工艺后，纸张逐渐取代竹简与缣帛。唐代造纸技术成熟，原料广泛、工艺精良，为纸张外传奠定了基础。</p>',
                '<p><strong>经过</strong>：公元 751 年怛罗斯之战后，造纸术经撒马尔罕传向阿拉伯世界。阿拉伯人在撒马尔罕、巴格达等地建立纸坊，随后经北非传入欧洲，深刻改变了人类知识传播的方式。</p>',
                '<p><strong>影响</strong>：纸张轻便、廉价、易书写，逐步取代莎草纸与羊皮纸，推动了阿拉伯的学术繁荣与后来欧洲的文艺复兴；书籍得以大规模复制，知识不再为少数人所垄断。</p>',
                '<ul>' +
                    '<li><strong>关键节点</strong>：怛罗斯 → 撒马尔罕 → 巴格达 → 开罗 → 欧洲</li>' +
                    '<li><strong>技术意义</strong>：知识载体革命，书籍得以大规模复制</li>' +
                    '<li><strong>丝路角色</strong>：工匠与技艺随商队、战俘西传</li>' +
                    '<li><strong>历史影响</strong>：推动阿拉伯学术繁荣与欧洲文艺复兴</li>' +
                    '<li><strong>相关城市</strong>：撒马尔罕（造纸术西传关键节点）、巴格达（智慧宫）</li>' +
                '</ul>'
            ].join('')
        },

        tang2: {
            tag: '唐',
            title: '乐舞交融',
            period: '盛唐时期',
            body: [
                '<p><strong>背景</strong>：盛唐长安是当时世界最大的国际都市之一，胡商云集、万国来朝。西域乐舞随商队与使节传入长安，与中原传统乐舞相互激荡。</p>',
                '<p><strong>经过</strong>：龟兹乐、胡旋舞、胡腾舞传入长安，琵琶、箜篌、羯鼓、筚篥等乐器风靡宫廷与市井。唐玄宗设梨园、教坊，宫廷燕乐吸收胡乐元素，形成璀璨的唐代乐舞文化。</p>',
                '<p><strong>影响</strong>：胡汉乐舞在长安城中彼此激荡，宫廷燕乐与民间乐舞相互吸收，形成璀璨的唐代乐舞文化，并随遣唐使传向朝鲜半岛与日本，深刻影响了东亚乐舞的发展。</p>',
                '<ul>' +
                    '<li><strong>传入乐器</strong>：琵琶、箜篌、羯鼓、筚篥</li>' +
                    '<li><strong>代表乐舞</strong>：龟兹乐、胡旋舞、胡腾舞、霓裳羽衣曲</li>' +
                    '<li><strong>文化影响</strong>：唐代燕乐体系、东亚乐舞交流</li>' +
                    '<li><strong>相关机构</strong>：梨园、教坊</li>' +
                    '<li><strong>传播方向</strong>：西域 → 长安 → 朝鲜半岛、日本</li>' +
                '</ul>'
            ].join('')
        },

        yuan: {
            tag: '元',
            title: '天文历法',
            period: '元代',
            body: [
                '<p><strong>背景</strong>：元代欧亚陆路再度畅通，蒙古帝国横跨欧亚，商队、使节、学者往来频繁，阿拉伯天文学家与历算家东来，回回历法、天文仪器与数学知识汇入中原。</p>',
                '<p><strong>经过</strong>：扎马鲁丁等回回天文学家带来阿拉伯天文仪器与历法，元朝设回回司天监。郭守敬等中国学者与回回天文学家合作，编制《授时历》，制造简仪、仰仪等仪器，推动东西方科学互鉴。</p>',
                '<p><strong>影响</strong>：回回历法、阿拉伯数学与天文仪器汇入中原，与中国传统历算相互印证，推动了东西方科学互鉴；《授时历》精度高、使用久，是中国古代历法的集大成之作。</p>',
                '<ul>' +
                    '<li><strong>输入知识</strong>：回回历法、阿拉伯数学、天文仪器</li>' +
                    '<li><strong>代表成果</strong>：《授时历》、简仪、仰仪</li>' +
                    '<li><strong>交流人物</strong>：扎马鲁丁、郭守敬等</li>' +
                    '<li><strong>相关机构</strong>：回回司天监、太史院</li>' +
                    '<li><strong>历史意义</strong>：东西方科学互鉴的典范</li>' +
                '</ul>'
            ].join('')
        },

        ming: {
            tag: '明',
            title: '瓷器远播',
            period: '明清时期',
            body: [
                '<p><strong>背景</strong>：明清时期，景德镇成为全国制瓷中心，青花瓷、青瓷、粉彩、广彩等品种远销海外。海上丝绸之路从泉州、广州、月港等港口出发，连接东南亚、中东与欧洲。</p>',
                '<p><strong>经过</strong>：青花瓷经海上丝路远销中东与欧洲，纹样中融合波斯与伊斯兰元素，成为跨文化审美的典范。景德镇窑工按海外订单定制器形与纹饰，瓷器既是商品，也是文明对话的载体。</p>',
                '<p><strong>影响</strong>：欧洲各国随后竞相仿制，催生了本土制瓷业；青花瓷的蓝白审美、波斯纹样与伊斯兰装饰元素相互融合，成为跨文化审美的典范，欧洲"中国风"（Chinoiserie）随之兴起。</p>',
                '<ul>' +
                    '<li><strong>主要品种</strong>：青花瓷、青瓷、粉彩、广彩</li>' +
                    '<li><strong>外销港口</strong>：泉州、广州、月港</li>' +
                    '<li><strong>文化影响</strong>：波斯纹样入华，欧洲"中国风"兴起</li>' +
                    '<li><strong>代表产地</strong>：景德镇、龙泉</li>' +
                    '<li><strong>贸易网络</strong>：中国 → 东南亚 → 中东 → 欧洲</li>' +
                '</ul>'
            ].join('')
        }
    };

    /* 创建 / 获取弹窗元素 */
    var overlay = document.getElementById('eraOverlay');
    var closeBtn = document.getElementById('eraClose');
    var tagEl = document.getElementById('eraTag');
    var titleEl = document.getElementById('eraTitle');
    var periodEl = document.getElementById('eraPeriod');
    var bodyEl = document.getElementById('eraBody');

    if (!overlay || !closeBtn) return;

    function openEra(key) {
        var data = ERA_DATA[key];
        if (!data) return;
        tagEl.textContent = data.tag;
        titleEl.textContent = data.title;
        periodEl.textContent = data.period;
        bodyEl.innerHTML = data.body;
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closeEra() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeEra);
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeEra();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            closeEra();
        }
    });

    /* 绑定时间线标记点击 */
    var items = document.querySelectorAll('.timeline-item');
    items.forEach(function (item) {
        var era = item.getAttribute('data-era');
        var marker = item.querySelector('.timeline-marker');
        if (!era || !marker) return;

        function activate() { openEra(era); }

        marker.addEventListener('click', activate);
        marker.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
            }
        });
    });

    /* 滚动显现 */
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
        var reveals = document.querySelectorAll('.reveal');
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });
            reveals.forEach(function (el) { io.observe(el); });
        } else {
            reveals.forEach(function (el) { el.classList.add('visible'); });
        }
    }
})();