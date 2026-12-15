"use client";
import { forwardRef as e, useEffect as t, useReducer as n } from "react";
import r from "clsx";
import { pepemojiSources as i } from "../../assets/generated/pepemoji/index.js";
import a from "./Pepemoji.module.css.js";
import { jsx as o } from "react/jsx-runtime";
// src/components/Pepemoji/Pepemoji.tsx
var s = Object.keys(i), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
function u(e) {
	let t = l.get(e);
	return t || (t = i[e]().then((t) => (c.set(e, t.default), t.default)), t.catch(() => l.delete(e)), l.set(e, t)), t;
}
function d(e = s) {
	return Promise.all(e.map(u)).then(() => void 0);
}
var f = e(function({ name: e, size: i, label: s, className: l, style: d, ...f }, p) {
	let [, m] = n((e) => e + 1, 0), h = c.get(e);
	t(() => {
		if (c.has(e)) return;
		let t = !0;
		return u(e).then(() => t && m(), () => void 0), () => {
			t = !1;
		};
	}, [e]);
	let g = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : i;
	return /* @__PURE__ */ o("span", {
		ref: p,
		className: r(a.root, l),
		style: g ? {
			"--_size": g,
			...d
		} : d,
		"data-name": e,
		...s ? {
			role: "img",
			"aria-label": s
		} : { "aria-hidden": !0 },
		...f,
		children: h ? /* @__PURE__ */ o("img", {
			className: a.image,
			src: h,
			alt: "",
			draggable: !1
		}) : null
	});
});
export { f as Pepemoji, s as pepemojiNames, d as preloadPepemoji };

//# sourceMappingURL=Pepemoji.js.map