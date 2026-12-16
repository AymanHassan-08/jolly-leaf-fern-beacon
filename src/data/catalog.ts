import type { Niche } from "@/data/niches";

export type Readiness = "today" | "account";
export type Delivery = "md" | "pdf" | "csv" | "svg" | "notion";

export type Step = {
  id: string;
  label: string;
  detail: string;
};

export type Product = {
  n: number;
  slug: string;
  name: string;
  poster: string;
  price: string;
  firstPrice: string;
  readiness: Readiness;
  delivery: Delivery;
  sellOn: string[];
  minutes: string;
  blurb: (n: Niche) => string;
  blocker: string | null;
  missing: string | null;
  upgrade: { title: string; body: string } | null;
  steps: Step[];
};

const list: Step[] = [
  {
    id: "download",
    label: "Download the file from this page",
    detail: "That file is the product. For print products, use Print / Save as PDF and upload the PDF.",
  },
  {
    id: "shop",
    label: "Open a free shop and connect a payout",
    detail:
      "Gumroad, Payhip, Lemon Squeezy, Whop, or Shopify. They run checkout. You need a bank account or PayPal so they can pay you. Check their current fee before you set the price.",
  },
  {
    id: "list",
    label: "Paste the listing and set the first price",
    detail: "Upload the file. Copy the title, description, and tags from the Listing tab. Start at the low price.",
  },
  {
    id: "post",
    label: "Publish one post the same day",
    detail: "Use a hook from the hook bank. Do not buy ads until a stranger has paid.",
  },
];

function withExtra(extra: Step[], rest = list): Step[] {
  return [...extra, ...rest];
}

