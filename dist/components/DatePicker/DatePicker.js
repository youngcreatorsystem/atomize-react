"use client";
import { forwardRef as e, useCallback as t, useEffect as n, useId as r, useMemo as i, useRef as a, useState as o } from "react";
import ee from "clsx";
import { IconCalendar as te } from "../../icons/generated/icons.js";
import { Button as ne } from "../Button/Button.js";
import { Divider as re } from "../Divider/Divider.js";
import { SidebarNav as ie } from "../SidebarNav/SidebarNav.js";
import { DateField as s } from "./DateField.js";
import { addDays as c, addMonths as l, addYears as ae, clampDay as u, compareDays as d, dateFieldOrder as oe, dayKey as f, endOfWeek as se, formatDateField as ce, isSameDay as p, isSameMonth as le, localeWeekStart as ue, monthDiff as m, startOfDay as h, startOfMonth as g, startOfWeek as de, toISODate as fe } from "./dates.js";
import { createFormatters as pe } from "./format.js";
import { MonthGrid as me } from "./MonthGrid.js";
import { MonthHeader as he } from "./MonthHeader.js";
import _ from "./DatePicker.module.css.js";
import { Fragment as v, jsx as y, jsxs as b } from "react/jsx-runtime";
// src/components/DatePicker/DatePicker.tsx
var x = ["single", "range"], S = ["md", "sm"], ge = {
	previousMonth: "Previous month",
	nextMonth: "Next month",
	cancel: "Cancel",
	apply: "Apply",
	date: "Date",
	startDate: "Start date",
	endDate: "End date",
	shortcuts: "Shortcuts",
	noDate: "No date selected"
}, _e = {
	start: null,
	end: null
}, C = (e, t) => d(e, t) <= 0 ? {
	start: e,
	end: t
} : {
	start: t,
	end: e
}, w = (e) => Object.prototype.toString.call(e) === "[object Date]" && !Number.isNaN(e.getTime());
function T(e, t) {
	return w(e) ? {
		start: h(e),
		end: null
	} : !e || !w(e.start) ? _e : t === "single" || !w(e.end) ? {
		start: h(e.start),
		end: null
	} : C(h(e.start), h(e.end));
}
var E = ({ start: e, end: t }) => `${e ? f(e) : ""}/${t ? f(t) : ""}`, D = (e) => e ? fe(e) : "", O = () => void 0, k = e(function(e, x) {
	let { mode: S = "single", size: w = "md", value: k, defaultValue: ve, onValueChange: ye, onApply: be, onCancel: xe, month: Se, defaultMonth: Ce, onMonthChange: we, min: A, max: j, isDateDisabled: Te, weekStartsOn: Ee, locale: M, labels: De, today: Oe, dateField: ke = !0, shortcuts: N, name: Ae, startName: je, endName: Me, required: P = !1, className: Ne, ...Pe } = e, Fe = r(), F = S === "range", I = F ? 2 : 1, L = {
		...ge,
		...De
	}, R = i(() => pe(M), [M]), z = i(() => oe(M), [M]), Ie = i(() => ue(M), [M]), B = Ee ?? Ie, [Le] = o(() => /* @__PURE__ */ new Date()), V = h(Oe ?? Le), [H] = o(ve ?? null), [Re, ze] = o(H), Be = k !== void 0, U = T(Be ? k : Re, S), W = E(U), [G, K] = o(null);
	G && G.base !== W && K(null);
	let q = G && G.base === W ? G.selection : U, J = (e) => K({
		base: W,
		selection: e
	}), [Ve, He] = o(() => g(u(Ce ?? U.start ?? V, A, j))), Y = g(Se ?? Ve), X = Array.from({ length: I }, (e, t) => l(Y, t)), Ue = X[X.length - 1] ?? Y, We = !A || m(A, Y) > 0, Ge = !j || m(Ue, j) > 0, Z = (e) => {
		let t = g(e);
		le(t, Y) || (Se === void 0 && He(t), we?.(t));
	}, Q = (e) => {
		let t = m(Y, e);
		return t >= 0 && t < I;
	}, Ke = (e) => {
		let t = m(Y, e);
		t < 0 ? Z(e) : t >= I && Z(l(g(e), 1 - I));
	}, qe = (e) => !!(A && d(e, A) < 0 || j && d(e, j) > 0 || Te?.(e)), [Je, Ye] = o(null), Xe = [
		Je,
		q.start,
		q.end,
		V
	].find((e) => e && Q(e)) ?? Y, Ze = u(Xe, A, j), Qe = f(Q(Ze) ? Ze : Xe), $e = a(null), et = t((e) => {
		$e.current = e, typeof x == "function" ? x(e) : x && (x.current = e);
	}, [x]), tt = a(null);
	n(() => {
		let e = tt.current;
		e && (tt.current = null, $e.current?.querySelector(`[data-date="${e}"]`)?.focus());
	});
	let nt = (e) => {
		let t = u(e, A, j);
		tt.current = fe(t), Ye(t), Ke(t);
	};
	n(() => {
		let e = $e.current?.closest("form");
		if (!e) return;
		let t = () => {
			ze(H), K(null);
		};
		return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
	}, [H]);
	let rt = (e) => {
		if (qe(e)) return;
		Ye(e);
		let { start: t, end: n } = q;
		J(F && t && !n ? C(t, e) : {
			start: e,
			end: null
		});
	}, it = (e, t) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let n = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, r;
		switch (e.key) {
			case "ArrowLeft":
				r = c(t, -n);
				break;
			case "ArrowRight":
				r = c(t, n);
				break;
			case "ArrowUp":
				r = c(t, -7);
				break;
			case "ArrowDown":
				r = c(t, 7);
				break;
			case "Home":
				r = de(t, B);
				break;
			case "End":
				r = se(t, B);
				break;
			case "PageUp":
				r = e.shiftKey ? ae(t, -1) : l(t, -1);
				break;
			case "PageDown":
				r = e.shiftKey ? ae(t, 1) : l(t, 1);
				break;
			default: return;
		}
		e.preventDefault(), nt(r);
	}, $ = (e, t) => {
		t && qe(t) || (J(e), t && (Ye(t), Ke(t)));
	}, at = (e) => {
		e ? F && q.end ? $(C(e, q.end), e) : $({
			start: e,
			end: null
		}, e) : $(_e, null);
	}, ot = (e) => {
		e ? q.start ? $(C(q.start, e), e) : $({
			start: e,
			end: null
		}, e) : $({
			start: q.start,
			end: null
		}, null);
	}, st = (e) => {
		let t = T(e.value, "range");
		J(t), t.start && !Q(t.start) && Z(t.start);
	}, ct = () => {
		let { start: e, end: t } = q, n = F ? e && t ? {
			start: e,
			end: t
		} : null : e;
		E(q) !== W && (Be || ze(n), ye?.(n)), K(null), be?.(n);
	}, lt = () => {
		K(null), xe?.();
	}, ut = (e) => {
		let { start: t, end: n } = q, r = F && t !== null && n !== null && !p(t, n), i = p(e, t), a = F && p(e, n), o = r && d(e, t) > 0 && d(e, n) < 0;
		return {
			selected: i || a || o,
			range: r ? i ? "start" : a ? "end" : o ? "middle" : null : null,
			unavailable: qe(e),
			today: p(e, V),
			tabStop: f(e) === Qe
		};
	}, dt = L.dateFieldPlaceholder ?? ce(V, z), ft = (e) => `${Fe}-month-${e}`, pt = (e, t) => /* @__PURE__ */ y(he, {
		id: ft(t),
		segments: R.monthTitleSegments(e),
		previousLabel: L.previousMonth,
		nextLabel: L.nextMonth,
		canPrevious: We,
		canNext: Ge,
		onPrevious: () => Z(l(Y, -1)),
		onNext: () => Z(l(Y, 1))
	}), mt = (e, t) => /* @__PURE__ */ y(me, {
		month: e,
		labelledBy: ft(t),
		weekStartsOn: B,
		size: F ? "md" : w,
		multiselectable: F,
		divider: !F && w === "md",
		formatters: R,
		getDayState: ut,
		onDayClick: rt,
		onDayKeyDown: it
	}), ht = /* @__PURE__ */ b("div", {
		className: _.actions,
		children: [/* @__PURE__ */ y(ne, {
			variant: "secondary",
			className: _.action,
			onClick: lt,
			children: L.cancel
		}), /* @__PURE__ */ y(ne, {
			variant: "primary",
			className: _.action,
			disabled: F && q.start !== null && q.end === null,
			onClick: ct,
			children: L.apply
		})]
	});
	return /* @__PURE__ */ b("div", {
		ref: et,
		role: "group",
		...Pe,
		className: ee(_.root, F ? _.range : [_.single, _[w]], Ne),
		children: [
			/* @__PURE__ */ y("div", {
				className: _.live,
				"aria-live": "polite",
				"aria-atomic": "true",
				children: X.map((e) => R.monthTitle(e)).join(" – ")
			}),
			F ? /* @__PURE__ */ b(v, { children: [
				/* @__PURE__ */ b("div", {
					className: _.body,
					children: [N && N.length > 0 ? /* @__PURE__ */ y("div", {
						className: _.sidebar,
						children: /* @__PURE__ */ y(ie, {
							size: "sm",
							activeVariant: "tertiary",
							"aria-label": L.shortcuts,
							className: _.shortcuts,
							children: N.map((e, t) => {
								let n = E(T(e.value, "range")) === E(q);
								return /* @__PURE__ */ y(ie.Item, {
									asChild: !0,
									current: n,
									children: /* @__PURE__ */ y("button", {
										type: "button",
										className: _.shortcut,
										"aria-current": n ? "true" : void 0,
										onClick: () => st(e),
										children: e.label
									})
								}, t);
							})
						})
					}) : null, /* @__PURE__ */ y("div", {
						className: _.months,
						children: X.map((e, t) => /* @__PURE__ */ b("div", {
							className: _.month,
							children: [pt(e, t), mt(e, t)]
						}, t))
					})]
				}),
				/* @__PURE__ */ y(re, {
					decorative: !0,
					ends: "rounded"
				}),
				/* @__PURE__ */ b("div", {
					className: _.footer,
					children: [/* @__PURE__ */ b("div", {
						className: _.fields,
						children: [
							/* @__PURE__ */ y(s, {
								className: _.field,
								value: q.start,
								order: z,
								label: L.startDate,
								placeholder: dt,
								onCommit: at
							}),
							/* @__PURE__ */ y("span", {
								className: _.fieldSeparator,
								"aria-hidden": "true",
								children: "—"
							}),
							/* @__PURE__ */ y(s, {
								className: _.field,
								value: q.end,
								order: z,
								label: L.endDate,
								placeholder: dt,
								onCommit: ot
							})
						]
					}), ht]
				})
			] }) : /* @__PURE__ */ b(v, { children: [
				pt(Y, 0),
				/* @__PURE__ */ b("div", {
					className: _.body,
					children: [w === "md" ? /* @__PURE__ */ y("div", {
						className: _.summary,
						children: q.start ? /* @__PURE__ */ b(v, { children: [
							/* @__PURE__ */ y("span", {
								className: _.live,
								children: R.fullDate(q.start)
							}),
							/* @__PURE__ */ y("span", {
								className: _.summaryPad,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ y("span", {
								className: _.summaryDay,
								"aria-hidden": "true",
								children: R.dayNumber(q.start)
							}),
							/* @__PURE__ */ y("span", {
								className: _.summaryDash,
								"aria-hidden": "true",
								children: "-"
							}),
							/* @__PURE__ */ b("span", {
								className: _.summaryInfo,
								"aria-hidden": "true",
								children: [/* @__PURE__ */ y("span", {
									className: _.summaryMonth,
									children: R.monthShort(q.start)
								}), /* @__PURE__ */ y("span", {
									className: _.summaryWeekday,
									children: R.weekdayLong(q.start)
								})]
							}),
							/* @__PURE__ */ y("span", {
								className: _.summaryPad,
								"aria-hidden": "true"
							})
						] }) : /* @__PURE__ */ y("span", {
							className: _.summaryEmpty,
							children: L.noDate
						})
					}) : null, mt(Y, 0)]
				}),
				/* @__PURE__ */ y(re, {
					decorative: !0,
					ends: "rounded"
				}),
				/* @__PURE__ */ b("div", {
					className: _.footer,
					children: [w === "sm" && ke ? /* @__PURE__ */ y(s, {
						value: q.start,
						order: z,
						label: L.date,
						placeholder: dt,
						rightIcon: /* @__PURE__ */ y(te, {}),
						onCommit: at
					}) : null, ht]
				})
			] }),
			!F && (Ae || P) ? /* @__PURE__ */ y("input", {
				className: _.formValue,
				tabIndex: -1,
				"aria-hidden": "true",
				autoComplete: "off",
				name: Ae,
				value: D(U.start),
				required: P,
				onChange: O
			}) : null,
			F && (je || P) ? /* @__PURE__ */ y("input", {
				className: _.formValue,
				tabIndex: -1,
				"aria-hidden": "true",
				autoComplete: "off",
				name: je,
				value: D(U.start),
				required: P,
				onChange: O
			}) : null,
			F && Me ? /* @__PURE__ */ y("input", {
				className: _.formValue,
				tabIndex: -1,
				"aria-hidden": "true",
				autoComplete: "off",
				name: Me,
				value: D(U.end),
				required: P,
				onChange: O
			}) : null
		]
	});
});
export { k as DatePicker, ge as datePickerDefaultLabels, x as datePickerModes, S as datePickerSizes };

//# sourceMappingURL=DatePicker.js.map