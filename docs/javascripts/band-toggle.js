// Collapse the per-band rows that follow a table row marked with
// <span class="band-toggle">; clicking that row shows or hides them.
function initBandToggles() {
  document.querySelectorAll(".band-toggle").forEach(function (marker) {
    var header = marker.closest("tr");
    if (!header || header.dataset.bandToggle) return;
    header.dataset.bandToggle = "1";

    var rows = [];
    var row = header.nextElementSibling;
    while (row && !row.querySelector("td:first-child strong, .sep, .band-toggle")) {
      rows.push(row);
      row = row.nextElementSibling;
    }
    if (!rows.length) return;

    header.classList.add("band-toggle-row");
    rows.forEach(function (r) { r.hidden = true; });
    header.addEventListener("click", function (event) {
      if (event.target.closest("a")) return;
      var open = header.classList.toggle("open");
      rows.forEach(function (r) { r.hidden = !open; });
    });
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(initBandToggles);
} else {
  document.addEventListener("DOMContentLoaded", initBandToggles);
}
