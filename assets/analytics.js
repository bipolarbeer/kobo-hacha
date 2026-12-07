(function () {
  var ID = "G-5FM8GN4SY8";
  if (!/^G-[A-Z0-9]+$/.test(ID) || ID === "G-XXXXXXXXXX") return;
  if (!/\.github\.io$/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", ID);
})();
