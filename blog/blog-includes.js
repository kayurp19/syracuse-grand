/* ============================================================
   SYRACUSE GRAND — Blog page chrome (header, footer, mobile bar)
   This is a sibling of /includes.js with parent-relative paths
   so blog posts at /blog/*.html can use the same shared chrome.
   ============================================================ */

const BOOKING_URL = "https://reservations.verticalbooking.com/premium/index.html?id_albergo=29493&dc=3887&lingua_int=usa&id_stile=22079";
const PHONE       = "(315) 701-4400";
const PHONE_TEL   = "tel:+13157014400";
const ADDRESS_1   = "136 Transistor Pkwy";
const ADDRESS_2   = "Liverpool, NY 13088";

const NAV = [
  { href: "../index.html",      label: "Home"       },
  { href: "../rooms.html",      label: "Rooms"      },
  { href: "../amenities.html",  label: "Amenities"  },
  { href: "../meetings.html",   label: "Meetings"   },
  { href: "../groups.html",     label: "Groups"     },
  { href: "../local-area.html", label: "Local Area" },
  { href: "./index.html",       label: "Journal"    },
  { href: "../contact.html",    label: "Contact"    },
];

const LOGO_IMG = `
  <img class="logo-mark logo-mark--gold" src="../assets/images/logo-mark.png" alt="Syracuse Grand" width="32" height="45">
  <img class="logo-mark logo-mark--white" src="../assets/images/logo-mark-white.png" alt="" aria-hidden="true" width="32" height="45">`;

const ARROW_SVG = `<svg class="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`;

function renderHeader(transparent = false) {
  const cls = transparent ? "header header--transparent" : "header header--solid";
  return `
  <header class="${cls}" ${transparent ? '' : 'data-solid="true"'}>
    <div class="container header__inner">
      <a href="../index.html" class="header__logo" aria-label="Syracuse Grand home">
        <span class="header__logo-mark">${LOGO_IMG}</span>
        <span class="header__logo-text">SYRACUSE GRAND</span>
      </a>
      <nav class="header__nav" aria-label="Primary">
        ${NAV.map(n => `<a href="${n.href}" data-nav>${n.label}</a>`).join('')}
      </nav>
      <a class="btn btn--gold header__cta" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Book Now ${ARROW_SVG}</a>
      <button class="header__menu-btn" aria-label="Open menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
  </header>
  <nav class="mobile-nav" aria-label="Mobile">
    <button class="mobile-nav__close" aria-label="Close menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    ${NAV.map(n => `<a href="${n.href}" data-nav>${n.label}</a>`).join('')}
    <a class="btn btn--gold" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Book Now</a>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <a href="../index.html" class="footer__logo">
            <span class="footer__logo-mark"><img src="../assets/images/logo-mark.png" alt="Syracuse Grand" width="36" height="50"></span>
            <span class="footer__logo-text">SYRACUSE GRAND</span>
          </a>
          <p style="font-size: 14px; line-height: 1.7; max-width: 36ch;">A modern, welcoming hotel in Liverpool, NY — minutes from the airport, Destiny USA, and Syracuse University.</p>
        </div>
        <div>
          <h4>Visit</h4>
          <ul>
            <li>${ADDRESS_1}</li>
            <li>${ADDRESS_2}</li>
            <li><a href="${PHONE_TEL}">${PHONE}</a></li>
          </ul>
        </div>
        <div>
          <h4>Stay</h4>
          <ul>
            <li><a href="/rooms">Rooms</a></li>
            <li><a href="/amenities">Amenities</a></li>
            <li><a href="/meetings">Meetings</a></li>
            <li><a href="/groups">Groups</a></li>
          </ul>
        </div>
        <div>
          <h4>Hotels in Syracuse</h4>
          <ul>
            <li><a href="/hotels-syracuse-ny">Hotels in Syracuse, NY</a></li>
            <li><a href="/hotels-liverpool-ny">Hotels in Liverpool, NY</a></li>
            <li><a href="/hotels-near-syracuse-airport">Near Syracuse Airport</a></li>
            <li><a href="/hotels-near-destiny-usa">Near Destiny USA</a></li>
            <li><a href="/hotels-near-syracuse-university">Near Syracuse University</a></li>
            <li><a href="/local-area">Things to do in Syracuse</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© <span data-year></span> Syracuse Grand. All rights reserved.</span>
        <span>Liverpool, New York · Central NY</span>
        <span><a href="/privacy">Privacy Policy</a> · <a href="/cookies">Cookie Policy</a> · <a href="#" data-cookie-settings>Cookie Settings</a></span>
      </div>
    </div>
  </footer>
  <div class="mobile-book">
    <a class="btn btn--ghost-light" href="${PHONE_TEL}" style="border-color: rgba(255,255,255,.4); color:#fff;">Call</a>
    <a class="btn btn--gold" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Book Now</a>
  </div>`;
}

(function () {
  const headerSlot = document.querySelector('[data-include="header"]');
  const footerSlot = document.querySelector('[data-include="footer"]');
  const transparent = headerSlot && headerSlot.dataset.transparent === "true";
  if (headerSlot) headerSlot.outerHTML = renderHeader(transparent);
  if (footerSlot) footerSlot.outerHTML = renderFooter();

  document.querySelectorAll('[data-booking]').forEach(a => {
    a.setAttribute('href', BOOKING_URL);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });
  document.addEventListener('click', e => {
    const a=e.target.closest?.('a');
    if(a && a.hostname==='reservations.verticalbooking.com')
      window.gtag?.('event','book_now',{link_url:a.href,link_text:a.textContent.trim().slice(0,60)});
  });
})();
