import { link } from './ui.js';

export function cinematicHero() {
  return `<section class="cinematic bakery-hero" aria-labelledby="cinematic-title">
    <div class="cinematic-scene" aria-hidden="true">
      <img class="bakery-hero-photo" src="./assets/hero/bakery-hero.webp" alt="" fetchpriority="high" width="1600" height="900">
      <div class="bakery-hero-tone"></div>
    </div>
    <div class="wide bakery-hero-content" data-reveal>
      <p class="cinematic-eyebrow">BAKERS PRIDE · WHOLESALE BAKERY · ST. LOUIS</p>
      <h1 id="cinematic-title">Fresh for<br> every morning.</h1>
      <p class="bakery-hero-lead">From breakfast counters to busy cafés and catering kitchens. Order the bakery favorites your customers love, all in one digital wholesale portal.</p>
      <div class="actions">
        ${link('business/catalog','Start a wholesale order','primary','arrow')}
        ${link('catalog','Explore our bakery','secondary','arrow')}
      </div>
      <p class="bakery-hero-note">Independent commercial concept by WEST DIGITAL</p>
    </div>
  </section>`;
}
export function connectHero() {
  return () => {};
}

