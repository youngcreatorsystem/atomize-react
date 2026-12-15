"use client";
import { encode as e } from "uqr";
// src/components/QRCode/matrix.ts
function t(t, n) {
	return e(t, {
		ecc: n,
		border: 0
	}).data;
}
var n = 7, r = (e) => [
	[0, 0],
	[e - n, 0],
	[0, e - n]
], i = (e, t, r) => t < n && r < n || t >= e - n && r < n || t < n && r >= e - n, a = (e) => String(Math.round(e * 1e3) / 1e3);
function o(e) {
	let t = [];
	return e.forEach((e, n) => {
		let r = 0;
		for (; r < e.length;) {
			if (!e[r]) {
				r++;
				continue;
			}
			let i = r;
			for (; e[i + 1];) i++;
			t.push(`M${r} ${n}h${i - r + 1}v1h${-(i - r + 1)}z`), r = i + 1;
		}
	}), t.join("");
}
function s(e, t, n, r) {
	let i = n - r * 2, o = (e, t) => `a${a(r)} ${a(r)} 0 0 1 ${a(e)} ${a(t)}`;
	return `M${a(e + r)} ${a(t)}h${a(i)}${o(r, r)}v${a(i)}${o(-r, r)}h${a(-i)}${o(-r, -r)}v${a(-i)}${o(r, -r)}z`;
}
var c = .343, l = [
	2.25,
	1.4,
	.85
];
function u(e) {
	let t = e.length, n = [];
	for (let [e, i] of r(t)) n.push(s(e, i, 7, l[0]), s(e + 1, i + 1, 5, l[1]), s(e + 2, i + 2, 3, l[2]));
	let o = a(c), u = a(c * 2);
	return e.forEach((e, r) => {
		e.forEach((e, s) => {
			e && !i(t, s, r) && n.push(`M${a(s + .5 - c)} ${r + .5}a${o} ${o} 0 1 0 ${u} 0a${o} ${o} 0 1 0 -${u} 0z`);
		});
	}), n.join("");
}
export { r as finderOrigins, u as roundPath, o as squarePath, t as toMatrix };

//# sourceMappingURL=matrix.js.map