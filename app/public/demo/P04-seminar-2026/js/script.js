/* ============================================
   P04 Seminar 2026 — Countdown Timer
   Target: Sep 12, 2026 10:00 JST
   ============================================ */

(function () {
  "use strict";

  var target = new Date("2026-09-12T10:00:00+09:00").getTime();

  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minsEl = document.getElementById("cd-mins");
  var secsEl = document.getElementById("cd-secs");

  function pad(n, len) {
    return String(n).padStart(len || 2, "0");
  }

  function tick() {
    var now = Date.now();
    var diff = target - now;

    if (diff <= 0) {
      daysEl.textContent = "000";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var secs = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days, 3);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);

    requestAnimationFrame(tick);
  }

  tick();
})();
