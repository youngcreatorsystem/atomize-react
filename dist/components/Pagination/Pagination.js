"use client";
import { forwardRef as e, useId as t, useState as n } from "react";
import r from "clsx";
import { IconChevronLeft as i, IconChevronRight as a } from "../../icons/generated/icons.js";
import { Button as o } from "../Button/Button.js";
import { Divider as s } from "../Divider/Divider.js";
import { IconButton as c } from "../IconButton/IconButton.js";
import { Input as l } from "../Input/Input.js";
import { Select as u } from "../Select/Select.js";
import d from "./Pagination.module.css.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/Pagination/Pagination.tsx
var m = [
	"pages",
	"less-pages",
	"load-more"
], h = (e, t, n) => Math.min(Math.max(e, t), n), g = (e, t) => Number.isFinite(e) ? Math.max(Math.floor(e), t) : t;
function _(e, t, n, r) {
	let i = Math.min(t, n * 2 + 1), a = h(e - n, 1, t - i + 1), o = /* @__PURE__ */ new Set();
	for (let e = 1; e <= Math.min(r, t); e++) o.add(e);
	for (let e = a; e < a + i; e++) o.add(e);
	for (let e = Math.max(t - r + 1, 1); e <= t; e++) o.add(e);
	return [...o].sort((e, t) => e - t);
}
function v(e, t, n = 2, r = 1) {
	let i = g(t, 1), a = h(g(e, 1), 1, i), o = g(n, 0), s = g(r, 0), c = _(a, i, o, s), l = _(a, i, Math.max(o - 1, 0), s), u = [], d = [
		0,
		...l,
		i + 1
	];
	for (let e = 1; e < d.length; e++) {
		let t = d[e - 1], n = d[e], r = c.filter((e) => e > t && e < n), a = [], o = !1, s = t;
		for (let e of [...r, n]) e - s > 1 && (a.push({
			type: "ellipsis",
			key: `ellipsis-${s}`,
			narrowOnly: !1
		}), o = !0), e !== n && a.push({
			type: "page",
			page: e,
			wideOnly: !0
		}), s = e;
		!o && r.length > 0 && a.unshift({
			type: "ellipsis",
			key: `ellipsis-${t}`,
			narrowOnly: !0
		}), u.push(...a), n <= i && u.push({
			type: "page",
			page: n,
			wideOnly: !1
		});
	}
	return u;
}
var y = {
	pages: d.pages,
	"less-pages": d.lessPages,
	"load-more": d.loadMore
}, b = (e) => `Page ${e}`, x = e(function({ variant: e = "pages", count: m, page: _, defaultPage: x = 1, onPageChange: ee, siblingCount: te = 2, boundaryCount: ne = 1, getPageHref: S, getPageLabel: C = b, previousLabel: w, nextLabel: T, loadMoreLabel: E = "Load more", goToPage: D = !1, goToPageLabel: re = "Go to page:", goToPagePlaceholder: O = "Number", goToPageButtonLabel: k = "Go", pageSizeOptions: A, pageSize: j, defaultPageSize: M, onPageSizeChange: ie, pageSizeLabel: N = "Results per page:", resultsCount: P, className: F, ...I }, ae) {
	let [oe, se] = n(x), [ce, le] = n(M), [L, R] = n(""), z = t(), B = g(m, 1), V = h(g(_ ?? oe, 1), 1, B), H = V <= 1, U = V >= B, W = (e) => {
		let t = h(e, 1, B);
		t !== V && (_ === void 0 && se(t), ee?.(t));
	}, ue = (e, t) => {
		e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || W(t);
	}, G = (e, t, n) => t || !S ? /* @__PURE__ */ f("span", {
		role: "link",
		"aria-disabled": "true",
		children: n
	}) : /* @__PURE__ */ f("a", {
		href: S(e),
		onClick: (t) => ue(t, e),
		children: n
	}), K = S !== void 0, q = () => {
		let e = Number(L.trim());
		L.trim() === "" || !Number.isInteger(e) || e < 1 || e > B || (R(""), W(e));
	}, J = (e) => {
		e.key === "Enter" && (e.preventDefault(), q());
	}, de = (e) => {
		let t = Number(e);
		j === void 0 && le(t), ie?.(t);
	}, Y = j ?? ce ?? A?.[0], X = A !== void 0 && A.length > 0, Z = {
		ref: ae,
		"aria-label": I["aria-labelledby"] === void 0 ? "Pagination" : void 0,
		...I,
		className: r(d.root, y[e], F)
	};
	if (e === "load-more") return /* @__PURE__ */ p("nav", {
		...Z,
		children: [P ? /* @__PURE__ */ f("div", {
			className: d.info,
			children: P
		}) : null, K ? /* @__PURE__ */ f(o, {
			asChild: !0,
			variant: "secondary",
			size: "sm",
			disabled: U,
			children: G(V + 1, U, E)
		}) : /* @__PURE__ */ f(o, {
			variant: "secondary",
			size: "sm",
			disabled: U,
			onClick: () => W(V + 1),
			children: E
		})]
	});
	if (e === "less-pages") {
		let e = w ?? "Prev", t = T ?? "Next";
		return /* @__PURE__ */ f("nav", {
			...Z,
			children: /* @__PURE__ */ p("div", {
				className: d.controls,
				children: [
					K ? /* @__PURE__ */ f(o, {
						asChild: !0,
						variant: "secondary",
						size: "sm",
						leftIcon: /* @__PURE__ */ f(i, {}),
						disabled: H,
						children: G(V - 1, H, e)
					}) : /* @__PURE__ */ f(o, {
						variant: "secondary",
						size: "sm",
						leftIcon: /* @__PURE__ */ f(i, {}),
						disabled: H,
						onClick: () => W(V - 1),
						children: e
					}),
					/* @__PURE__ */ p("span", {
						className: d.status,
						children: [/* @__PURE__ */ f("span", {
							className: d.current,
							"aria-current": "page",
							children: V
						}), /* @__PURE__ */ p("span", {
							className: d.total,
							children: ["/ ", B]
						})]
					}),
					K ? /* @__PURE__ */ f(o, {
						asChild: !0,
						variant: "secondary",
						size: "sm",
						rightIcon: /* @__PURE__ */ f(a, {}),
						disabled: U,
						children: G(V + 1, U, t)
					}) : /* @__PURE__ */ f(o, {
						variant: "secondary",
						size: "sm",
						rightIcon: /* @__PURE__ */ f(a, {}),
						disabled: U,
						onClick: () => W(V + 1),
						children: t
					})
				]
			})
		});
	}
	let Q = w ?? "Previous page", $ = T ?? "Next page", fe = v(V, B, te, ne);
	return /* @__PURE__ */ p("nav", {
		...Z,
		children: [/* @__PURE__ */ p("div", {
			className: d.controls,
			children: [
				K ? /* @__PURE__ */ f(c, {
					asChild: !0,
					variant: "tertiary",
					size: "sm",
					"aria-label": Q,
					disabled: H,
					children: G(V - 1, H, /* @__PURE__ */ f(i, {}))
				}) : /* @__PURE__ */ f(c, {
					variant: "tertiary",
					size: "sm",
					"aria-label": Q,
					disabled: H,
					onClick: () => W(V - 1),
					children: /* @__PURE__ */ f(i, {})
				}),
				/* @__PURE__ */ f("ul", {
					className: d.numbers,
					children: fe.map((e) => e.type === "ellipsis" ? /* @__PURE__ */ f("li", {
						"aria-hidden": "true",
						className: r(d.item, e.narrowOnly && d.narrowOnly),
						children: /* @__PURE__ */ f(o, {
							asChild: !0,
							variant: "quaternary",
							size: "sm",
							className: d.ellipsis,
							children: /* @__PURE__ */ f("span", { children: "..." })
						})
					}, e.key) : /* @__PURE__ */ f("li", {
						className: r(d.item, e.wideOnly && d.wideOnly),
						children: K ? /* @__PURE__ */ f(o, {
							asChild: !0,
							variant: e.page === V ? "secondary" : "quaternary",
							size: "sm",
							className: d.page,
							"aria-label": C(e.page),
							"aria-current": e.page === V ? "page" : void 0,
							children: G(e.page, !1, e.page)
						}) : /* @__PURE__ */ f(o, {
							variant: e.page === V ? "secondary" : "quaternary",
							size: "sm",
							className: d.page,
							"aria-label": C(e.page),
							"aria-current": e.page === V ? "page" : void 0,
							onClick: () => W(e.page),
							children: e.page
						})
					}, e.page))
				}),
				K ? /* @__PURE__ */ f(c, {
					asChild: !0,
					variant: "tertiary",
					size: "sm",
					"aria-label": $,
					disabled: U,
					children: G(V + 1, U, /* @__PURE__ */ f(a, {}))
				}) : /* @__PURE__ */ f(c, {
					variant: "tertiary",
					size: "sm",
					"aria-label": $,
					disabled: U,
					onClick: () => W(V + 1),
					children: /* @__PURE__ */ f(a, {})
				})
			]
		}), D || X ? /* @__PURE__ */ p("div", {
			className: r(d.extra, !X && d.wideOnly),
			children: [
				D ? /* @__PURE__ */ p("div", {
					className: d.goToPage,
					children: [/* @__PURE__ */ f("label", {
						htmlFor: `${z}-go-to-page`,
						children: re
					}), /* @__PURE__ */ f(l, {
						id: `${z}-go-to-page`,
						className: d.goToField,
						size: "sm",
						surface: "dark",
						inputMode: "numeric",
						autoComplete: "off",
						enterKeyHint: "go",
						htmlSize: 6,
						placeholder: O,
						value: L,
						onValueChange: R,
						onKeyDown: J,
						button: /* @__PURE__ */ f(o, {
							onClick: q,
							children: k
						})
					})]
				}) : null,
				D && X ? /* @__PURE__ */ f(s, {
					orientation: "vertical",
					decorative: !0,
					className: d.divider
				}) : null,
				X ? /* @__PURE__ */ p("div", {
					className: d.resultsCount,
					children: [/* @__PURE__ */ f("span", {
						id: `${z}-page-size`,
						children: N
					}), /* @__PURE__ */ f(u, {
						variant: "focus",
						size: "sm",
						"aria-labelledby": `${z}-page-size`,
						value: Y === void 0 ? void 0 : String(Y),
						onValueChange: de,
						children: A.map((e) => /* @__PURE__ */ f(u.Item, {
							value: String(e),
							children: e
						}, e))
					})]
				}) : null
			]
		}) : null]
	});
});
export { x as Pagination, v as getPaginationItems, m as paginationVariants };

//# sourceMappingURL=Pagination.js.map