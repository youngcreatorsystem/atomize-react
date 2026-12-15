"use client";
import { defaultTheme as e, themeAttributes as t } from "./attributes.js";
import { useTheme as n } from "./ThemeProvider.js";
// src/theme/usePortalTheme.ts
function r() {
	let r = n();
	return r === e ? void 0 : t(r);
}
export { r as usePortalTheme };

//# sourceMappingURL=usePortalTheme.js.map