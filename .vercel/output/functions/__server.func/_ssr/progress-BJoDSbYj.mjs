import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Check, i as Copy } from "../_libs/lucide-react.mjs";
import { o as niches } from "./router-ByCx1vPk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/progress-BJoDSbYj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function downloadFile(file) {
	const blob = new Blob([file.body], { type: `${file.mime};charset=utf-8` });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = file.filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}
async function downloadAll(files) {
	for (const file of files) {
		downloadFile(file);
		await new Promise((resolve) => window.setTimeout(resolve, 280));
	}
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return;
	} catch {
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.left = "-9999px";
		document.body.appendChild(area);
		area.select();
		document.execCommand("copy");
		area.remove();
	}
}
function Wordmark({ niche }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		search: { niche },
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 place-items-center rounded-sm bg-ink font-serif text-lg text-paper",
			children: "R"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-serif text-xl tracking-tight",
				children: "Ready Desk"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted",
				children: "Digital product studio"
			})]
		})]
	});
}
function NicheSwitch({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		role: "group",
		"aria-label": "Who the product is written for",
		children: niches.map((item) => {
			const on = item.id === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": on,
				onClick: () => onChange(item.id),
				className: on ? "min-h-11 rounded-md bg-ink px-3 text-sm font-semibold text-paper" : "min-h-11 rounded-md border border-line bg-sheet px-3 text-sm font-medium text-ink hover:border-ink",
				children: item.label
			}, item.id);
		})
	});
}
function StatusPill({ readiness }) {
	const today = readiness === "today";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: today ? "inline-flex items-center rounded-sm bg-forest-soft px-2 py-1 text-xs font-semibold tracking-wide text-forest uppercase" : "inline-flex items-center rounded-sm bg-brick-soft px-2 py-1 text-xs font-semibold tracking-wide text-brick uppercase",
		children: today ? "Sell today" : "Needs an account"
	});
}
function CopyButton({ text, label = "Copy" }) {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-sheet px-3 text-sm font-semibold text-ink hover:border-ink",
		onClick: () => {
			copyText(text).then(() => {
				setDone(true);
				window.setTimeout(() => setDone(false), 1400);
			});
		},
		children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
			className: "size-4 text-forest",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
			className: "size-4",
			"aria-hidden": "true"
		}), done ? "Copied" : label]
	});
}
var btnPrimary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-forest px-4 text-sm font-semibold text-paper hover:bg-ink";
var btnGhost = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-sheet px-4 text-sm font-semibold text-ink hover:border-ink";
var KEY = "ready-desk";
var EMPTY = {
	downloaded: [],
	checks: {}
};
function read() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return EMPTY;
		const parsed = JSON.parse(raw);
		return {
			downloaded: Array.isArray(parsed.downloaded) ? parsed.downloaded.filter((x) => typeof x === "string") : [],
			checks: parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {}
		};
	} catch {
		return EMPTY;
	}
}
function useProgress() {
	const [saved, setSaved] = (0, import_react.useState)(EMPTY);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSaved(read());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(KEY, JSON.stringify(saved));
	}, [ready, saved]);
	const markDownloaded = (0, import_react.useCallback)((slug) => {
		setSaved((current) => current.downloaded.includes(slug) ? current : {
			...current,
			downloaded: [...current.downloaded, slug]
		});
	}, []);
	const toggleCheck = (0, import_react.useCallback)((slug, id) => {
		setSaved((current) => {
			const cur = current.checks[slug] ?? [];
			const next = cur.includes(id) ? cur.filter((item) => item !== id) : [...cur, id];
			return {
				...current,
				checks: {
					...current.checks,
					[slug]: next
				}
			};
		});
	}, []);
	return {
		ready,
		...saved,
		markDownloaded,
		toggleCheck
	};
}
//#endregion
export { btnGhost as a, downloadFile as c, Wordmark as i, useProgress as l, NicheSwitch as n, btnPrimary as o, StatusPill as r, downloadAll as s, CopyButton as t };
