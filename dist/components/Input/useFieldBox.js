"use client";
import { useCallback as e, useRef as t } from "react";
// src/components/Input/useFieldBox.ts
var n = "button, a[href], input, select, textarea, label, summary, [tabindex], [contenteditable]";
function r(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
function i(i) {
	let a = t(null);
	return {
		setControlRef: e((e) => {
			a.current = e, r(i, e);
		}, [i]),
		handleBoxMouseDown: e((e) => {
			let t = a.current;
			if (!t || e.button !== 0 || e.defaultPrevented) return;
			let r = e.currentTarget, i = e.target.closest(n), o = i instanceof HTMLLabelElement && i.control === t;
			i && !o && i !== r && r.contains(i) || (e.preventDefault(), t.focus());
		}, [])
	};
}
export { i as useFieldBox };

//# sourceMappingURL=useFieldBox.js.map