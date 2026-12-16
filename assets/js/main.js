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

  renderSeasonCalendar();
});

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
        else if (f.type === "home") { cls += " home"; label = "R" + f.round + " · vs " + f.away; }
        else { cls += " away"; label = "R" + f.round + " · vs " + f.home; }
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
