import type { ReactNode } from 'react';
import type { ArtComponent } from '../../assets/createArt';
import {
  KeyboardAbcArt,
  KeyboardCategoryDeleteArt,
  KeyboardCategoryDogsArt,
  KeyboardCategoryEmojiArt,
  KeyboardCategoryFavoritesArt,
  KeyboardCategoryFlagsArt,
  KeyboardCategoryFoodAndDrinkArt,
  KeyboardCategoryObjectsArt,
  KeyboardCategoryRecentsArt,
  KeyboardCategoryStarEyesArt,
  KeyboardCategoryVehiclesArt,
  KeyboardDeleteArt,
  KeyboardDeleteLeftArt,
  KeyboardMicArt,
  KeyboardReturnArt,
  KeyboardSearchArt,
  KeyboardShiftArt,
  KeyboardShiftFilledArt,
} from '../../assets/generated/mobile';

/**
 * The glyphs of the keyboard that are not typed characters. Private to
 * `Keyboard`.
 *
 * Figma types most of them as SF Symbols, private-use characters of a typeface
 * that is not distributed, and draws the rest as vectors. Both are generated
 * artwork (`tools/figma/build-assets.mjs`): for the symbols, the outlines Figma
 * keeps for the text; each at the size Figma draws it, in its own token colour.
 */
const glyph = (Art: ArtComponent) => (
  <Art style={{ inlineSize: `${Art.box[0] / 16}rem`, blockSize: `${Art.box[1] / 16}rem` }} />
);

export const keyboardGlyphs = {
  /** Shift, engaged. Figma: SF Symbol U+10019D in Keyboard_key 22121:16533 (Type=upper_case). */
  shiftFilled: glyph(KeyboardShiftFilledArt),
  /** Shift, at rest. Figma: SF Symbol U+10019E in Keyboard_key 22122:36011 (Type=lower_case). */
  shift: glyph(KeyboardShiftArt),
  /** Delete backward. Figma: SF Symbol U+101088 in Keyboard_key 22121:16541, 22122:36020, 22122:36107. */
  delete: glyph(KeyboardDeleteArt),
  /** Delete of the number pad. Figma: SF Symbol U+10019B in Keyboard_key 22122:36489 (Type=numeric). */
  deleteLeft: glyph(KeyboardDeleteLeftArt),
  /** Return. Figma: SF Symbol U+100147 in Keyboard_key 22121:16545, 22122:36024, 22122:36111. */
  return: glyph(KeyboardReturnArt),
  /** Dictation. Figma: SF Symbol U+1002B0, text 22121:16689 (27×28).  */
  mic: glyph(KeyboardMicArt),
  /** Search field of the emoji keyboard. Figma: SF Symbol U+1002AB, text 22122:36262 (22×20).  */
  search: glyph(KeyboardSearchArt),
  /** Back to the letters, on the emoji keyboard. Figma: vector "ABC" 22122:36384 (36×14). */
  abc: glyph(KeyboardAbcArt),
} satisfies Record<string, ReactNode>;

export interface KeyboardEmojiCategory {
  /** Stable key of the category, also written to `data-category`. */
  name: string;
  /** The artwork. */
  glyph: ReactNode;
  /** The category the grid is showing: Figma fills its cell. */
  active?: boolean;
}

/** The row of categories under the emoji grid (Figma "Types"), in Figma's order. */
export const keyboardEmojiCategories: readonly KeyboardEmojiCategory[] = [
  /** Figma: vector "Star-Eyes" 22122:36363 (15×18). */
  { name: 'star-eyes', glyph: glyph(KeyboardCategoryStarEyesArt) },
  /** Figma: vector "􀐫" 22122:36365 (16×16), the clock of the recents. */
  { name: 'recents', glyph: glyph(KeyboardCategoryRecentsArt) },
  /** Figma: vector "Emoji" 22122:36367 (16×16), in the active cell. */
  { name: 'emoji', glyph: glyph(KeyboardCategoryEmojiArt), active: true },
  /** Figma: vector "Dogs" 22122:36369 (20×18). */
  { name: 'dogs', glyph: glyph(KeyboardCategoryDogsArt) },
  /** Figma: vector "Food-and-Drink" 22122:36371 (17×18). */
  { name: 'food-and-drink', glyph: glyph(KeyboardCategoryFoodAndDrinkArt) },
  /** Figma: vector "Vehicles" 22122:36373 (22×16). */
  { name: 'vehicles', glyph: glyph(KeyboardCategoryVehiclesArt) },
  /** Figma: vector "􀛭" 22122:36375 (10×18), the light bulb of the objects. */
  { name: 'objects', glyph: glyph(KeyboardCategoryObjectsArt) },
  /** Figma: vector "Favorites" 22122:36377 (16×16). */
  { name: 'favorites', glyph: glyph(KeyboardCategoryFavoritesArt) },
  /** Figma: vector "􀋉" 22122:36379 (14×16), the flag. */
  { name: 'flags', glyph: glyph(KeyboardCategoryFlagsArt) },
  /** Figma: vector "delete" 22122:36381 (21×18). */
  { name: 'delete', glyph: glyph(KeyboardCategoryDeleteArt) },
];
