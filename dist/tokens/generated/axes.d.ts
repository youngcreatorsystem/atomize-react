export declare const themeValues: readonly ["light", "dark", "bright-light", "glass"];
export type Theme = 'light' | 'dark' | 'bright-light' | 'glass';
export declare const brandValues: readonly ["atomize", "project-y", "project-x"];
export type Brand = 'atomize' | 'project-y' | 'project-x';
export declare const accentValues: readonly ["primary", "secondary", "tertiary", "quaternary"];
export type Accent = 'primary' | 'secondary' | 'tertiary' | 'quaternary';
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
