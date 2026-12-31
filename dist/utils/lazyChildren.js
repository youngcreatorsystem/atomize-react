import * as e from "react";
// src/utils/lazyChildren.ts
var t = Reflect.get(e, "use"), n = Symbol.for("react.lazy");
function r(e) {
	let r = e;
	for (; t && typeof r == "object" && r;) {
		let { $$typeof: e, _payload: i } = r;
		if (e !== n || typeof i?.then != "function") break;
		r = t(i);
	}
	return r;
}
function i(t, n) {
	if (!t) return null;
	let i = r(n);
	return e.isValidElement(i) ? i : null;
}
function a(t, n) {
	let i = r(t);
	return e.isValidElement(i) && r(i.type) === n ? i : null;
}
export { a as getElementOfType, i as getSlotChild, r as resolveLazy };

//# sourceMappingURL=lazyChildren.js.map