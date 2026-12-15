"use client";
import { KeyboardAbcArt as e, KeyboardCategoryDeleteArt as t, KeyboardCategoryDogsArt as n, KeyboardCategoryEmojiArt as r, KeyboardCategoryFavoritesArt as i, KeyboardCategoryFlagsArt as a, KeyboardCategoryFoodAndDrinkArt as o, KeyboardCategoryObjectsArt as s, KeyboardCategoryRecentsArt as c, KeyboardCategoryStarEyesArt as l, KeyboardCategoryVehiclesArt as u, KeyboardDeleteArt as d, KeyboardDeleteLeftArt as f, KeyboardMicArt as p, KeyboardReturnArt as m, KeyboardSearchArt as h, KeyboardShiftArt as g, KeyboardShiftFilledArt as _ } from "../../assets/generated/mobile.js";
import { jsx as v } from "react/jsx-runtime";
// src/components/Keyboard/glyphs.tsx
var y = (e) => /* @__PURE__ */ v(e, { style: {
	inlineSize: `${e.box[0] / 16}rem`,
	blockSize: `${e.box[1] / 16}rem`
} }), b = {
	shiftFilled: y(_),
	shift: y(g),
	delete: y(d),
	deleteLeft: y(f),
	return: y(m),
	mic: y(p),
	search: y(h),
	abc: y(e)
}, x = [
	{
		name: "star-eyes",
		glyph: y(l)
	},
	{
		name: "recents",
		glyph: y(c)
	},
	{
		name: "emoji",
		glyph: y(r),
		active: !0
	},
	{
		name: "dogs",
		glyph: y(n)
	},
	{
		name: "food-and-drink",
		glyph: y(o)
	},
	{
		name: "vehicles",
		glyph: y(u)
	},
	{
		name: "objects",
		glyph: y(s)
	},
	{
		name: "favorites",
		glyph: y(i)
	},
	{
		name: "flags",
		glyph: y(a)
	},
	{
		name: "delete",
		glyph: y(t)
	}
];
export { x as keyboardEmojiCategories, b as keyboardGlyphs };

//# sourceMappingURL=glyphs.js.map