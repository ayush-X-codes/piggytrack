export function loadCSS(href) {
  if (document.querySelector(`link[data-page-css="${href}"]`)) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.setAttribute = ("data-page-css", href);
  link.href = href;
  document.head.appendChild(link);
}
