export declare const themeValues: readonly ["light", "dark", "bright-light", "glass"];
export type Theme = 'light' | 'dark' | 'bright-light' | 'glass';
export declare const brandValues: readonly ["piccoli-mondi", "atomize", "project-y", "project-x"];
export type Brand = 'piccoli-mondi' | 'atomize' | 'project-y' | 'project-x';
export declare const accentValues: readonly ["nero", "primary", "secondary", "tertiary", "quaternary", "rosso-corallo", "arancio-mandarino", "giallo-sole", "verde-lime", "verde-prato", "verde-menta", "azzurro-cielo", "blu-royal", "viola-ametista", "fucsia", "rosa-confetto"];
export type Accent = 'nero' | 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'rosso-corallo' | 'arancio-mandarino' | 'giallo-sole' | 'verde-lime' | 'verde-prato' | 'verde-menta' | 'azzurro-cielo' | 'blu-royal' | 'viola-ametista' | 'fucsia' | 'rosa-confetto';
export declare const radiusValues: readonly ["regular", "round", "pointed", "flat"];
export type Radius = 'regular' | 'round' | 'pointed' | 'flat';
export declare const typefaceValues: readonly ["1", "2"];
export type Typeface = '1' | '2';
/** Reference viewport widths (Figma artboards), in px. */
export declare const artboards: {
    readonly desktop: 1728;
    readonly tablet: 1024;
    readonly mobile: 402;
};
/** CSS breakpoints, in px. Below `tablet` the mobile typography scale applies. */
export declare const breakpoints: {
    readonly tablet: 768;
    readonly desktop: 1280;
};
