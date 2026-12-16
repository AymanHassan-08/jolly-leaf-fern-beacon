import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as nicheFromId, c as products, i as accountCount, l as todayCount, r as Route$1 } from "./router-ByCx1vPk.mjs";
import { i as Wordmark, l as useProgress, n as NicheSwitch, r as StatusPill } from "./progress-BJoDSbYj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BvDXKlRD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const { niche: nicheId } = Route$1.useSearch();
	const niche = nicheFromId(nicheId);
	const navigate = useNavigate();
	const progress = useProgress();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const shown = (0, import_react.useMemo)(() => products.filter((product) => filter === "all" || product.readiness === filter), [filter]);
	const held = products.filter((product) => product.missing);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-6 sm:px-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { niche: nicheId }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted tabular-nums",
					children: [
						todayCount,
						" files ready · ",
						accountCount,
						" need an account"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-[0.18em] text-forest uppercase",
						children: "From the 20-product list"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-serif text-4xl leading-[1.05] sm:text-6xl",
						children: "Sixteen files you can sell. Four that still need a free account."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-base leading-relaxed text-muted",
						children: "Pick the people you already talk to. Open a product, download the file, and put it where a stranger can pay. This studio writes the product. It does not run checkout. Income starts after a shop can pay you out."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "Written for"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NicheSwitch, {
					value: nicheId,
					onChange: (id) => navigate({
						to: "/",
						search: { niche: id }
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line bg-sheet p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold tracking-widest text-forest uppercase",
							children: ["Fastest listing for ", niche.label]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-3xl",
							children: "Start with the hook bank, then the prompt pack."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: [
								"Hooks give you something to post today. The prompt pack is the easiest file to put in a shop at ",
								niche.ticket,
								" ",
								"language without designing anything. List at the low price. Do not buy ads until someone has paid."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/products/$slug",
								params: { slug: "hook-banks" },
								search: { niche: nicheId },
								className: "inline-flex min-h-11 items-center rounded-md bg-forest px-4 text-sm font-semibold text-paper hover:bg-ink",
								children: "Open the hook bank"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/products/$slug",
								params: { slug: "prompt-packs" },
								search: { niche: nicheId },
								className: "inline-flex min-h-11 items-center rounded-md border border-line bg-paper px-4 text-sm font-semibold hover:border-ink",
								children: "Open the prompt pack"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line bg-paper p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "To collect money"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-3 flex flex-col gap-2 text-sm leading-relaxed",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. Free shop on Gumroad, Payhip, Lemon Squeezy, Whop, or Shopify." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. A bank account or PayPal so that shop can pay you." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3. Upload the file, paste the listing, set the low price." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. One post the same day, using a hook you didn’t have to invent." })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Filter products",
				children: [
					["all", `All 20`],
					["today", `Sell today (${todayCount})`],
					["account", `Needs an account (${accountCount})`]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": filter === id,
					onClick: () => setFilter(id),
					className: filter === id ? "min-h-11 rounded-md bg-ink px-3 text-sm font-semibold text-paper" : "min-h-11 rounded-md border border-line bg-sheet px-3 text-sm font-medium hover:border-ink",
					children: label
				}, id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: shown.map((product) => {
					const saved = progress.ready && progress.downloaded.includes(product.slug);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/products/$slug",
						params: { slug: product.slug },
						search: { niche: nicheId },
						className: "flex h-full flex-col gap-3 rounded-lg border border-line bg-sheet p-4 hover:border-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-3xl tabular-nums",
									children: String(product.n).padStart(2, "0")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { readiness: product.readiness })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-semibold",
								children: product.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: product.blurb(niche)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold tabular-nums",
										children: product.price
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted",
										children: ["First price ", product.firstPrice]
									}),
									saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-forest",
										children: "File saved"
									}) : null
								]
							})
						]
					}) }, product.slug);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-sheet p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl",
						children: "What is still in the way"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
						children: "These four are written. The poster’s exact format needs one free account, or a photo, or a recording. Everything else on the list downloads as the product."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col gap-3",
						children: held.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-line pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/products/$slug",
								params: { slug: product.slug },
								search: { niche: nicheId },
								className: "font-semibold hover:text-forest",
								children: [
									product.n,
									". ",
									product.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: product.missing
							})]
						}, product.slug))
					})
				]
			})
		]
	});
}
//#endregion
export { Home as component };
