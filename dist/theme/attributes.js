// src/theme/attributes.ts
var e = {
	theme: "light",
	brand: "piccoli-mondi",
	accent: "nero",
	radius: "regular",
	typeface: "1"
};
function t(t = {}) {
	let n = {
		...e,
		...t
	};
	return {
		"data-az-theme": n.theme,
		"data-az-brand": n.brand,
		"data-az-accent": n.accent,
		"data-az-radius": n.radius,
		"data-az-typeface": n.typeface
	};
}
export { e as defaultTheme, t as themeAttributes };

//# sourceMappingURL=attributes.js.map