"use client";
import { Children as e, Fragment as t, cloneElement as n, isValidElement as r } from "react";
// src/components/ButtonGroup/flattenChildren.ts
function i(a, o = "") {
	return e.toArray(a).flatMap((e) => {
		if (!r(e)) return [e];
		let a = `${o}${e.key}`;
		return e.type === t ? i(e.props.children, a) : [n(e, { key: a })];
	});
}
export { i as flattenChildren };

//# sourceMappingURL=flattenChildren.js.map