// Shared by every page: copyright year and the contact email.
// The address is assembled here so it is not written out in the page source.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var address = ['adedigbaheritage16', 'gmail.com'].join('@');
  document.querySelectorAll('a.mail').forEach(function (link) {
    link.href = 'mailto:' + address;
  });

  // Home page numbers count the cards on the other pages, so only those pages need editing.
  // If a page cannot be fetched (for example when opened from a folder), the typed number stays.
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var parts = el.getAttribute('data-count').split('|');
    fetch(parts[0])
      .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var n = doc.querySelectorAll(parts[1]).length;
        if (n > 0) el.textContent = n;
      })
      .catch(function () {});
  });
})();
