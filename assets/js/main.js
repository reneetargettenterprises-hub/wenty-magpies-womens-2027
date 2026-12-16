document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      var expanded = nav.classList.contains("open");
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var more = document.querySelector(".has-more");
  var moreBtn = document.querySelector(".more-toggle");
  if (more && moreBtn) {
    moreBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      more.classList.toggle("open");
      moreBtn.setAttribute("aria-expanded", more.classList.contains("open") ? "true" : "false");
    });
    document.addEventListener("click", function () { more.classList.remove("open"); });
    more.querySelectorAll(".more-menu a").forEach(function (a) {
      a.addEventListener("click", function () { more.classList.remove("open"); });
    });
  }

  initPlaybookGate();
  initJoinForm();
  renderSeasonCalendar();
});

/* Playbook password gate — SHA-256 check, remembers unlock for the session.
   NOTE: this is obfuscation, not real security (static site). */
function initPlaybookGate() {
  var gate = document.getElementById("gate");
  if (!gate) return;
  var HASH = "01bb35ada8993b5bd0b2729232c0b3a0e8125ffeeeeaa32121748ff0e40e69a0"; // "flock2027"
  function unlock() {
    gate.classList.add("hidden");
    document.body.classList.remove("locked");
    try { sessionStorage.setItem("magpies-playbook", "1"); } catch (e) {}
  }
  if (sessionStorage.getItem("magpies-playbook") === "1") { unlock(); return; }
  document.body.classList.add("locked");
  var input = document.getElementById("gate-password");
  var err = document.getElementById("gate-error");
  document.getElementById("gate-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var buf = new TextEncoder().encode(input.value);
    crypto.subtle.digest("SHA-256", buf).then(function (h) {
      var hex = Array.from(new Uint8Array(h)).map(function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      if (hex === HASH) { unlock(); } else { err.textContent = "Incorrect password — ask a coach if you've forgotten it."; input.value = ""; }
    });
  });
}

/* Join the Flock EOI form — composes an email to the club (static site, no backend). */
function initJoinForm() {
  var form = document.getElementById("eoi-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var lines = [
      "Name: " + (d.get("name") || ""),
      "Email: " + (d.get("email") || ""),
      "Phone: " + (d.get("phone") || ""),
      "Position: " + (d.get("position") || ""),
      "Experience: " + (d.get("experience") || ""),
      "Combine availability: " + (d.get("availability") || ""),
      "Notes: " + (d.get("notes") || "")
    ];
    var mailto = "mailto:join@wentworthvillemagpies.example?subject=" +
      encodeURIComponent("Join the Flock — 2027 Combine EOI: " + (d.get("name") || "")) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = mailto;
    var ok = document.getElementById("eoi-sent");
    if (ok) ok.style.display = "block";
  });
}

function renderSeasonCalendar() {
  var host = document.getElementById("season-calendar");
  if (!host || !window.MAGPIES_FIXTURES_2027) return;

  var fixtures = window.MAGPIES_FIXTURES_2027;
  var byDay = {};
  fixtures.forEach(function (f) {
    if (!f.date) return;
    (byDay[f.date] = byDay[f.date] || []).push(f);
  });

  var months = [
    { y: 2027, m: 4, name: "May 2027" },
    { y: 2027, m: 5, name: "June 2027" },
    { y: 2027, m: 6, name: "July 2027" },
    { y: 2027, m: 7, name: "August 2027" }
  ];

  var html = "";
  months.forEach(function (mo) {
    var firstDow = new Date(Date.UTC(mo.y, mo.m, 1)).getUTCDay(); // 0=Sun
    var daysInMonth = new Date(Date.UTC(mo.y, mo.m + 1, 0)).getUTCDate();
    html += '<div class="cal-month"><h3>' + mo.name + "</h3>";
    html += '<div class="cal-grid"><span class="cal-dow">S</span><span class="cal-dow">M</span><span class="cal-dow">T</span><span class="cal-dow">W</span><span class="cal-dow">T</span><span class="cal-dow">F</span><span class="cal-dow">S</span>';
    for (var i = 0; i < firstDow; i++) html += '<span class="cal-day empty"></span>';
    for (var d = 1; d <= daysInMonth; d++) {
      var key = mo.y + "-" + String(mo.m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      var evs = byDay[key];
      var cls = "cal-day";
      var label = "";
      if (evs && evs.length) {
        var f = evs[0];
        if (f.type === "bye") { cls += " bye"; label = "R" + f.round + " · Bye"; }
        else if (f.type === "home") { cls += " home"; label = "R" + f.round + " · vs " + f.away + (f.koLocal ? " · " + f.koLocal : ""); }
        else { cls += " away"; label = "R" + f.round + " · vs " + f.home + (f.koLocal ? " · " + f.koLocal : ""); }
      }
      html += '<span class="' + cls + '"' + (label ? ' title="' + label.replace(/"/g, "") + '"' : "") + ">" + d + (label ? '<em>' + label + "</em>" : "") + "</span>";
    }
    html += "</div></div>";
  });

  host.innerHTML =
    '<div class="cal-legend">' +
    '<span><i class="dot home"></i> Home</span>' +
    '<span><i class="dot away"></i> Away</span>' +
    '<span><i class="dot bye"></i> Bye</span>' +
    "</div>" +
    '<div class="cal-months">' + html + "</div>";
}
