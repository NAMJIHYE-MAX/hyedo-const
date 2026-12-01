/* HYEDO CONSTRUCTION — 2026 renewal */
(function () {
  'use strict';

  /* ---------- language (ko / en) ---------- */
  var LANG = /^en/i.test(document.documentElement.lang || 'ko') ? 'en' : 'ko';
  var T = LANG === 'en' ? {
    agree: 'Please agree to the collection and use of your details.',
    subject: '[Website enquiry] ',
    company: 'Company / organisation: ',
    name: 'Contact name: ',
    phone: 'Phone: ',
    email: 'E-mail: ',
    body: 'Message:',
    footer: '— Sent from the enquiry form on the HYEDO CONSTRUCTION website',
    open: 'Open menu',
    close: 'Close menu'
  } : {
    agree: '개인정보 수집·이용에 동의해 주세요.',
    subject: '[홈페이지 문의] ',
    company: '회사·기관명: ',
    name: '담당자: ',
    phone: '연락처: ',
    email: '이메일: ',
    body: '문의 내용:',
    footer: '— 혜도건설(주) 홈페이지 문의 양식에서 작성',
    open: '메뉴 열기',
    close: '메뉴 닫기'
  };

  /* ---------- mobile nav ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? T.close : T.open);
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- records: filter + search ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardGrid .card'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('#recordBody tr'));
  var search = document.getElementById('recordSearch');
  var countEl = document.getElementById('recordCount');
  var emptyEl = document.getElementById('recordEmpty');
  var active = 'all';

  function q() {
    return (search && search.value ? search.value : '').trim().toLowerCase();
  }

  function apply() {
    var term = q();
    var shownRows = 0;

    rows.forEach(function (row) {
      var okCat = active === 'all' || row.getAttribute('data-cat') === active;
      var okText = !term || row.textContent.toLowerCase().indexOf(term) !== -1;
      var show = okCat && okText;
      row.style.display = show ? '' : 'none';
      if (show) shownRows++;
    });

    cards.forEach(function (card) {
      var okCat = active === 'all' || card.getAttribute('data-cat') === active;
      var okText = !term || card.textContent.toLowerCase().indexOf(term) !== -1;
      card.style.display = (okCat && okText) ? '' : 'none';
      if (okCat && okText) card.classList.add('in');
    });

    if (countEl) countEl.innerHTML = '<b>' + shownRows + '</b>건 표시';
    if (emptyEl) emptyEl.style.display = shownRows ? 'none' : 'block';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-on'); });
      chip.classList.add('is-on');
      active = chip.getAttribute('data-filter');
      apply();
    });
  });

  if (search) {
    var t;
    search.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(apply, 90);
    });
  }

  if (rows.length) apply();

  /* ---------- inquiry form -> mail app ---------- */
  var form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#f-name');
      var phone = form.querySelector('#f-phone');
      var body = form.querySelector('#f-body');
      var agree = form.querySelector('#f-agree');
      var company = form.querySelector('#f-company');
      var email = form.querySelector('#f-email');

      if (!name.value.trim()) { name.focus(); name.reportValidity(); return; }
      if (!phone.value.trim()) { phone.focus(); phone.reportValidity(); return; }
      if (!body.value.trim()) { body.focus(); body.reportValidity(); return; }
      if (agree && !agree.checked) { agree.focus(); alert(T.agree); return; }

      var subject = T.subject + (company.value.trim() || name.value.trim());
      var lines = [
        T.company + company.value.trim(),
        T.name + name.value.trim(),
        T.phone + phone.value.trim(),
        T.email + email.value.trim(),
        '',
        T.body,
        body.value.trim(),
        '',
        T.footer
      ];
      window.location.href = 'mailto:hyedoco@hanmail.net'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
