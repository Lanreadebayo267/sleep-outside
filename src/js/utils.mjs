// src/js/utils.mjs
export function loadHeaderFooter() {
  const headerTarget = document.getElementById('site-header');
  const footerTarget = document.getElementById('site-footer');

  if (headerTarget) {
    headerTarget.innerHTML = `
      <header class="site-header container">
        <a href="/"><h2>NaijaExplorer</h2></a>
        <nav><!-- add nav links --></nav>
      </header>
    `;
  }
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="site-footer container">
        <p>&copy; ${new Date().getFullYear()} Your Site</p>
      </footer>
    `;
  }
}

export function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}