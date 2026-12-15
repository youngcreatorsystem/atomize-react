"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { KeyboardKey as n } from "../KeyboardKey/KeyboardKey.js";
import { keyboardEmojiCategories as r, keyboardGlyphs as i } from "./glyphs.js";
import { KeyboardAutocorrection as a } from "./KeyboardAutocorrection.js";
import { KeyboardSpacebar as o } from "./KeyboardSpacebar.js";
import s from "./Keyboard.module.css.js";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/Keyboard/Keyboard.tsx
var d = [
	"upper-case",
	"lower-case",
	"numbers",
	"numeric",
	"emoji"
], f = {
	"upper-case": s.upperCase,
	"lower-case": s.lowerCase,
	numbers: s.numbers,
	numeric: s.numeric,
	emoji: s.emoji
}, p = [
	[
		"Q",
		"W",
		"E",
		"R",
		"T",
		"Y",
		"U",
		"I",
		"O",
		"P"
	],
	[
		"A",
		"S",
		"D",
		"F",
		"G",
		"H",
		"J",
		"K",
		"L"
	],
	[
		"Z",
		"X",
		"C",
		"V",
		"B",
		"N",
		"M"
	]
], m = {
	"upper-case": {
		rows: p,
		switchLabel: "123",
		suggestions: [
			"The",
			"Are",
			"I’m"
		]
	},
	"lower-case": {
		rows: p.map((e) => e.map((e) => e.toLowerCase())),
		switchLabel: "123",
		suggestions: [
			"the",
			"are",
			"I’m"
		]
	},
	numbers: {
		rows: [
			[
				"1",
				"2",
				"3",
				"4",
				"5",
				"6",
				"7",
				"8",
				"9",
				"0"
			],
			[
				"-",
				"/",
				":",
				";",
				"(",
				")",
				"$",
				"&",
				"@",
				"“"
			],
			[
				".",
				",",
				"?",
				"!",
				"‘"
			]
		],
		switchLabel: "ABC",
		suggestions: [
			"the",
			"are",
			"I’m"
		]
	}
}, h = "\xA0", g = [
	[
		{
			digit: "1",
			letters: h
		},
		{
			digit: "2",
			letters: "ABC"
		},
		{
			digit: "3",
			letters: "DEF"
		}
	],
	[
		{
			digit: "4",
			letters: "GHI"
		},
		{
			digit: "5",
			letters: "JKL"
		},
		{
			digit: "6",
			letters: "MNO"
		}
	],
	[
		{
			digit: "7",
			letters: "PQRS"
		},
		{
			digit: "8",
			letters: "TUV"
		},
		{
			digit: "9",
			letters: "WXYZ"
		}
	]
], _ = [
	[
		"😃",
		"😂",
		"😎",
		"😍",
		"🤩",
		"🤔",
		"😱",
		"🥳"
	],
	[
		"😍",
		"🧐",
		"🥶",
		"😢",
		"🥹",
		"😡",
		"😜",
		"🤨"
	],
	[
		"😊",
		"😋",
		"🤓",
		"😞",
		"😶‍🌫️",
		"👽",
		"🤢",
		"🤯",
		"😱"
	],
	[
		"🎉",
		"🤥",
		"💩",
		"👻",
		"🤮",
		"🎁",
		"🫠",
		"😏",
		"🎶"
	]
];
function v({ variant: e, suggestions: r, secondKey: d, thirdKey: f }) {
	let p = m[e] ?? m["upper-case"], [h = [], g = [], _ = []] = p.rows, v = e === "numbers";
	return /* @__PURE__ */ u(c, { children: [
		/* @__PURE__ */ l(a, { suggestions: r ?? p.suggestions }),
		/* @__PURE__ */ u("div", {
			className: s.keys,
			children: [
				/* @__PURE__ */ l("div", {
					className: s.row,
					children: h.map((e) => /* @__PURE__ */ l(n, { children: e }, e))
				}),
				/* @__PURE__ */ l("div", {
					className: s.row,
					children: g.map((e) => /* @__PURE__ */ l(n, { children: e }, e))
				}),
				/* @__PURE__ */ u("div", {
					className: t(s.row, s.rowSpread),
					children: [
						v ? /* @__PURE__ */ l(n, {
							variant: "small",
							className: s.square,
							"data-key": "symbols",
							children: "+="
						}) : /* @__PURE__ */ l(n, {
							className: s.square,
							"data-key": "shift",
							children: e === "upper-case" ? i.shiftFilled : i.shift
						}),
						/* @__PURE__ */ l("div", {
							className: t(s.row, s.rowInner),
							children: _.map((e) => /* @__PURE__ */ l(n, {
								className: v ? s.grow : void 0,
								children: e
							}, e))
						}),
						/* @__PURE__ */ l(n, {
							className: s.square,
							"data-key": "delete",
							children: i.delete
						})
					]
				}),
				/* @__PURE__ */ u("div", {
					className: s.row,
					children: [
						/* @__PURE__ */ l(n, {
							variant: "small",
							"data-key": "switch",
							children: p.switchLabel
						}),
						/* @__PURE__ */ l(o, {
							secondKey: d,
							thirdKey: f
						}),
						/* @__PURE__ */ l(n, {
							variant: "small",
							"data-key": "return",
							children: i.return
						})
					]
				})
			]
		}),
		/* @__PURE__ */ u("div", {
			className: s.bottom,
			children: [/* @__PURE__ */ l("span", {
				className: s.bottomGlyph,
				children: /* @__PURE__ */ l(n, { variant: "key-emoji" })
			}), /* @__PURE__ */ l("span", {
				className: s.bottomGlyph,
				"data-glyph": "mic",
				children: i.mic
			})]
		})
	] });
}
function y() {
	return /* @__PURE__ */ u("div", {
		className: s.keys,
		children: [g.map((e, t) => /* @__PURE__ */ l("div", {
			className: s.row,
			children: e.map(({ digit: e, letters: t }) => /* @__PURE__ */ l(n, {
				variant: "numeric-abc",
				className: s.grow,
				secondaryText: t,
				children: e
			}, e))
		}, t)), /* @__PURE__ */ u("div", {
			className: s.row,
			children: [
				/* @__PURE__ */ l(n, {
					variant: "symbols",
					className: s.grow,
					"data-key": "symbols"
				}),
				/* @__PURE__ */ l(n, {
					variant: "numeric-abc",
					className: s.grow,
					secondaryText: h,
					children: "0"
				}),
				/* @__PURE__ */ l(n, {
					variant: "numeric-abc",
					className: t(s.grow, s.flat),
					"data-key": "delete",
					children: i.deleteLeft
				})
			]
		})]
	});
}
function b({ searchPlaceholder: e }) {
	return /* @__PURE__ */ u(c, { children: [
		/* @__PURE__ */ u("div", {
			className: s.search,
			children: [/* @__PURE__ */ l("span", {
				className: s.searchGlyph,
				children: i.search
			}), /* @__PURE__ */ l("span", {
				className: s.searchText,
				children: e
			})]
		}),
		/* @__PURE__ */ u("div", {
			className: s.emojis,
			children: [_.map((e, t) => /* @__PURE__ */ l("div", {
				className: s.emojiRow,
				children: e.map((e, t) => /* @__PURE__ */ l(n, {
					variant: "emoji",
					children: e
				}, t))
			}, t)), /* @__PURE__ */ l("div", {
				className: s.categories,
				children: r.map((e) => /* @__PURE__ */ l("span", {
					className: t(s.category, e.active && s.categoryActive),
					"data-category": e.name,
					children: e.glyph
				}, e.name))
			})]
		}),
		/* @__PURE__ */ u("div", {
			className: s.bottom,
			children: [/* @__PURE__ */ l("span", {
				className: t(s.bottomGlyph, s.abc),
				"data-glyph": "abc",
				children: i.abc
			}), /* @__PURE__ */ l("span", {
				className: s.bottomGlyph,
				"data-glyph": "mic",
				children: i.mic
			})]
		})
	] });
}
var x = e(function({ variant: e = "upper-case", homeIndicator: n = !0, suggestions: r, secondKey: i, thirdKey: a, searchPlaceholder: o = "Search Emoji", label: c, className: d, ...p }, m) {
	return /* @__PURE__ */ l("div", {
		ref: m,
		className: t(s.root, f[e], d),
		"data-variant": e,
		...c ? {
			role: "img",
			"aria-label": c
		} : { "aria-hidden": !0 },
		...p,
		children: /* @__PURE__ */ u("div", {
			className: s.stage,
			children: [/* @__PURE__ */ l("div", {
				className: s.body,
				children: e === "numeric" ? /* @__PURE__ */ l(y, {}) : e === "emoji" ? /* @__PURE__ */ l(b, { searchPlaceholder: o }) : /* @__PURE__ */ l(v, {
					variant: e,
					suggestions: r,
					secondKey: i,
					thirdKey: a
				})
			}), n ? /* @__PURE__ */ l("span", {
				className: s.homeIndicator,
				"data-part": "home-indicator"
			}) : null]
		})
	});
});
export { x as Keyboard, d as keyboardVariants };

//# sourceMappingURL=Keyboard.js.map