export const products: Product[] = [
  {
    n: 1,
    slug: "prompt-packs",
    name: "Prompt packs",
    poster: "Copy-paste prompts for niches",
    price: "$19–$49",
    firstPrice: "$19",
    readiness: "today",
    delivery: "md",
    sellOn: ["Gumroad", "Payhip", "Whop"],
    minutes: "20 min to list",
    blurb: (n) => `12 prompts ${n.who} can paste in today, written around ${n.topics[0]}.`,
    blocker: null,
    missing: null,
    upgrade: null,
    steps: list,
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
    blocker:
      "The databases are done as CSV files plus a setup guide. A public “Duplicate” link needs a free Notion account: import each CSV, then Share → Publish → Allow duplicate as template. Sell that link.",
    missing: "A free Notion account, then publish a duplicate link.",
    upgrade: null,
    steps: withExtra([
      {
        id: "notion",
        label: "Publish the template on a free Notion account",
        detail:
          "Import the four CSVs as databases. Add the views in the guide. Share → Publish → Allow duplicate. Put the link in the shop file.",
      },
    ]),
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
    sellOn: ["Gumroad", "Payhip", "Etsy"],
    minutes: "25 min to list",
    blurb: (n) => `A one-column ATS resume written as a ${n.role.toLowerCase()} sample, plus a blank structure.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "Before you promise “ATS-proof”",
      body: "One column, no text boxes, no icons, standard headings. Buyers type over the sample. Do not invent employers, degrees, or metrics for them.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Whop"],
    minutes: "20 min to list",
    blurb: (n) => `Six launch emails that sell ${n.offer}.`,
    blocker: null,
    missing: null,
    upgrade: null,
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Stan Store"],
    minutes: "15 min to list",
    blurb: (n) => `24 opening lines for ${n.channel}, grouped so they are not the same joke six times.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "About the “100 hooks” claim",
      body: "This file is 24 finished hooks, not a padded list of 100. Sell it as 24, or duplicate the patterns into more niches yourself. A fake count gets refunds.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Etsy", "Payhip"],
    minutes: "PDF today, Canva in an hour",
    blurb: (n) => `Eight swipe frames about ${n.topics[0]} for ${n.who}.`,
    blocker:
      "You can print these 8 frames to PDF and sell that today. The editable Canva link from the poster needs a free Canva account: rebuild the frames, then Share → Template link. Canva Pro is only needed if you want Brand Kit and Magic Resize.",
    missing: "A free Canva account only if you want an editable link. The PDF can sell now.",
    upgrade: null,
    steps: withExtra([
      {
        id: "canva",
        label: "Optional: publish a Canva template link",
        detail:
          "Recreate the 8 frames in Canva (1080×1350). Share → Template link. That link is the editable product. The PDF still sells without it.",
      },
    ]),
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
    sellOn: ["Etsy", "Gumroad", "Payhip"],
    minutes: "30 min to list",
    blurb: () => "Six original print pages: house, rocket, fish, butterfly, mandala, quilt.",
    blocker: null,
    missing: null,
    upgrade: {
      title: "This is not a 40-page character book yet",
      body: "A $12–$19 kids book on Etsy or KDP usually wants 24–40 pages. Draw or commission original characters. Do not trace copyrighted characters. KDP also wants a PDF with bleed. Etsy needs a photo of a printed page, and each listing has a fee. Open the SVG in a browser and print to PDF, or drop it into Figma (free) and export.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Etsy"],
    minutes: "25 min to list",
    blurb: (n) => `A one-sitting cheat sheet for ${n.cheat}.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "If you want a real exam guide",
      body: "Swap this sheet onto a public syllabus you are allowed to use. Do not paste a publisher’s textbook, a paid course, or official exam items. Say which outline you used.",
    },
    steps: list,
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
    sellOn: ["Etsy", "Gumroad", "Payhip"],
    minutes: "25 min to list",
    blurb: (n) => `A 7-day ${n.mealName} plan with a grocery list.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "Do not call it medical advice",
      body: "These are ordinary meals for busy adults. If you sell to people with medical diets, have a qualified person review the plan. Allergies are the buyer’s to check.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Whop"],
    minutes: "20 min to list",
    blurb: (n) => `Six short scripts for ${n.who}, plus the rules that keep accounts alive.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "Platforms ban spray-and-pray",
      body: "The first line has to be about the recipient. Do not tell buyers to send 100 identical DMs. That gets accounts restricted, and it is a bad product.",
    },
    steps: list,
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
    blurb: (n) =>
      n.id === "founders"
        ? "Ten investor slides with the ask on slide 2 and again at the end."
        : `Ten client-pitch slides for ${n.offer}. Investor framing is the Founders niche.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "If a buyer expects PowerPoint",
      body: "Print / Save as PDF is the file most shops can deliver today. To ship .pptx, paste each slide into Google Slides or PowerPoint. Do not invent revenue, users, or logos.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Etsy"],
    minutes: "35 min to list",
    blurb: (n) => `Four square templates advertising ${n.offer}, with the words already set.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "PNG export and real product photos",
      body: "Open each SVG in Figma (free) or a browser and export 1080×1080 PNG if the shop wants images. Lifestyle photos help store ads, and you may only use photos you have rights to. A Meta or TikTok ad account is for running ads, not for selling the templates. Do not run paid traffic until the product page has made an organic sale.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Etsy"],
    minutes: "25 min to list",
    blurb: (n) => `Five work sessions that move ${n.buyer} toward ${n.result}.`,
    blocker: null,
    missing: null,
    upgrade: null,
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Etsy"],
    minutes: "25 min to list",
    blurb: (n) => `A monthly budget and a simple ad ROI sheet sized for ${n.label.toLowerCase()}.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "Google Sheets template link",
      body: "The CSV opens in Sheets or Excel. A one-click “Make a copy” link needs a free Google account: import the CSV, then Share → Publish or share as “Anyone with the link can view” and tell buyers to make a copy.",
    },
    steps: list,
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
      body: "This is the paper kit: scripts and a one-sheet. A microphone, an intro sound you have rights to, and a host (Spotify for Podcasters or similar) are separate. Do not sell fake download numbers.",
    },
    steps: list,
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
    blocker:
      "The planner file is done, and you can sell the PDF on Gumroad today. Selling it on Etsy needs a shop (free to open), listing photos of a printed page, and Etsy’s listing fee. Wall-art prints are not in this file — see Coloring pages for original print art, or commission art you can license.",
    missing: "An Etsy shop and a photo of the printed page. Gumroad can sell the PDF now.",
    upgrade: null,
    steps: withExtra([
      {
        id: "etsy",
        label: "Open the Etsy shop before you use Etsy",
        detail:
          "Print one planner page and photograph it in daylight. Write the listing with the title and 13 tags from this file. Gumroad does not need that photo.",
      },
    ]),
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
    steps: list,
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
      body: "Buyers still film, edit, and own the thumbnail. Do not promise virality. The first 5 seconds are written so they can be said out loud in one breath.",
    },
    steps: list,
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
    sellOn: ["Gumroad", "Payhip", "Whop"],
    minutes: "20 min to list",
    blurb: (n) => `Headline, proof, offer, objections, and FAQ for ${n.offer}.`,
    blocker: null,
    missing: null,
    upgrade: {
      title: "If you want to sell a built page",
      body: "This product is the copy. A designed page needs a builder (Carrd, Framer, Shopify, or your own site) and a checkout link. You can sell the copy without building the page.",
    },
    steps: list,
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
    sellOn: ["Whop", "Gumroad", "Payhip"],
    minutes: "Written course today, video in an afternoon",
    blurb: (n) => `Five lessons that get ${n.who} to ${n.result}. Scripts included.`,
    blocker:
      "The written course — lessons, spoken scripts, shot lists, and worksheets — can sell today as a text course. The poster’s “screen recorded guides” need a free Loom (or any screen recorder), a slide or doc on screen, and about two hours. Upload the videos next to the worksheets.",
    missing: "A screen recording if you want video. The written lessons can sell now.",
    upgrade: null,
    steps: withExtra([
      {
        id: "loom",
        label: "Record the five lessons if you want video",
        detail:
          "Read the script. Follow the shot list. Export from Loom or your phone. Host the videos on Gumroad, Whop, or unlisted links. Do not upload footage you don’t own.",
      },
    ]),
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const todayCount = products.filter((p) => p.readiness === "today").length;
export const accountCount = products.filter((p) => p.readiness === "account").length;
