/* main.js — 共通スクリプト */
(function () {
  'use strict';

  // =====================
  // ヘッダー: スクロールでスタイル変更
  // =====================
  function initScrollHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // =====================
  // ハンバーガーメニュー
  // =====================
  function initHamburger() {
    const btn = document.querySelector('.hamburger');
    const navList = document.querySelector('.site-nav__list');
    if (!btn || !navList) return;

    btn.addEventListener('click', function () {
      const isOpen = btn.classList.toggle('is-open');
      navList.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // メニュー内リンクをクリックで閉じる
    navList.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        btn.classList.remove('is-open');
        navList.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Escapeキーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.classList.contains('is-open')) {
        btn.classList.remove('is-open');
        navList.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        btn.focus();
      }
    });
  }

  // =====================
  // スクロールでフェードイン（カテゴリカード）
  // =====================
  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    // prefers-reduced-motion の場合はすぐ表示
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // 初期スタイル
    targets.forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease ' + (i * 0.08) + 's, transform 0.5s ease ' + (i * 0.08) + 's';
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'none';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // =====================
  // アクティブなナビリンクのマーク
  // =====================
  function initActiveNav() {
    const links = document.querySelectorAll('.nav-link[href]');
    const current = window.location.pathname;

    links.forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href) return;

      // トップページ
      if (href === '/' || href === '/index.html' || href === '../index.html') {
        if (current === '/' || current.endsWith('/index.html') || current.endsWith('/')) {
          link.classList.add('is-active');
        }
        return;
      }

      if (current.includes(href.replace('../', '/').replace('./', '/'))) {
        link.classList.add('is-active');
      }
    });
  }

  // =====================
  // コードコピーボタン（詳細ページ用）
  // =====================
  function initCodeCopy() {
    const blocks = document.querySelectorAll('.code-block');
    if (!blocks.length) return;

    blocks.forEach(function (block) {
      const btn = block.querySelector('.code-copy-btn');
      const code = block.querySelector('code');
      if (!btn || !code) return;

      btn.addEventListener('click', function () {
        const text = code.textContent || '';
        navigator.clipboard.writeText(text).then(function () {
          const original = btn.textContent;
          btn.textContent = 'コピーしました';
          btn.disabled = true;
          setTimeout(function () {
            btn.textContent = original;
            btn.disabled = false;
          }, 2000);
        }).catch(function () {
          // clipboard API 非対応のフォールバック
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          btn.textContent = 'コピーしました';
          setTimeout(function () { btn.textContent = 'コピー'; }, 2000);
        });
      });
    });
  }

  // =====================
  // 初期化
  // =====================
  function init() {
    initScrollHeader();
    initHamburger();
    initScrollReveal();
    initActiveNav();
    initCodeCopy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
