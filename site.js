// Shared by every page: copyright year and the contact email.
// The address is assembled here so it is not written out in the page source.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var address = ['adedigbaheritage16', 'gmail.com'].join('@');
  document.querySelectorAll('a.mail').forEach(function (link) {
    link.href = 'mailto:' + address;
  });
})();
