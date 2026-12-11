import { getImage } from 'astro:assets';
import khartoum from '../assets/khartoum-nile.png';

/*
 * Hero photo: one WebP srcset shared by the <link rel="preload"> in index.astro
 * and the <img> in Hero.astro, so the browser fetches exactly one file early.
 */
export const HERO_SIZES = '(min-width: 64rem) 34rem, 100vw';
export const HERO_PHOTO = khartoum;

export const getHeroImage = () =>
  getImage({
    src: khartoum,
    format: 'webp',
    quality: 68,
    widths: [360, 560, 720, 880],
    sizes: HERO_SIZES,
  });
