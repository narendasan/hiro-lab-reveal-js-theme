/**
 * HIRO Lab Footer Plugin for Reveal.js
 *
 * Injects a persistent footer with:
 *   - Embodied green → social pink gradient accent line
 *   - HIRO Lab logo (left)
 *   - Presentation title (center)
 *   - CU Boulder logo or slide number (right)
 *
 * Configuration (in Reveal.initialize options):
 *
 *   hirolab: {
 *     title:      'My Presentation',   // footer center text
 *     logoSrc:    'assets/hiro-square.svg',
 *     cuLogoSrc:  'assets/cu-boulder-white.svg',
 *     showCULogo: true,                // false → show slide numbers instead
 *   }
 */

const HiroFooterPlugin = {
  id: 'hiro-footer',

  init(deck) {
    const config  = deck.getConfig();
    const hiro    = config.hirolab || {};

    const title      = hiro.title      || '';
    const logoSrc    = hiro.logoSrc    || 'assets/hiro-square.svg';
    const showCULogo = hiro.showCULogo !== false;
    const cuLogoSrc  = hiro.cuLogoSrc  || 'assets/cu-boulder-white.svg';

    // Build footer HTML
    const rightSlot = showCULogo
      ? `<img class="hiro-footer-cu-logo" src="${cuLogoSrc}" alt="CU Boulder">`
      : `<span class="hiro-footer-slide-number"></span>`;

    const footer = document.createElement('div');
    footer.className = 'hiro-footer';
    footer.innerHTML = `
      <div class="hiro-footer-content">
        <img class="hiro-footer-logo" src="${logoSrc}" alt="HIRO Lab">
        <span class="hiro-footer-title">${title}</span>
        ${rightSlot}
      </div>
    `;

    deck.getRevealElement().appendChild(footer);

    const slideNumberEl = footer.querySelector('.hiro-footer-slide-number');

    function update() {
      const slide   = deck.getCurrentSlide();
      const indices = deck.getIndices();

      // Hide footer on title slides
      const hidden = slide && slide.classList.contains('title-slide');
      footer.setAttribute('data-hidden', hidden ? 'true' : 'false');

      // Update slide number
      if (slideNumberEl) {
        // Count only top-level slides (horizontal)
        const totalH = deck.getHorizontalSlides().length;
        slideNumberEl.textContent = `${indices.h + 1} / ${totalH}`;
      }
    }

    // Set title slide height explicitly so flex spacers can center content.
    // reveal.js doesn't reliably cascade height to position:absolute sections,
    // so height:100% on the section doesn't give flex children anything to fill.
    function fixTitleSlideHeight() {
      const h = deck.getConfig().height || 700;
      document.querySelectorAll('.reveal .slides section.title-slide').forEach(el => {
        el.style.height = h + 'px';
      });
    }

    deck.on('ready',       () => { fixTitleSlideHeight(); update(); });
    deck.on('slidechanged', update);
    deck.on('resize',      fixTitleSlideHeight);
  },
};

// Support both module and global usage
if (typeof module !== 'undefined') {
  module.exports = HiroFooterPlugin;
}
if (typeof window !== 'undefined') {
  window.HiroFooterPlugin = HiroFooterPlugin;
}
