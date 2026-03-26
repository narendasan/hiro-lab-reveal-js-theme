/**
 * HIRO Lab Auto-Fit Plugin for Reveal.js
 *
 * After each slide change, checks if the current slide's content
 * overflows the configured slide height and shrinks the font size
 * until everything fits, down to a minimum of 0.45em.
 */

const HiroFitPlugin = {
  id: 'hiro-fit',

  init(deck) {
    const MIN_FONT_SIZE = 0.45; // em — won't shrink below this
    const STEP = 0.04;          // em — amount to reduce per iteration

    function fitSlide(slide) {
      if (!slide || slide.classList.contains('title-slide')) return;

      slide.style.fontSize = '';

      const slideHeight = deck.getConfig().height || 700;

      let size = 1.0;
      while (slide.scrollHeight > slideHeight && size > MIN_FONT_SIZE) {
        size = Math.max(MIN_FONT_SIZE, size - STEP);
        slide.style.fontSize = size + 'em';
      }
    }

    function fitAfterMath(slide) {
      if (window.MathJax && MathJax.typesetPromise) {
        MathJax.typesetPromise().then(() => fitSlide(slide));
      } else {
        fitSlide(slide);
      }
    }

    deck.on('ready',        () => fitAfterMath(deck.getCurrentSlide()));
    deck.on('slidechanged', ({ currentSlide }) => fitAfterMath(currentSlide));
  },
};

if (typeof module !== 'undefined') {
  module.exports = HiroFitPlugin;
}
if (typeof window !== 'undefined') {
  window.HiroFitPlugin = HiroFitPlugin;
}
