// Wealth Management — Roth IRA static site
// Leads are stored in this browser (localStorage) in this static copy.
// The Muse version saves them in a server advisor inbox instead.
// The keyword gate below is a simple privacy screen, not strong security:
// anyone who knows the keyword "empowering" can open the list in this browser.
(function () {
  'use strict';

  var KEYWORD = 'empowering';
  var STORAGE_KEY = 'wealth-management-roth-ira-leads';
  var ADVISOR_PHONE = '+14082235769';
  var ADVISOR_DISPLAY = '(408) 223-5769';

  function $(id) { return document.getElementById(id); }
  function money(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }
  function loadLeads() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function saveLeads(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
  }

  // Count-up stats
  var counters = document.querySelectorAll('.count');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 900, 1);
      el.textContent = Math.round(target * p).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = target.toLocaleString('en-US');
    } else {
      requestAnimationFrame(step);
    }
  }
  counters.forEach(animateCount);

  // Age -> 2026 limit hint
  var ageInput = $('age');
  var limitHint = $('limitHint');
  if (ageInput) {
    ageInput.addEventListener('input', function () {
      var age = parseInt(ageInput.value, 10);
      if (!age || age < 0) {
        limitHint.textContent = 'Enter your age to see your 2026 Roth IRA limit.';
        return;
      }
      var limit = age >= 50 ? 8600 : 7500;
      limitHint.textContent = 'Your 2026 Roth IRA limit: ' + money(limit) +
        (age >= 50 ? ' (includes the $1,100 catch-up at age 50+).' : ' (under age 50).');
    });
  }

  // Calculator
  var monthlyEl = $('monthly'), yearsEl = $('years'), returnEl = $('returnRate');
  var canvas = $('growthChart');
  function calc() {
    var monthly = parseFloat(monthlyEl.value);
    var years = parseInt(yearsEl.value, 10);
    var annual = parseFloat(returnEl.value) / 100;
    $('monthlyOut').textContent = money(monthly) + ' / month';
    $('yearsOut').textContent = years + (years === 1 ? ' year' : ' years');
    $('returnOut').textContent = returnEl.value + '% per year';

    var months = years * 12;
    var r = annual / 12;
    var contrib = monthly * months;
    var total;
    if (r === 0) {
      total = contrib;
    } else {
      total = monthly * ((Math.pow(1 + r, months) - 1) / r);
    }
    var growth = Math.max(total - contrib, 0);
    $('totalOut').textContent = money(total);
    $('contribOut').textContent = money(contrib);
    $('growthOut').textContent = money(growth);
    drawChart(monthly, years, annual, contrib, total);
  }
  function drawChart(monthly, years, annual, contrib, total) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fffdf4'; ctx.fillRect(0, 0, W, H);
    var padL = 56, padR = 18, padT = 18, padB = 34;
    var maxVal = Math.max(total, 1);
    function x(year) { return padL + (year / Math.max(years, 1)) * (W - padL - padR); }
    function y(val) { return H - padB - (val / maxVal) * (H - padT - padB); }
    // axes
    ctx.strokeStyle = '#cbd8cd'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();
    ctx.fillStyle = '#5a6b5e'; ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(money(maxVal), 4, padT + 4);
    ctx.fillText('$0', 4, H - padB);
    ctx.fillText('Year 0', padL, H - 12);
    ctx.fillText('Year ' + years, W - padR - 48, H - 12);
    // contributions line (gold) and total line (green)
    function series(getVal, color, width) {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
      for (var yr = 0; yr <= years; yr++) {
        var px = x(yr), py = y(getVal(yr));
        if (yr === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    function contribAt(yr) { return monthly * 12 * yr; }
    function totalAt(yr) {
      var m = yr * 12, rr = annual / 12;
      if (rr === 0) return monthly * m;
      return monthly * ((Math.pow(1 + rr, m) - 1) / rr);
    }
    series(contribAt, '#c9a227', 3);
    series(totalAt, '#0f4d2e', 4);
    ctx.fillStyle = '#0f4d2e'; ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText('Estimated total', padL + 8, padT + 16);
    ctx.fillStyle = '#8a6d00'; ctx.fillText('Contributions', padL + 8, padT + 34);
  }
  [monthlyEl, yearsEl, returnEl].forEach(function (el) {
    if (el) el.addEventListener('input', calc);
  });
  calc();

  // Lead form
  var form = $('leadForm');
  var formError = $('formError');
  var confirmation = $('confirmation');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = $('fullName').value.trim();
      var age = parseInt($('age').value, 10);
      var phone = $('phone').value.trim();
      if (!name || !age || age < 18 || age > 100 || !phone) {
        formError.hidden = false;
        formError.textContent = 'Please fill in your full name, an age between 18 and 100, and a phone number.';
        return;
      }
      formError.hidden = true;
      var lead = {
        name: name,
        age: age,
        phone: phone,
        limit: age >= 50 ? 8600 : 7500,
        date: new Date().toISOString().slice(0, 10)
      };
      var leads = loadLeads();
      leads.unshift(lead);
      saveLeads(leads);

      $('confirmName').textContent = name;
      var smsBody = 'Hi Lila, I would like to open a Roth IRA. My name is ' + name +
        ', I am ' + age + ', and my phone is ' + phone + '. Please call me back.';
      $('textLila').href = 'sms:' + ADVISOR_PHONE + '?&body=' + encodeURIComponent(smsBody);
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
      renderLeads();
    });
  }
  var anotherBtn = $('anotherRequest');
  if (anotherBtn) {
    anotherBtn.addEventListener('click', function () {
      confirmation.hidden = true;
      form.hidden = false;
      form.reset();
      limitHint.textContent = 'Enter your age to see your 2026 Roth IRA limit.';
    });
  }

  // Keyword-gated callback list
  var keywordInput = $('keywordInput');
  var keywordError = $('keywordError');
  var keywordBox = $('keywordBox');
  var leadListBox = $('leadListBox');
  var leadList = $('leadList');
  var noLeads = $('noLeads');

  function renderLeads() {
    var leads = loadLeads();
    $('leadCount').textContent = leads.length ? '(' + leads.length + ')' : '';
    leadList.innerHTML = '';
    noLeads.hidden = leads.length > 0;
    leads.forEach(function (lead) {
      var li = document.createElement('li');
      var strong = document.createElement('strong');
      strong.textContent = lead.name + ' — age ' + lead.age;
      var meta = document.createElement('div');
      meta.textContent = '2026 limit ' + money(lead.limit) + ' · ' + (lead.date || '');
      var phoneLink = document.createElement('a');
      phoneLink.href = 'tel:' + lead.phone.replace(/[^0-9+]/g, '');
      phoneLink.textContent = lead.phone;
      li.appendChild(strong);
      li.appendChild(meta);
      li.appendChild(phoneLink);
      leadList.appendChild(li);
    });
  }

  var unlockBtn = $('unlockBtn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', function () {
      var entered = (keywordInput.value || '').trim().toLowerCase();
      if (entered === KEYWORD) {
        keywordError.hidden = true;
        keywordBox.hidden = true;
        leadListBox.hidden = false;
        renderLeads();
      } else {
        keywordError.hidden = false;
      }
    });
    keywordInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); unlockBtn.click(); }
    });
  }
  var lockBtn = $('lockBtn');
  if (lockBtn) {
    lockBtn.addEventListener('click', function () {
      leadListBox.hidden = true;
      keywordBox.hidden = false;
      keywordInput.value = '';
      keywordError.hidden = true;
    });
  }
})();
