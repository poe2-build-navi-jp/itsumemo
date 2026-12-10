// イツメモ 公式サイト
// ・ヘッダーの線、ホーム画面の再現（今日やった）、色のスライダー、スマホ下部のボタン、目次の現在地

(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 目安とくらべた状態。サイト上の再現用のしきい値。
  // 目安の4分の3を過ぎたら黄、目安を過ぎたら赤。
  function stateOf(elapsed, target) {
    if (elapsed === null) return 'none';
    if (elapsed > target) return 'red';
    if (elapsed >= Math.ceil(target * 0.75)) return 'yellow';
    return 'green';
  }

  function paint(card, elapsed, target) {
    card.classList.remove('is-green', 'is-yellow', 'is-red', 'is-none');
    card.classList.add('is-' + stateOf(elapsed, target));
  }

  // ---------- ヘッダー：スクロールしたら下線 ----------
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- ホーム画面の再現 ----------
  var list = document.getElementById('demo-list');
  if (list) {
    var live = document.getElementById('demo-live');
    var resetBtn = document.getElementById('demo-reset');
    var cards = Array.prototype.slice.call(list.querySelectorAll('.ph-card'));

    var initial = cards.map(function (card) {
      var raw = card.getAttribute('data-elapsed');
      return raw === '' ? null : Number(raw);
    });

    var setDays = function (card, elapsed) {
      var days = card.querySelector('.ph-days');
      if (elapsed === null) {
        days.innerHTML = '<em>―</em>記録なし';
      } else {
        days.innerHTML = '<em>' + elapsed + '</em>日前';
      }
    };

    var render = function (card, elapsed) {
      var target = Number(card.getAttribute('data-target'));
      setDays(card, elapsed);
      paint(card, elapsed, target);
      card.classList.remove('is-pop');
    };

    cards.forEach(function (card, i) { render(card, initial[i]); });

    var countDown = function (card, from, done) {
      if (reduceMotion || from === null || from === 0) { done(); return; }
      var em = card.querySelector('.ph-days em');
      var start = null;
      var duration = Math.min(700, 250 + from * 4);
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min(1, (t - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        em.textContent = String(Math.round(from * (1 - eased)));
        if (p < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    };

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.ph-done');
      if (!btn) return;
      var card = btn.closest('.ph-card');
      var em = card.querySelector('.ph-days em');
      var current = card.classList.contains('is-none') ? null : Number(em.textContent);

      btn.disabled = true;
      countDown(card, current, function () {
        render(card, 0);
        void card.offsetWidth; // アニメーションをもう一度動かすため
        card.classList.add('is-pop');
        btn.classList.add('is-done');
        btn.textContent = '記録しました';
        setTimeout(function () {
          btn.classList.remove('is-done');
          btn.textContent = '今日やった';
          btn.disabled = false;
        }, 1400);
      });

      if (live) live.textContent = card.getAttribute('data-name') + 'を、今日やったとして記録しました。';
      if (resetBtn) resetBtn.classList.add('is-visible');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        cards.forEach(function (card, i) { render(card, initial[i]); });
        resetBtn.classList.remove('is-visible');
        if (live) live.textContent = '最初の状態にもどしました。';
      });
    }
  }

  // ---------- 色のスライダー ----------
  var range = document.getElementById('meter-range');
  if (range) {
    var meterCard = document.getElementById('meter-card');
    var meterNum = document.getElementById('meter-num');
    var meterMsg = document.getElementById('meter-msg');
    var target = 90;
    var max = Number(range.max);
    var yellowFrom = Math.ceil(target * 0.75);
    var pct = function (v) { return (v / max * 100).toFixed(2) + '%'; };

    range.style.setProperty('--track',
      'linear-gradient(90deg, #2f8f4e 0, #2f8f4e ' + pct(yellowFrom - 0.5) +
      ', #e6ad1d ' + pct(yellowFrom - 0.5) + ', #e6ad1d ' + pct(target + 0.5) +
      ', #c4412f ' + pct(target + 0.5) + ', #c4412f 100%)');

    var messages = {
      green: ['g', 'まだ大丈夫。'],
      yellow: ['y', 'そろそろ替えどき。'],
      red: ['r', '目安を過ぎています。']
    };

    var update = function () {
      var v = Number(range.value);
      meterNum.textContent = String(v);
      paint(meterCard, v, target);
      var m = messages[stateOf(v, target)];
      meterMsg.className = 'meter-msg ' + m[0];
      meterMsg.textContent = m[1];
      range.setAttribute('aria-valuetext', v + '日前');
    };
    range.addEventListener('input', update);
    update();
  }

  // ---------- ロック画面の日付を今日に ----------
  var today = document.querySelector('[data-today]');
  if (today) {
    var d = new Date();
    var week = ['日', '月', '火', '水', '木', '金', '土'];
    today.textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + week[d.getDay()] + '曜日';
  }

  // ---------- スマホ下部のダウンロードボタン ----------
  var sticky = document.getElementById('sticky-cta');
  var heroCta = document.getElementById('hero-cta');
  var finalCta = document.getElementById('final-cta');
  if (sticky && heroCta && 'IntersectionObserver' in window) {
    var seen = { hero: true, final: false };
    var sync = function () {
      var show = !seen.hero && !seen.final;
      sticky.classList.toggle('is-shown', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      sticky.tabIndex = show ? 0 : -1;
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === heroCta) seen.hero = en.isIntersecting || en.boundingClientRect.top > 0;
        if (en.target === finalCta) seen.final = en.isIntersecting;
      });
      sync();
    });
    io.observe(heroCta);
    if (finalCta) io.observe(finalCta);
  }

  // ---------- 目次：いま読んでいる節に印 ----------
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var visible = {};
    var tocIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var firstId = null;
      tocLinks.some(function (a) {
        var id = a.getAttribute('href').slice(1);
        if (visible[id]) { firstId = id; return true; }
        return false;
      });
      if (!firstId) return;
      tocLinks.forEach(function (a) { a.classList.remove('is-current'); });
      byId[firstId].classList.add('is-current');
    }, { rootMargin: '-80px 0px -55% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) tocIo.observe(el);
    });
  }
})();
