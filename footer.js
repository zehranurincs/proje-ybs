const footer = document.createElement("footer");
footer.className = "site-footer";
footer.innerHTML = `
  <div class="site-footer-inner">
    <span class="footer-brand" aria-label="Journaling">
      <svg class="footer-flower" viewBox="0 0 40 40" aria-hidden="true">
        <g class="footer-flower-petals">
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(72 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(144 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(216 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(288 20 20)"/>
        </g>
        <circle cx="20" cy="20" r="7" fill="#F7DEA3"/>
      </svg>
      <span>JOURNALING</span>
    </span>
    <p class="footer-tagline">Write it down, keep it forever.</p>
    <div class="footer-socials" aria-label="Social links">
      <a class="footer-social-link" href="https://www.instagram.com/ilykarakas?evlk=ZHZscHNmdXpnM24w" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5"></rect>
          <circle cx="12" cy="12" r="4"></circle>
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"></circle>
        </svg>
      </a>
    </div>
    <div class="footer-divider" aria-hidden="true"></div>
    <p class="footer-credit">Made with ♥ by İlayda &amp; Zehra · 2026</p>
  </div>
`;
document.body.appendChild(footer);
