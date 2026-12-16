import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-CpCRFhO8.js
var niches = [
	{
		id: "freelancers",
		label: "Freelancers",
		who: "freelance designers and copywriters",
		buyer: "a freelancer stuck in feast-or-famine months",
		pain: "quiet months, late invoices, and proposals that eat the weekend",
		offer: "a two-week brand and website sprint",
		result: "the next 90 days of paid work on the calendar",
		channel: "Instagram and LinkedIn",
		proof: "a designer who signed two retainers in 30 days after rewriting the proposal",
		ticket: "$2,400",
		objection: "I can just do it myself in Canva",
		cta: "Book a fit call",
		audience: "founders who need a site that sells",
		city: "Austin",
		role: "Brand Designer",
		cheat: "scoping, pricing, and proposals",
		mealName: "desk-day batch cooking",
		line: "Quiet months are a systems problem",
		topics: [
			"proposals",
			"pricing",
			"referrals",
			"retainers"
		]
	},
	{
		id: "coaches",
		label: "Coaches",
		who: "online coaches",
		buyer: "a coach whose DMs go cold after the first reply",
		pain: "tire-kicker calls and clients who arrive with no context",
		offer: "a 12-week group coaching program",
		result: "clients who pay, show up, and finish",
		channel: "Instagram",
		proof: "a coach who filled 8 of 10 seats without running a webinar",
		ticket: "$997",
		objection: "I need to think about the money",
		cta: "Apply for the cohort",
		audience: "professionals who want a plan, not more tips",
		city: "Denver",
		role: "Leadership Coach",
		cheat: "discovery calls and program delivery",
		mealName: "high-protein coaching weeks",
		line: "DMs die when the next step is fuzzy",
		topics: [
			"discovery calls",
			"offers",
			"content",
			"onboarding"
		]
	},
	{
		id: "realtors",
		label: "Realtors",
		who: "real estate agents",
		buyer: "an agent who posts listings and still hears nothing",
		pain: "stale follow-up, awkward past-client texts, and open houses that don't convert",
		offer: "a listing launch and 90-day nurture system",
		result: "more listing appointments that turn into signed agreements",
		channel: "Instagram and email",
		proof: "an agent who booked 4 listing appointments from a revived past-client list",
		ticket: "a listing agreement",
		objection: "We already have an agent in the family",
		cta: "Book a listing consult",
		audience: "homeowners who might sell in the next 6 months",
		city: "Nashville",
		role: "Real Estate Agent",
		cheat: "listing appointments and buyer consults",
		mealName: "meals between showings",
		line: "Listings stall when follow-up stalls",
		topics: [
			"listing appointments",
			"past clients",
			"open houses",
			"follow-up"
		]
	},
	{
		id: "trainers",
		label: "Trainers",
		who: "personal trainers and fitness coaches",
		buyer: "a trainer who loses people after week three",
		pain: "no-shows, random workouts, and clients who vanish when life gets busy",
		offer: "a 12-week training and habit plan",
		result: "clients who train three times a week and stay through the program",
		channel: "Instagram",
		proof: "a trainer who cut cancellations in half with a Sunday check-in",
		ticket: "$750 for 12 weeks",
		objection: "I travel too much to stay consistent",
		cta: "Start the 12-week plan",
		audience: "busy adults who want to feel strong",
		city: "Chicago",
		role: "Personal Trainer",
		cheat: "assessments, programming, and retention",
		mealName: "training-day plates",
		line: "Clients quit when the week has no plan",
		topics: [
			"assessments",
			"programming",
			"check-ins",
			"retention"
		]
	},
	{
		id: "makers",
		label: "Etsy sellers",
		who: "Etsy and handmade sellers",
		buyer: "a maker whose shop goes quiet between drops",
		pain: "fees, slow listings, and no idea which product actually makes money",
		offer: "a listing and shop-ops system",
		result: "listings that get found, and sales between making sessions",
		channel: "Etsy and Pinterest",
		proof: "a seller who doubled listing views by rewriting the first 140 characters",
		ticket: "$18–$36 a printable",
		objection: "The market is too saturated",
		cta: "Open the listing guide",
		audience: "buyers searching for one specific printable",
		city: "Portland",
		role: "Shop Owner",
		cheat: "Etsy search, fees, and listing photos",
		mealName: "low-mess dinners after packing",
		line: "Quiet shops are usually a listing problem",
		topics: [
			"SEO titles",
			"photos",
			"fees",
			"repeat buyers"
		]
	},
	{
		id: "founders",
		label: "Founders",
		who: "early-stage startup founders",
		buyer: "a founder walking into investor meetings",
		pain: "a story that rambles, a deck that buries the point, and no clear ask",
		offer: "a seed narrative and a 10-slide deck",
		result: "a short meeting that ends with a clear next step",
		channel: "LinkedIn and warm intros",
		proof: "a founder who cut 22 slides to 10 and got the second meeting",
		ticket: "a second meeting",
		objection: "We are too early to raise",
		cta: "Request the deck",
		audience: "angels and pre-seed funds",
		city: "New York",
		role: "Startup Founder",
		cheat: "the investor meeting and the deck",
		mealName: "25-minute work-night dinners",
		line: "Meetings stall when the ask is buried",
		topics: [
			"the problem",
			"traction",
			"the ask",
			"use of funds"
		]
	}
];
var nicheIds = new Set(niches.map((n) => n.id));
function isNicheId(value) {
	return nicheIds.has(value);
}
function nicheFromId(id) {
	return niches.find((n) => n.id === id) ?? niches[1];
}
function parseNicheSearch(search) {
	const raw = typeof search.niche === "string" ? search.niche : "";
	return { niche: isNicheId(raw) ? raw : "coaches" };
}
var list = [
	{
		id: "download",
		label: "Download the file from this page",
		detail: "That file is the product. For print products, use Print / Save as PDF and upload the PDF."
	},
	{
		id: "shop",
		label: "Open a free shop and connect a payout",
		detail: "Gumroad, Payhip, Lemon Squeezy, Whop, or Shopify. They run checkout. You need a bank account or PayPal so they can pay you. Check their current fee before you set the price."
	},
	{
		id: "list",
		label: "Paste the listing and set the first price",
		detail: "Upload the file. Copy the title, description, and tags from the Listing tab. Start at the low price."
	},
	{
		id: "post",
		label: "Publish one post the same day",
		detail: "Use a hook from the hook bank. Do not buy ads until a stranger has paid."
	}
];
function withExtra(extra, rest = list) {
	return [...extra, ...rest];
}
var products = [
	{
		n: 1,
		slug: "prompt-packs",
		name: "Prompt packs",
		poster: "Copy-paste prompts for niches",
		price: "$19–$49",
		firstPrice: "$19",
		readiness: "today",
		delivery: "md",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Whop"
		],
		minutes: "20 min to list",
		blurb: (n) => `12 prompts ${n.who} can paste in today, written around ${n.topics[0]}.`,
		blocker: null,
		missing: null,
		upgrade: null,
		steps: list
	},
	{
		n: 2,
		slug: "notion-templates",
		name: "Notion templates",
		poster: "Dashboards for freelancers",
		price: "$15–$49",
		firstPrice: "$19",
		readiness: "account",
		delivery: "notion",
		sellOn: ["Gumroad", "Payhip"],
		minutes: "45 min after import",
		blurb: (n) => `Clients, projects, money, and content — sample rows for ${n.label.toLowerCase()}.`,
		blocker: "The databases are done as CSV files plus a setup guide. A public “Duplicate” link needs a free Notion account: import each CSV, then Share → Publish → Allow duplicate as template. Sell that link.",
		missing: "A free Notion account, then publish a duplicate link.",
		upgrade: null,
		steps: withExtra([{
			id: "notion",
			label: "Publish the template on a free Notion account",
			detail: "Import the four CSVs as databases. Add the views in the guide. Share → Publish → Allow duplicate. Put the link in the shop file."
		}])
	},
	{
		n: 3,
		slug: "resume-kits",
		name: "Resume kits",
		poster: "ATS templates for job seekers",
		price: "$12–$35",
		firstPrice: "$15",
		readiness: "today",
		delivery: "pdf",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Etsy"
		],
		minutes: "25 min to list",
		blurb: (n) => `A one-column ATS resume written as a ${n.role.toLowerCase()} sample, plus a blank structure.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "Before you promise “ATS-proof”",
			body: "One column, no text boxes, no icons, standard headings. Buyers type over the sample. Do not invent employers, degrees, or metrics for them."
		},
		steps: list
	},
	{
		n: 4,
		slug: "email-sequences",
		name: "Email sequences",
		poster: "Plug-and-play launch emails",
		price: "$29–$79",
		firstPrice: "$29",
		readiness: "today",
		delivery: "md",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Whop"
		],
		minutes: "20 min to list",
		blurb: (n) => `Six launch emails that sell ${n.offer}.`,
		blocker: null,
		missing: null,
		upgrade: null,
		steps: list
	},
	{
		n: 5,
		slug: "hook-banks",
		name: "Social hook banks",
		poster: "Viral hooks by niche",
		price: "$15–$39",
		firstPrice: "$15",
		readiness: "today",
		delivery: "md",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Stan Store"
		],
		minutes: "15 min to list",
		blurb: (n) => `24 opening lines for ${n.channel}, grouped so they are not the same joke six times.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "About the “100 hooks” claim",
			body: "This file is 24 finished hooks, not a padded list of 100. Sell it as 24, or duplicate the patterns into more niches yourself. A fake count gets refunds."
		},
		steps: list
	},
	{
		n: 6,
		slug: "carousels",
		name: "Canva carousels",
		poster: "Editable swipe post packs",
		price: "$19–$45",
		firstPrice: "$19",
		readiness: "account",
		delivery: "pdf",
		sellOn: [
			"Gumroad",
			"Etsy",
			"Payhip"
		],
		minutes: "PDF today, Canva in an hour",
		blurb: (n) => `Eight swipe frames about ${n.topics[0]} for ${n.who}.`,
		blocker: "You can print these 8 frames to PDF and sell that today. The editable Canva link from the poster needs a free Canva account: rebuild the frames, then Share → Template link. Canva Pro is only needed if you want Brand Kit and Magic Resize.",
		missing: "A free Canva account only if you want an editable link. The PDF can sell now.",
		upgrade: null,
		steps: withExtra([{
			id: "canva",
			label: "Optional: publish a Canva template link",
			detail: "Recreate the 8 frames in Canva (1080×1350). Share → Template link. That link is the editable product. The PDF still sells without it."
		}])
	},
	{
		n: 7,
		slug: "coloring-books",
		name: "Coloring pages",
		poster: "Printable packs",
		price: "$7–$19",
		firstPrice: "$7",
		readiness: "today",
		delivery: "svg",
		sellOn: [
			"Etsy",
			"Gumroad",
			"Payhip"
		],
		minutes: "30 min to list",
		blurb: () => "Six original print pages: house, rocket, fish, butterfly, mandala, quilt.",
		blocker: null,
		missing: null,
		upgrade: {
			title: "This is not a 40-page character book yet",
			body: "A $12–$19 kids book on Etsy or KDP usually wants 24–40 pages. Draw or commission original characters. Do not trace copyrighted characters. KDP also wants a PDF with bleed. Etsy needs a photo of a printed page, and each listing has a fee. Open the SVG in a browser and print to PDF, or drop it into Figma (free) and export."
		},
		steps: list
	},
	{
		n: 8,
		slug: "study-guides",
		name: "AI study guides",
		poster: "Cheat sheets, not fake exams",
		price: "$9–$29",
		firstPrice: "$12",
		readiness: "today",
		delivery: "pdf",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Etsy"
		],
		minutes: "25 min to list",
		blurb: (n) => `A one-sitting cheat sheet for ${n.cheat}.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "If you want a real exam guide",
			body: "Swap this sheet onto a public syllabus you are allowed to use. Do not paste a publisher’s textbook, a paid course, or official exam items. Say which outline you used."
		},
		steps: list
	},
	{
		n: 9,
		slug: "meal-planners",
		name: "Meal planner PDFs",
		poster: "Weekly grocery and prep guides",
		price: "$9–$25",
		firstPrice: "$12",
		readiness: "today",
		delivery: "pdf",
		sellOn: [
			"Etsy",
			"Gumroad",
			"Payhip"
		],
		minutes: "25 min to list",
		blurb: (n) => `A 7-day ${n.mealName} plan with a grocery list.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "Do not call it medical advice",
			body: "These are ordinary meals for busy adults. If you sell to people with medical diets, have a qualified person review the plan. Allergies are the buyer’s to check."
		},
		steps: list
	},
	{
		n: 10,
		slug: "cold-dms",
		name: "Cold DM scripts",
		poster: "Outreach packs",
		price: "$25–$69",
		firstPrice: "$29",
		readiness: "today",
		delivery: "md",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Whop"
		],
		minutes: "20 min to list",
		blurb: (n) => `Six short scripts for ${n.who}, plus the rules that keep accounts alive.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "Platforms ban spray-and-pray",
			body: "The first line has to be about the recipient. Do not tell buyers to send 100 identical DMs. That gets accounts restricted, and it is a bad product."
		},
		steps: list
	},
	{
		n: 11,
		slug: "pitch-decks",
		name: "Pitch deck kits",
		poster: "Slides with a point",
		price: "$39–$99",
		firstPrice: "$39",
		readiness: "today",
		delivery: "pdf",
		sellOn: ["Gumroad", "Payhip"],
		minutes: "30 min to list",
		blurb: (n) => n.id === "founders" ? "Ten investor slides with the ask on slide 2 and again at the end." : `Ten client-pitch slides for ${n.offer}. Investor framing is the Founders niche.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "If a buyer expects PowerPoint",
			body: "Print / Save as PDF is the file most shops can deliver today. To ship .pptx, paste each slide into Google Slides or PowerPoint. Do not invent revenue, users, or logos."
		},
		steps: list
	},
	{
		n: 12,
		slug: "ad-creatives",
		name: "Ad creative packs",
		poster: "Static ad templates",
		price: "$29–$79",
		firstPrice: "$29",
		readiness: "today",
		delivery: "svg",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Etsy"
		],
		minutes: "35 min to list",
		blurb: (n) => `Four square templates advertising ${n.offer}, with the words already set.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "PNG export and real product photos",
			body: "Open each SVG in Figma (free) or a browser and export 1080×1080 PNG if the shop wants images. Lifestyle photos help store ads, and you may only use photos you have rights to. A Meta or TikTok ad account is for running ads, not for selling the templates. Do not run paid traffic until the product page has made an organic sale."
		},
		steps: list
	},
	{
		n: 13,
		slug: "workbooks",
		name: "Ebook workbooks",
		poster: "Guided action sheets",
		price: "$15–$39",
		firstPrice: "$19",
		readiness: "today",
		delivery: "pdf",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Etsy"
		],
		minutes: "25 min to list",
		blurb: (n) => `Five work sessions that move ${n.buyer} toward ${n.result}.`,
		blocker: null,
		missing: null,
		upgrade: null,
		steps: list
	},
	{
		n: 14,
		slug: "spreadsheets",
		name: "Spreadsheet tools",
		poster: "Budget and ROI trackers",
		price: "$12–$35",
		firstPrice: "$15",
		readiness: "today",
		delivery: "csv",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Etsy"
		],
		minutes: "25 min to list",
		blurb: (n) => `A monthly budget and a simple ad ROI sheet sized for ${n.label.toLowerCase()}.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "Google Sheets template link",
			body: "The CSV opens in Sheets or Excel. A one-click “Make a copy” link needs a free Google account: import the CSV, then Share → Publish or share as “Anyone with the link can view” and tell buyers to make a copy."
		},
		steps: list
	},
	{
		n: 15,
		slug: "podcast-kits",
		name: "Podcast show kits",
		poster: "Scripts and sponsor decks",
		price: "$19–$49",
		firstPrice: "$24",
		readiness: "today",
		delivery: "md",
		sellOn: ["Gumroad", "Payhip"],
		minutes: "20 min to list",
		blurb: (n) => `Show premise, intro, 8 episodes, questions, and a 30-second sponsor read for ${n.who}.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "Audio still has to be recorded",
			body: "This is the paper kit: scripts and a one-sheet. A microphone, an intro sound you have rights to, and a host (Spotify for Podcasters or similar) are separate. Do not sell fake download numbers."
		},
		steps: list
	},
	{
		n: 16,
		slug: "etsy-bundles",
		name: "Etsy shop bundles",
		poster: "Printable planners and art",
		price: "$9–$29",
		firstPrice: "$12",
		readiness: "account",
		delivery: "pdf",
		sellOn: ["Etsy", "Gumroad"],
		minutes: "Shop opening, then one listing",
		blurb: () => "A weekly desk planner plus an Etsy title, tags, and description you can paste.",
		blocker: "The planner file is done, and you can sell the PDF on Gumroad today. Selling it on Etsy needs a shop (free to open), listing photos of a printed page, and Etsy’s listing fee. Wall-art prints are not in this file — see Coloring pages for original print art, or commission art you can license.",
		missing: "An Etsy shop and a photo of the printed page. Gumroad can sell the PDF now.",
		upgrade: null,
		steps: withExtra([{
			id: "etsy",
			label: "Open the Etsy shop before you use Etsy",
			detail: "Print one planner page and photograph it in daylight. Write the listing with the title and 13 tags from this file. Gumroad does not need that photo."
		}])
	},
	{
		n: 17,
		slug: "onboarding",
		name: "Client onboarding",
		poster: "Welcome packets",
		price: "$25–$65",
		firstPrice: "$27",
		readiness: "today",
		delivery: "pdf",
		sellOn: ["Gumroad", "Payhip"],
		minutes: "25 min to list",
		blurb: (n) => `Welcome letter, first 14 days, questionnaire, and boundaries for ${n.who}.`,
		blocker: null,
		missing: null,
		upgrade: null,
		steps: list
	},
	{
		n: 18,
		slug: "youtube-scripts",
		name: "YouTube scripts",
		poster: "Intros and hook packs",
		price: "$19–$49",
		firstPrice: "$19",
		readiness: "today",
		delivery: "md",
		sellOn: ["Gumroad", "Payhip"],
		minutes: "20 min to list",
		blurb: (n) => `Four timed scripts ${n.who} can record without staring at a blank doc.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "A script is not a channel",
			body: "Buyers still film, edit, and own the thumbnail. Do not promise virality. The first 5 seconds are written so they can be said out loud in one breath."
		},
		steps: list
	},
	{
		n: 19,
		slug: "landing-copy",
		name: "Landing page copy",
		poster: "Fill-in frameworks that are already filled",
		price: "$29–$79",
		firstPrice: "$29",
		readiness: "today",
		delivery: "md",
		sellOn: [
			"Gumroad",
			"Payhip",
			"Whop"
		],
		minutes: "20 min to list",
		blurb: (n) => `Headline, proof, offer, objections, and FAQ for ${n.offer}.`,
		blocker: null,
		missing: null,
		upgrade: {
			title: "If you want to sell a built page",
			body: "This product is the copy. A designed page needs a builder (Carrd, Framer, Shopify, or your own site) and a checkout link. You can sell the copy without building the page."
		},
		steps: list
	},
	{
		n: 20,
		slug: "mini-courses",
		name: "AI mini courses",
		poster: "Short lessons, screen record later",
		price: "$27–$97",
		firstPrice: "$27",
		readiness: "account",
		delivery: "md",
		sellOn: [
			"Whop",
			"Gumroad",
			"Payhip"
		],
		minutes: "Written course today, video in an afternoon",
		blurb: (n) => `Five lessons that get ${n.who} to ${n.result}. Scripts included.`,
		blocker: "The written course — lessons, spoken scripts, shot lists, and worksheets — can sell today as a text course. The poster’s “screen recorded guides” need a free Loom (or any screen recorder), a slide or doc on screen, and about two hours. Upload the videos next to the worksheets.",
		missing: "A screen recording if you want video. The written lessons can sell now.",
		upgrade: null,
		steps: withExtra([{
			id: "loom",
			label: "Record the five lessons if you want video",
			detail: "Read the script. Follow the shot list. Export from Loom or your phone. Host the videos on Gumroad, Whop, or unlisted links. Do not upload footage you don’t own."
		}])
	}
];
function productBySlug(slug) {
	return products.find((p) => p.slug === slug);
}
var todayCount = products.filter((p) => p.readiness === "today").length;
var accountCount = products.filter((p) => p.readiness === "account").length;
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-ByCx1vPk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-0bv4D9ts.css";
var APP_NAME = "Ready Desk";
var Route$2 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Sixteen digital products you can download and sell, plus the exact account still blocking the other four."
			},
			{
				name: "theme-color",
				content: "#f4efe6"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-BvDXKlRD.mjs");
var Route$1 = createFileRoute("/")({
	validateSearch: parseNicheSearch,
	head: () => ({ meta: [{ title: "Ready Desk — digital products you can sell" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./products._slug-CJlfMsrE.mjs");
var Route = createFileRoute("/products/$slug")({
	validateSearch: parseNicheSearch,
	head: ({ params }) => ({ meta: [{ title: `${productBySlug(params.slug)?.name ?? "Product"} — Ready Desk` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	ProductsSlugRoute: Route.update({
		id: "/products/$slug",
		path: "/products/$slug",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { nicheFromId as a, products as c, accountCount as i, todayCount as l, Route as n, niches as o, Route$1 as r, productBySlug as s, router_exports as t };
