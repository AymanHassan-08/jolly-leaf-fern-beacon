import { adFiles, coloringPages, type SvgFile } from "@/data/art";
import { productBySlug } from "@/data/catalog";
import type { DownloadFile } from "@/lib/files";
import { nicheFromId, type Niche } from "@/data/niches";

export type Card = { title: string; meta?: string; body: string; copy?: string };
export type StackSection = { heading: string; note?: string; items: Card[] };

export type ResumeSample = {
  name: string;
  title: string;
  contact: string;
  summary: string;
  skills: string[];
  roles: { where: string; dates: string; bullets: string[] }[];
  education: string;
};

export type MealDay = {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  prep: string;
};

export type SheetRow = { name: string; planned: number; actual: number };
export type Slide = { kicker: string; title: string; points: string[] };
export type NotionBase = { name: string; columns: string[]; rows: string[][] };
export type LandingPage = {
  eyebrow: string;
  hero: string;
  sub: string;
  bullets: string[];
  steps: string[];
  faq: { q: string; a: string }[];
  cta: string;
  price: string;
};
export type CarouselSlide = { index: string; kicker: string; headline: string; body: string };
export type Lesson = {
  n: string;
  title: string;
  minutes: string;
  teach: string;
  script: string;
  shot: string;
  task: string;
};

export type View =
  | { kind: "stack"; sections: StackSection[] }
  | { kind: "resume"; sample: ResumeSample; guide: string }
  | { kind: "meals"; intro: string; days: MealDay[]; grocery: { group: string; items: string[] }[] }
  | { kind: "sheet"; note: string; rows: SheetRow[]; spend: number; revenue: number }
  | { kind: "deck"; slides: Slide[] }
  | { kind: "notion"; guide: string; bases: NotionBase[] }
  | { kind: "landing"; page: LandingPage }
  | { kind: "carousel"; slides: CarouselSlide[] }
  | { kind: "svgpack"; intro: string; files: SvgFile[] }
  | { kind: "course"; lessons: Lesson[] };

export type Built = {
  title: string;
  dek: string;
  filename: string;
  mime: string;
  fileBody: string;
  extraFiles: DownloadFile[];
  listing: { title: string; description: string; bullets: string[]; tags: string[] };
  view: View;
};

const LICENSE =
  "License: you may sell this file as your own product. Your buyer gets personal use and may not resell it. Do not claim a celebrity, a brand, or a platform wrote it. Replace every [BRACKET] before you send it to a customer or a client. This is not income advice, medical advice, or a promise that a post will go viral.";

function licenseBlock(): string {
  return `\n\n---\n${LICENSE}\n`;
}

function mdStack(title: string, dek: string, sections: StackSection[]): string {
  const body = sections
    .map((section) => {
      const items = section.items
        .map((item) => {
          const meta = item.meta ? `_${item.meta}_\n\n` : "";
          return `### ${item.title}\n\n${meta}${item.body}`;
        })
        .join("\n\n");
      const note = section.note ? `${section.note}\n\n` : "";
      return `## ${section.heading}\n\n${note}${items}`;
    })
    .join("\n\n");
  return `# ${title}\n\n${dek}\n\n${body}${licenseBlock()}`;
}

function listing(title: string, dek: string, bullets: string[], tags: string[]) {
  return {
    title,
    description: `${dek}\n\nWhat's inside:\n${bullets.map((b) => `• ${b}`).join("\n")}\n\nInstant digital download. For personal use by the buyer. Not a done-for-you service.`,
    bullets,
    tags,
  };
}

function csv(columns: string[], rows: string[][]): string {
  const esc = (cell: string) => `"${cell.replaceAll('"', '""')}"`;
  return [columns.map(esc).join(","), ...rows.map((row) => row.map(esc).join(","))].join("\n");
}

function fileName(title: string, ext: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base}.${ext}`;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const BREAKFASTS = [
  "Overnight oats: 1/2 cup oats, chia, frozen berries, a spoon of yogurt.",
  "Two eggs on toast, tomato, olive oil, salt.",
  "Cottage cheese, fruit, a small handful of walnuts.",
  "Yogurt, a portion of granola you bagged on Sunday, honey.",
  "Egg and bean wrap with salsa. One pan.",
  "Smoothie: milk, banana, a handful of spinach, peanut butter.",
  "Leftover rice, fried egg, scallion, a splash of soy.",
];

const LUNCHES = [
  "Chicken or chickpeas, rice, cucumber, yogurt or tahini.",
  "Tuna or white beans, olive oil, lemon, herbs, toast.",
  "Whatever dinner is left. Do not cook a second meal.",
  "Wrap: turkey, tofu, or hummus, crunchy veg, mustard.",
  "A freezer soup portion and toast.",
  "Grain bowl: quinoa or rice, roasted veg, olive oil, salt.",
  "Egg salad or hummus on bread, plus salad greens.",
];

const DINNERS: Record<string, string[]> = {
  freelancers: [
    "Sheet-pan chicken thighs or tofu, potatoes, onion. 400°F, about 35 minutes.",
    "Lentil pasta, a jar of tomatoes, a handful of spinach, chili flake.",
    "Bean tacos, cabbage, salsa, lime. One pan.",
    "Rice, egg, frozen peas, soy, sesame oil.",
    "Baked salmon or tofu, broccoli, lemon, a little butter or oil.",
    "Carton tomato soup, grilled cheese, a side salad you don't fuss over.",
    "Yesterday's grains, a fried egg, hot sauce.",
  ],
  coaches: [
    "Chicken, roasted sweet potato, a pile of greens, olive oil.",
    "Turkey or lentil chili. Make a pot. Eat it three times.",
    "Salmon or chickpeas, quinoa, cucumber, yogurt and dill.",
    "A potato, a salad, and either a lentil patty or a small steak.",
    "Shrimp or tofu stir-fry, snap peas, rice.",
    "Yogurt-marinaded chicken or cauliflower, tomato salad.",
    "Frittata from leftover veg, fruit on the side.",
  ],
  realtors: [
    "Rotisserie chicken, a bagged salad, microwave rice. Home in 12 minutes.",
    "Pasta, jar sauce, frozen meatballs or a can of beans.",
    "Quesadillas, black beans, salsa, an apple.",
    "Fried rice, but only if yesterday's rice is already cooked.",
    "Sheet-pan sausage or tempeh, peppers, potatoes.",
    "Tuna melt, a pickle, carrot sticks.",
    "Eggs, toast, fruit. Call it dinner.",
  ],
  trainers: [
    "Chicken or tofu, a cupped handful of rice, a fist of broccoli.",
    "Lean beef or lentils, a potato, green beans.",
    "Turkey or hummus wraps and a big salad. Keep dinner lighter if you trained hard.",
    "White fish or beans, couscous, a salad with olive oil.",
    "Omelet with three eggs and veg. Add oats only on a training day if you are still hungry.",
    "Chili with extra beans, a scoop of rice.",
    "Prawns or tempeh, a heap of veg, rice.",
  ],
  makers: [
    "One-pot minestrone and bread. It can sit while you pack orders.",
    "Baked potatoes, beans, cheese or a yogurt dollop, salad.",
    "Noodles, peanut sauce, frozen veg, an egg.",
    "Sheet-pan gnocchi, tomatoes, spinach.",
    "Fried rice from the rice you made while the printer ran.",
    "Soup and toast. Stop there.",
    "Pasta, garlic, olive oil, chili, parsley. Ten minutes.",
  ],
  founders: [
    "Chicken sausage or chickpeas, a bag of kale, garlic, olive oil. One pan, 20 minutes.",
    "Broth, noodles, frozen veg, an egg dropped in at the end.",
    "A grain bowl from grains you cooked on Sunday.",
    "Tacos: canned beans, cabbage, salsa, a tortilla.",
    "A salmon fillet or tofu slab, microwave rice, a salad kit.",
    "Omelet, toast, tomato.",
    "Leftovers on purpose. Put them on a plate so it feels like a decision.",
  ],
};

const GROCERY: Record<string, { group: string; items: string[] }[]> = {
  freelancers: [
    { group: "Proteins", items: ["Eggs", "Chicken thighs or tofu", "Canned beans", "Yogurt"] },
    { group: "Plants and pantry", items: ["Oats", "Frozen berries", "Pasta", "Jar tomatoes", "Potatoes", "Onion", "Spinach", "Rice"] },
    { group: "Finishers", items: ["Olive oil", "Lemons", "Chili flake", "Bread", "Peanut butter"] },
  ],
  coaches: [
    { group: "Proteins", items: ["Chicken", "Ground turkey or dry lentils", "Salmon or chickpeas", "Greek yogurt", "Eggs"] },
    { group: "Plants", items: ["Sweet potatoes", "Greens", "Cucumber", "Broccoli or snap peas", "Tomatoes", "Fruit"] },
    { group: "Pantry", items: ["Quinoa or rice", "Canned tomatoes", "Olive oil", "Cumin", "Dill"] },
  ],
  realtors: [
    { group: "Fast proteins", items: ["Rotisserie chicken", "Eggs", "Canned tuna", "Frozen meatballs or canned beans"] },
    { group: "No-chop sides", items: ["Bagged salad", "Microwave rice", "Pasta", "Jar sauce", "Tortillas", "Apples"] },
    { group: "Backup", items: ["Bread", "Cheese", "Salsa", "Pickles", "Carrots"] },
  ],
  trainers: [
    { group: "Proteins", items: ["Chicken breast or tofu", "Eggs", "White fish or beans", "Lean beef or lentils", "Greek yogurt"] },
    { group: "Carbs you'll measure", items: ["Rice", "Potatoes", "Oats", "Couscous", "Fruit"] },
    { group: "Volume", items: ["Broccoli", "Green beans", "Salad greens", "Chili beans", "Frozen veg"] },
  ],
  makers: [
    { group: "One-pot staples", items: ["Canned tomatoes", "Beans", "Pasta", "Gnocchi", "Eggs", "Potatoes"] },
    { group: "Freezer friends", items: ["Frozen veg", "Bread", "Spinach"] },
    { group: "Flavor", items: ["Peanut butter", "Soy sauce", "Garlic", "Chili", "Olive oil"] },
  ],
  founders: [
    { group: "20-minute proteins", items: ["Eggs", "Canned beans", "Chicken sausage or tofu", "Salmon or extra tofu"] },
    { group: "Already-easy plants", items: ["Bagged kale", "Salad kit", "Frozen veg", "Cabbage", "Tomatoes"] },
    { group: "Sunday once", items: ["Rice or other grains", "Tortillas", "Broth", "Noodles", "Salsa"] },
  ],
};

function mealsFor(n: Niche): MealDay[] {
  const dinners = DINNERS[n.id] ?? DINNERS.freelancers;
  const prep = [
    "Start oats if tomorrow is an oat day.",
    "Cook a pot of rice or grains while you answer email.",
    "Wash the greens. That is the whole prep.",
    "Portion leftovers into tomorrow's lunch box.",
    "Check the freezer soup. Thaw one.",
    "Chop nothing. Buy one thing pre-cut if the week got away.",
    "Write next week's missing three groceries on a note.",
  ];
  return DAYS.map((day, i) => ({
    day,
    breakfast: BREAKFASTS[i] ?? BREAKFASTS[0],
    lunch: LUNCHES[i] ?? LUNCHES[0],
    dinner: dinners[i] ?? dinners[0],
    prep: prep[i] ?? prep[0],
  }));
}

function promptsFor(n: Niche): Card[] {
  const rules =
    "Rules: short sentences. No hype words (unlock, elevate, game-changer). If a fact is missing, write [NEED A REAL NUMBER] instead of inventing one. Plain text, no emojis.";
  return [
    {
      title: "Steal the words buyers already use",
      meta: "Research · paste into any chat model",
      body: `You write customer research for ${n.who}. Audience: ${n.audience}. Pain they already feel: ${n.pain}.

${rules}

Task: produce 15 phrases a real person would type into a search box or a DM. Sort them into pain, wish, and objection. Mark the 5 I should use as headlines.

Output: a table with columns Phrase | Bucket | Why it sounds human.`,
    },
    {
      title: "Say the offer in one sentence",
      meta: "Offer",
      body: `You are a blunt offer editor. The seller is one of ${n.who}. Working offer: ${n.offer}. Buyer: ${n.buyer}. Result they want: ${n.result}. Price context: ${n.ticket}.

${rules}

Write 8 versions of a single sentence: who it is for, what they get, and the result. Then pick the one a tired person can repeat after one reading, and say why the others lost.

Do not add a bonus stack.`,
    },
    {
      title: "Price it without a fake scarcity timer",
      meta: "Pricing",
      body: `Help ${n.who} price ${n.offer}. Context ticket: ${n.ticket}. Buyer objection: "${n.objection}".

${rules}

Give three prices: entry, standard, and a higher one that includes a real extra (a review call, a template pack, or done-with-you — pick one and name the hours). For each price, list what is included and what is not. Flag anything that would be a lie if the seller has no proof yet.

Output in a table.`,
    },
    {
      title: "Draft the proposal they keep rewriting",
      meta: "Sales",
      body: `Write a one-page proposal ${n.who} can send after a call. Offer: ${n.offer}. Result: ${n.result}. City flavor, if useful: ${n.city}.

${rules}

Sections, in this order: what I heard, what I will do, what I will not do, timeline in weeks, price, what I need from you, how to say yes.

Leave [CLIENT NAME], [START DATE], and [PRICE] in brackets. Keep it under 350 words.`,
    },
    {
      title: "A week of posts that are not tips for tips' sake",
      meta: "Content",
      body: `Plan 5 posts for ${n.channel}. The account belongs to ${n.who}. Topics to draw from: ${n.topics.join(", ")}. Point of view: ${n.line}.

${rules}

For each post: a first line that can stand alone, 80–120 words of body, and a last line that asks for a reply or points to ${n.cta}. No "link in bio" on all five. Vary the job: one story, one mistake, one how-to, one proof, one invitation.

Proof post must use this placeholder if I don't supply a story: [ONE TRUE CLIENT RESULT].`,
    },
    {
      title: "Rewrite a limp hook",
      meta: "Content",
      body: `Rewrite opening lines for ${n.who}. Audience: ${n.audience}.

I will paste a draft under DRAFT. If I forget, use this weak draft: "Here are 5 tips to grow your business."

${rules}

Return 10 replacements. At least 3 must be specific to ${n.topics[0]}. Ban questions that could apply to any industry. After the list, mark the 2 you would actually post and the reason.`,
    },
    {
      title: "Answer the objection without a script voice",
      meta: "Sales",
      body: `The buyer of ${n.offer} says: "${n.objection}".

${rules}

Write 5 replies a human could say on a call. Each reply: acknowledge, one fact or reframe, one question back. No fake urgency. No "I totally get it" as the whole answer. Under 70 words each.

Then write the one-sentence version for a DM.`,
    },
    {
      title: "Discovery questions that qualify",
      meta: "Sales",
      body: `Write the call guide for ${n.who} selling ${n.offer}. Result on the table: ${n.result}.

${rules}

10 questions, in the order to ask them. Mark which 3 must be answered before a price is said. Add the line to use when the person is curious but not a fit. Add the line that states the price without apologizing. Price placeholder: [PRICE], reference point ${n.ticket}.`,
    },
    {
      title: "Turn messy notes into one proof story",
      meta: "Proof",
      body: `Shape a case story for ${n.who}. Seed, which may be incomplete: ${n.proof}.

${rules}

If the seed is not the seller's own client, say so at the top and write it as a teaching example labeled EXAMPLE, not as their testimonial.

Output: 120-word story (before, what changed, after), a 25-word version for a post, and three numbers I still need to verify marked [CHECK]. Do not invent revenue.`,
    },
    {
      title: "FAQ that belongs on the page",
      meta: "Page",
      body: `Write 8 FAQs for a page selling ${n.offer} to ${n.audience}. Known objection: "${n.objection}". Call to action: ${n.cta}.

${rules}

Each answer under 60 words. Include: who it is not for, how long it takes, what the buyer must do, refund stance as [YOUR REFUND RULE], and whether this is beginner-friendly. No medical, legal, or income guarantees.`,
    },
    {
      title: "Delivery checklist so the work doesn't sprawl",
      meta: "Ops",
      body: `Build the delivery checklist for ${n.offer} sold by ${n.who}.

${rules}

Phases: kickoff, middle, handoff. 12 checklist lines a contractor could follow. Include the email to send on day 1 and the email to send with the final files. Leave [LINK] where a file link goes. Name the scope items that are extra and should be declined or billed.`,
    },
    {
      title: "Friday review, 20 minutes",
      meta: "Ops",
      body: `Design a Friday review for ${n.who}. The result they are protecting: ${n.result}. Channels: ${n.channel}.

${rules}

A 20-minute agenda with timestamps. Questions only they can answer from their own numbers: inquiries, proposals or applications, yeses, money in, one post that did nothing. End with the single task for Monday. No habit-tracker poetry.`,
    },
  ];
}

function emailsFor(n: Niche): Card[] {
  return [
    {
      title: "Email 1 — the problem, no pitch",
      meta: "Send on day 0 · subject and body",
      body: `Subject: The quiet part of the work
Preview: Before I send anything with a price.

[FIRST NAME],

If you are ${n.buyer}, you have already heard the loud advice. Post more. Be consistent. Raise your rates.

The part that actually sits in the stomach is quieter: ${n.pain}.

I'm going to send a short run of notes about ${n.topics[0]} and ${n.topics[1]}. The offer, if you want it later, is ${n.offer}. Not today.

One line worth keeping: ${n.line}.

[YOUR NAME]`,
    },
    {
      title: "Email 2 — a true story, or none",
      meta: "Day 2",
      body: `Subject: What changed wasn't the talent
Preview: A specific story. Skip it if it isn't yours.

[FIRST NAME],

Here is a story I can stand behind: ${n.proof}.

If that is not your story, delete this email and put in one paragraph you personally watched. Do not borrow someone else's revenue.

The useful piece, either way: people don't buy ${n.offer} because a caption was clever. They buy because the next step is obvious and the scope is finite.

Tomorrow I'll show the shape of that step.

[YOUR NAME]`,
    },
    {
      title: "Email 3 — the mechanism",
      meta: "Day 4",
      body: `Subject: Three moves, then stop
Preview: ${n.topics[0]}, ${n.topics[1]}, ${n.topics[2]}.

[FIRST NAME],

${n.offer} is not "more content." It is a sequence:

1. Get precise about ${n.topics[0]}.
2. Put ${n.topics[1]} in writing, including a price.
3. Run ${n.topics[2]} on a calendar, not when you feel brave.

The result to aim at: ${n.result}.

If you only do one this week, write the offer in a sentence a stranger can repeat. Reply with it if you want a second set of eyes. I answer the ones that are specific.

[YOUR NAME]`,
    },
    {
      title: "Email 4 — proof without a trophy case",
      meta: "Day 6",
      body: `Subject: What I will and won't claim
Preview: No imaginary revenue.

[FIRST NAME],

I can point at this: ${n.proof}.

I will not point at a dollar figure I have not seen, and you shouldn't either when you use this email. Replace that sentence with a result you can show a skeptical friend.

What the result had in common with the method: a defined buyer (${n.audience}) and a defined next step (${n.cta}).

If you don't have proof yet, sell a small version, deliver it well, and write the story after. Empty authority is how these products get refunded.

[YOUR NAME]`,
    },
    {
      title: "Email 5 — the offer",
      meta: "Day 8",
      body: `Subject: ${n.offer}
Preview: Price, what's included, who it's not for.

[FIRST NAME],

Here it is.

${n.offer}.
For ${n.audience}.
You walk away closer to this: ${n.result}.
Price: [PRICE] (a public reference point is ${n.ticket} — use your real number).
Next step: ${n.cta}. Link: [LINK].

Not for you if you want a template to do the work while you ignore ${n.topics[0]}.

The line I hear most: "${n.objection}". A fair reply: you might be right for a cheaper path. This is for people who want it scoped and finished.

Refunds: [YOUR REFUND RULE].

[YOUR NAME]`,
    },
    {
      title: "Email 6 — last call without fake timers",
      meta: "Day 10",
      body: `Subject: I'm closing the note, not inventing a deadline
Preview: One last plain invitation.

[FIRST NAME],

This is the last email in the run. I'm not putting a countdown on it unless enrollment actually closes on [DATE].

If ${n.pain} is still the week you're having, the offer is still ${n.offer}. The step is still ${n.cta}: [LINK].

If now is the wrong time, keep the one-sentence offer you drafted. Use it the next time someone asks what you do.

Either way, I'm glad you read this far.

[YOUR NAME]`,
    },
  ];
}

function hooksFor(n: Niche): Card[] {
  const lines: { bucket: string; text: string }[] = [
    { bucket: "Point of view", text: n.line + "." },
    { bucket: "Point of view", text: `Unpopular, and I'll keep it short: ${n.pain.split(",")[0]} is not a motivation problem.` },
    { bucket: "Point of view", text: `If you sell to ${n.audience}, stop opening with your résumé.` },
    { bucket: "Specific", text: `The ${n.topics[0]} mistake I still see every week from ${n.who}.` },
    { bucket: "Specific", text: `A ${n.topics[1]} page can be 150 words. Most of them are hiding the price.` },
    { bucket: "Specific", text: `What I ask before I talk about ${n.topics[2]}.` },
    { bucket: "Story", text: `Last month: ${n.proof}. The boring part mattered more than the post.` },
    { bucket: "Story", text: `I almost didn't send the note. Then ${n.audience} replied to the second sentence, not the hook.` },
    { bucket: "Story", text: `A ${n.city} conversation that changed how I explain ${n.offer}.` },
    { bucket: "Mistake", text: `Don't copy a format from another niche until you can say ${n.offer} in one breath.` },
    { bucket: "Mistake", text: `Posting every day will not fix ${n.pain.split(" and ")[0]}.` },
    { bucket: "Mistake", text: `Your ${n.topics[3]} system fails if the next step is "just DM me" with no context.` },
    { bucket: "Proof", text: `Proof I will actually show: ${n.proof}. Proof I will not invent: your income.` },
    { bucket: "Proof", text: `Before: ${n.buyer}. After a defined offer: a next step called "${n.cta}".` },
    { bucket: "Proof", text: `The only metric I trust in the first 30 days: replies from ${n.audience}, not likes.` },
    { bucket: "Objection", text: `"${n.objection}" — sometimes true. Here's the case where it isn't.` },
    { bucket: "Objection", text: `You do not need a new brand voice to fix ${n.topics[0]}.` },
    { bucket: "Objection", text: `If ${n.ticket} makes you flinch, the work is the scope, not a louder caption.` },
    { bucket: "How-to", text: `Write ${n.topics[1]} like this: who it's for, what they get, what you refuse, the price.` },
    { bucket: "How-to", text: `A 20-minute Friday review for ${n.who}: inquiries, yeses, one post to kill.` },
    { bucket: "Invitation", text: `${n.cta}. That's the whole ending. The post should earn it first.` },
    { bucket: "Invitation", text: `I'm opening a few spots for ${n.offer}. If you are ${n.buyer}, start here — not with a vibe check.` },
    { bucket: "Invitation", text: `Comment the word PLAN and I'll assume you want the checklist for ${n.topics[0]}. Then actually send it.` },
    { bucket: "Invitation", text: `Three posts this week, one job: help ${n.audience} understand ${n.result}.` },
  ];
  return lines.map((line, i) => ({
    title: `${i + 1}. ${line.text}`,
    meta: line.bucket,
    copy: line.text,
    body: `First line, already written above. Support it with one concrete detail from your own week, then end on "${n.cta}" only if the post earned a next step. Channel fit: ${n.channel}.`,
  }));
}

function dmsFor(n: Niche): Card[] {
  return [
    {
      title: "First note — they did something specific",
      meta: "Under 400 characters",
      body: `[NAME] — your [SPECIFIC POST OR LISTING] on ${n.topics[0]} was the opposite of the generic version. I help ${n.audience} with ${n.offer}. If a second opinion on ${n.topics[1]} is useful, I can send two sentences. If not, no follow-up pile.`,
    },
    {
      title: "The bump — one time",
      meta: "Send once, 4–5 days later",
      body: `Bringing this up once more in case it got buried. The useful bit was about ${n.topics[0]}, not a pitch. I'll leave it here either way.`,
    },
    {
      title: "Voice-note script — 20 seconds",
      meta: "Say it, don't read a manifesto",
      body: `Hey [NAME], it's [YOUR NAME]. I saw [SPECIFIC THING]. I'm not selling in this message. I work with ${n.who} on ${n.line.toLowerCase()}. If you want the two-sentence version of how I'd approach ${n.topics[0]}, say yes and I'll type it. If you're set, all good.`,
    },
    {
      title: "Referral ask — after you've been useful",
      meta: "Not a cold opener",
      body: `[NAME] — glad [RESULT THEY ACTUALLY GOT] worked out. If you know one ${n.audience.replace(/^a /, "")} who is dealing with ${n.pain.split(",")[0]}, I still have room for [NUMBER] conversations this month. A name is enough. I'll take it from there, and I won't mention you unless you want.`,
    },
    {
      title: "Breakup — the last line",
      meta: "Stops the thread",
      body: `I'll close this out so I'm not another unread tab. If ${n.offer} becomes relevant later, you can reply to this same note. Otherwise, no more messages from me.`,
    },
    {
      title: "They replied — don't panic-pitch",
      meta: "When they say 'tell me more'",
      body: `Happy to. In one sentence: ${n.offer}, so you can get to ${n.result}. It is not a fit if ${n.objection.replace(/\.$/, "")} is actually your situation and a simpler fix will do. If you want to see whether it is a fit, ${n.cta.toLowerCase()} here: [LINK]. Two questions I ask first: what have you already tried, and what does done look like in 90 days?`,
    },
  ];
}

function studyFor(n: Niche): StackSection[] {
  return [
    {
      heading: "How to use this sheet",
      items: [
        {
          title: "One sitting",
          body: `This is a working sheet for ${n.cheat}, not a textbook. Read it once, then answer the drill in your own words. If you are building an exam guide instead, swap these ideas onto a syllabus you have the right to use.`,
        },
      ],
    },
    {
      heading: "The ideas that carry the work",
      items: [
        {
          title: `1. ${n.topics[0]} comes before personality`,
          body: `${n.buyer.charAt(0).toUpperCase() + n.buyer.slice(1)} does not need a new voice. They need ${n.topics[0]} written down so a stranger can tell what is included.`,
        },
        {
          title: `2. ${n.topics[1]} is a sentence`,
          body: `Who: ${n.audience}. What: ${n.offer}. Result: ${n.result}. Price: a real number near ${n.ticket}, or [PRICE] until you have one.`,
        },
        {
          title: `3. ${n.topics[2]} is a calendar`,
          body: `If it only happens when you feel ready, it is not a system. Put the next three dates in the week.`,
        },
        {
          title: `4. ${n.topics[3]} has a boundary`,
          body: `Write what you will not do. Scope creep is how ${n.pain.split(",")[0]} gets worse after the sale.`,
        },
        {
          title: "5. Proof is specific or it is absent",
          body: `Usable proof sounds like this: ${n.proof}. Unusable proof is "I help people transform." If you don't have the first kind yet, don't decorate the second.`,
        },
        {
          title: "6. The objection is sometimes correct",
          body: `"${n.objection}" is a real sentence. Your job is to say when it applies and when ${n.offer} is the better tool. Do not steamroll it.`,
        },
        {
          title: "7. The next step has a name",
          body: `${n.cta}. If the ending of your post, email, or call is "let me know," you skipped the step.`,
        },
      ],
    },
    {
      heading: "A script you can say out loud",
      items: [
        {
          title: "60-second explanation",
          body: `I work with ${n.audience}. The usual mess is ${n.pain}. What I actually do is ${n.offer}. The point is ${n.result}. If that's the problem you have, the next step is to ${n.cta.toLowerCase()}. If it isn't, I'll say so.`,
        },
      ],
    },
    {
      heading: "Drill",
      note: "Answer without looking, then check.",
      items: [
        {
          title: "Eight questions",
          body: `1. Who is ${n.offer} not for?\n2. What is included in ${n.topics[0]}?\n3. What do you refuse to do?\n4. What is the price, and what would make you change it?\n5. What proof can you show without inventing a number?\n6. What does the buyer have to do, not just you?\n7. What is the name of the next step?\n8. Which of these is still a guess: ${n.topics.join(", ")}?`,
        },
      ],
    },
  ];
}

function workbookFor(n: Niche): StackSection[] {
  const sessions = [
    {
      title: "Session 1 — name the buyer",
      body: `Teaching note: "everyone" is how ${n.pain.split(",")[0]} survives.

Write this sentence and stop: "This is for ${n.audience}, not for [A GROUP YOU WILL TURN AWAY]."

Done when a friend can point to a real person who should not buy.`,
    },
    {
      title: "Session 2 — their words",
      body: `Collect 10 phrases ${n.audience} already use for ${n.pain}. Sources: your inbox, reviews, DMs, sales calls. Not a thesaurus.

Done when at least 5 lines are things you could paste into a headline without sounding like an ad.`,
    },
    {
      title: "Session 3 — the offer sentence",
      body: `Fill in: "I help [WHO] get [RESULT] with [OFFER] for [PRICE]."

Start from: ${n.audience} / ${n.result} / ${n.offer} / [PRICE] near ${n.ticket}.

Done when you can say it once, out loud, without a second sentence to explain it.`,
    },
    {
      title: "Session 4 — the objection",
      body: `They say: "${n.objection}".

Write a 4-line reply: I hear it. Here is when you're right. Here is when ${n.offer} still makes sense. Here is the next step (${n.cta}).

Done when the reply does not insult them.`,
    },
    {
      title: "Session 5 — the next seven days",
      body: `Put dates on ${n.topics[0]}, ${n.topics[1]}, and ${n.topics[2]}. One block each. One public post on ${n.channel}. One private invitation.

Done when the week is on a calendar, not in a notes app called "ideas." The result you are protecting: ${n.result}.`,
    },
  ];
  return [
    {
      heading: "How this workbook works",
      items: [
        {
          title: "Five sittings",
          meta: "About 30 minutes each",
          body: `Built for ${n.buyer}. You write in the blanks. The examples use ${n.offer} so you are not staring at empty prompts. Cross them out if your real offer is different.`,
        },
      ],
    },
    {
      heading: "Sessions",
      items: sessions.map((session) => ({ title: session.title, body: session.body })),
    },
  ];
}

function youtubeFor(n: Niche): Card[] {
  return [
    {
      title: "Script A — the mistake",
      meta: "About 60–75 seconds",
      body: `0:00  ${n.line}.
0:05  If you are ${n.buyer}, you have probably tried posting harder. That doesn't touch ${n.pain.split(",")[0]}.
0:15  Here is the mistake: leading with your bio instead of ${n.topics[0]}.
0:28  Do this instead. Write one sentence: who (${n.audience}), what (${n.offer}), result (${n.result}).
0:45  Then put a real next step under it: ${n.cta}.
0:55  I left a one-page version in the description. Use it, and cut any line you wouldn't say to a person in ${n.city}.`,
    },
    {
      title: "Script B — the teardown",
      meta: "About 90 seconds",
      body: `0:00  I'm going to rewrite a weak ${n.topics[1]} line in front of you.
0:06  Weak version: "I help people level up their business."
0:12  Why it fails: ${n.audience} cannot tell if it is for them.
0:22  Stronger: "I help ${n.audience} get ${n.result} with ${n.offer}."
0:35  Still missing: price or scope. Add what you will not do, or the job will sprawl.
0:50  Objection you'll hear: "${n.objection}". Answer it in one clause, then stop talking.
1:05  Your turn: film the rewrite of your own line. Don't copy mine if the facts differ.`,
    },
    {
      title: "Script C — proof, carefully",
      meta: "About 70 seconds",
      body: `0:00  A result I can actually describe: ${n.proof}.
0:10  I'm not going to invent a revenue number on top of it.
0:18  What mattered was not a viral post on ${n.channel}. It was ${n.topics[0]} plus a next step with a name.
0:35  If you don't have a story this specific, don't make one. Sell something small, deliver it, then film this script.
0:52  The offer shape, when you're ready: ${n.offer}. The click, if you use one: ${n.cta}.`,
    },
    {
      title: "Script D — a calm invitation",
      meta: "About 45 seconds",
      body: `0:00  If you already know you want ${n.result}, you don't need another tip video.
0:08  ${n.offer} is the scoped version. It is wrong for you if a simpler fix handles "${n.objection}".
0:22  If it is the right problem, ${n.cta}. The link is [LINK].
0:32  If you're not sure, write the one-sentence offer and sit with it for a day. That's a fine ending too.`,
    },
  ];
}

function podcastFor(n: Niche): StackSection[] {
  return [
    {
      heading: "Show premise",
      items: [
        {
          title: `Working title: ${n.topics[0]} for ${n.label.toLowerCase()}`,
          body: `One idea per episode for ${n.audience}. Promise: leave with a decision about ${n.offer.split(" ").slice(0, 6).join(" ")}, not a pile of theory. Tone: ${n.line}. Length target: 18–25 minutes. Do not launch with a trailer that promises daily episodes.`,
        },
      ],
    },
    {
      heading: "Intro and outro",
      items: [
        {
          title: "Intro — read it the same way every time",
          body: `This is [SHOW NAME]. I'm [YOUR NAME]. I work with ${n.who}. Today: one decision about ${n.topics[0]}, and what I'd ignore until that's done. If you want the notes, they're at [LINK].`,
        },
        {
          title: "Outro",
          body: `If this saved you a messy week, send it to one person who is ${n.buyer}. The work I do off-mic is ${n.offer}. Next step, if you want it: ${n.cta}. That's [SHOW NAME].`,
        },
      ],
    },
    {
      heading: "Eight episode titles",
      items: [
        {
          title: "Season outline",
          body: [
            `Why ${n.pain.split(",")[0]} keeps happening`,
            `Say ${n.topics[1]} in one sentence`,
            `The objection: ${n.objection}`,
            `A ${n.topics[2]} calendar that fits real weeks`,
            `Proof without fake numbers`,
            `What ${n.topics[3]} looks like on a bad day`,
            `A full walk-through of ${n.offer}`,
            `What I would stop doing on ${n.channel}`,
          ].join("\n"),
        },
      ],
    },
    {
      heading: "Guest questions",
      items: [
        {
          title: "Ask these, then follow the interesting answer",
          body: `1. What do you sell, in one sentence?\n2. Who is it not for?\n3. What did ${n.topics[0]} look like before it worked?\n4. What number did you almost exaggerate?\n5. What do you refuse to include?\n6. When did "${n.objection}" turn out to be right?\n7. What is on your calendar this week that is not content?\n8. What should a listener do in the next 48 hours?`,
        },
      ],
    },
    {
      heading: "Sponsor read — 30 seconds",
      items: [
        {
          title: "Only read this for a real sponsor",
          body: `This episode is supported by [SPONSOR], who [TRUE ONE-SENTENCE DESCRIPTION]. I use them for [REAL USE]. If you want to look: [LINK]. That's the end of the read — I'm not going to pretend we didn't just do an ad.`,
        },
      ],
    },
  ];
}

function onboardFor(n: Niche): StackSection[] {
  return [
    {
      heading: "Welcome letter",
      items: [
        {
          title: "Send the day they pay",
          body: `[FIRST NAME],

You're in. Here's what happens next for ${n.offer}.

What you bought: help getting to ${n.result}.
What I need from you in 48 hours: the questionnaire, and access to [TOOLS].
What I will not do: expand the scope because a message arrived at midnight.

The line I use when things get fuzzy: ${n.line}.

Talk soon,
[YOUR NAME]`,
        },
      ],
    },
    {
      heading: "The first 14 days",
      items: [
        {
          title: "Timeline",
          body: `Day 0 — welcome note and invoice marked paid.\nDay 1 — questionnaire due.\nDay 2 — kickoff, 30 minutes, decisions only.\nDay 3–4 — you receive the first draft of ${n.topics[0]}.\nDay 7 — one round of revisions.\nDay 10 — ${n.topics[1]} locked.\nDay 14 — handoff, links in one place, and a note on what is extra from here.`,
        },
      ],
    },
    {
      heading: "Questionnaire",
      items: [
        {
          title: "They fill this in, not you",
          body: `1. What do you sell today, in one sentence?\n2. Who is it for, and who is it not for?\n3. What does ${n.result} look like in your words?\n4. What have you already tried on ${n.channel}?\n5. What must not change (brand, price floor, legal limits)?\n6. Where are the logins I actually need?\n7. What does a good week look like while we work?\n8. The objection you hear most: is it "${n.objection}" or something else?`,
        },
      ],
    },
    {
      heading: "Boundaries",
      items: [
        {
          title: "Put these in the packet, kindly",
          body: `Messages: one channel, [CHANNEL]. Response time: two business days.\nRevisions: one included round. After that, [HOURLY] or a new scope.\nMeetings: the ones on the timeline. Extra meetings are scheduled, not assumed.\nRush work: not included.\nProof and claims: you do not invent numbers for ${n.audience}. If a claim feels like a stretch, we cut it.`,
        },
      ],
    },
  ];
}

function slidesFor(n: Niche): Slide[] {
  const founder = n.id === "founders";
  return [
    {
      kicker: "01 · Title",
      title: founder ? `${n.offer}` : n.offer,
      points: [n.audience, n.city ? `Example market: ${n.city}` : "", "[YOUR NAME] · [DATE]"].filter(Boolean),
    },
    {
      kicker: "02 · The ask, early",
      title: founder ? "We are raising [AMOUNT]" : `The engagement: [PRICE]`,
      points: [
        founder ? "Round: pre-seed or seed. Don't hide this until slide 18." : `Reference point you can edit: ${n.ticket}.`,
        `Next step if they lean in: ${n.cta}.`,
        "If the number isn't real yet, leave the bracket. Do not invent it.",
      ],
    },
    {
      kicker: "03 · Problem",
      title: n.pain.charAt(0).toUpperCase() + n.pain.slice(1),
      points: [`Who feels it: ${n.buyer}.`, "One story, not a trend slide.", "No stat you cannot source."],
    },
    {
      kicker: "04 · Who",
      title: n.audience,
      points: ["Name a person, not a TAM chart.", "Say who is outside the offer.", `Channel they already use: ${n.channel}.`],
    },
    {
      kicker: "05 · What you do",
      title: n.line,
      points: [n.offer, `Result: ${n.result}.`, "Three deliverables, not a feature dump."],
    },
    {
      kicker: "06 · Why this is timely",
      title: "Why now, in one slide",
      points: [
        "A change you have personally seen, dated.",
        "If you only have a hunch, label it as a hunch.",
        "Skip the 'AI changes everything' sentence.",
      ],
    },
    {
      kicker: "07 · Proof",
      title: "What you can point at",
      points: [n.proof, "Mark anything unverified as [CHECK].", "Logos only if you have permission to use them."],
    },
    {
      kicker: "08 · How it works",
      title: n.topics.slice(0, 3).join(" → "),
      points: n.topics.slice(0, 3).map((topic, i) => `${i + 1}. ${topic}`),
    },
    {
      kicker: "09 · Alternatives",
      title: `They could also say: "${n.objection}"`,
      points: [
        "Show the do-nothing option and the cheap option.",
        "Say when those are the right call.",
        "Then say what those options don't finish.",
      ],
    },
    {
      kicker: "10 · Close",
      title: founder ? "Use of funds and the next meeting" : "What happens after yes",
      points: founder
        ? ["Three uses of funds, with percentages that add to 100.", "The meeting you want next, with a date.", "Leave a way to reach [YOUR NAME]."]
        : ["Kickoff date: [DATE].", "What you need from them in 48 hours.", `${n.cta}.`],
    },
  ];
}

function notionFor(n: Niche): { guide: string; bases: NotionBase[] } {
  const bases: NotionBase[] = [
    {
      name: "Clients",
      columns: ["Name", "Status", "Source", "Next step", "Fee"],
      rows: [
        ["[CLIENT]", "Lead", n.channel, n.cta, ""],
        ["Sample Co", "Active", "Referral", `Working on ${n.topics[0]}`, n.ticket],
        ["Past client", "Done", "Past work", "Ask for a referral in 2 weeks", "Paid"],
        ["Not a fit", "Closed", "Inbound", "Said no — kept the note", ""],
      ],
    },
    {
      name: "Projects",
      columns: ["Project", "Client", "Due", "Status"],
      rows: [
        [n.topics[0], "Sample Co", "[DATE]", "In progress"],
        [n.topics[1], "Sample Co", "[DATE]", "Not started"],
        ["Kickoff notes", "[CLIENT]", "[DATE]", "Waiting on them"],
        ["Handoff", "Sample Co", "[DATE]", "Ready to send"],
      ],
    },
    {
      name: "Money",
      columns: ["Date", "Type", "Amount", "Paid"],
      rows: [
        ["[DATE]", "Deposit", "[AMOUNT]", "Yes"],
        ["[DATE]", "Balance", "[AMOUNT]", "No"],
        ["[DATE]", "Software", "[AMOUNT]", "Yes"],
        ["[DATE]", "Contractor", "[AMOUNT]", "Yes"],
      ],
    },
    {
      name: "Content",
      columns: ["Date", "Channel", "Topic", "Status"],
      rows: [
        ["[DATE]", n.channel, n.topics[0], "Draft"],
        ["[DATE]", n.channel, n.topics[1], "Scheduled"],
        ["[DATE]", n.channel, n.line, "Posted"],
        ["[DATE]", "Email", "Offer", "Idea"],
      ],
    },
  ];
  const guide = `Import each CSV into Notion as a full-page database. Add these views:

Clients — board grouped by Status (Lead, Active, Done, Closed).
Projects — table sorted by Due.
Money — table, sum the Amount column, filter Paid is No.
Content — calendar on Date.

Sample rows use ${n.offer} so the board isn't empty. Delete them before you share the template.

Publish: Share → Publish → Allow duplicate as template. That link is what you sell. A CSV alone is a setup kit, not a one-click Notion template.`;
  return { guide, bases };
}

function landingFor(n: Niche): LandingPage {
  return {
    eyebrow: n.label,
    hero: n.line,
    sub: `${n.offer}, for ${n.audience}. The point is ${n.result}.`,
    bullets: [
      `Built around ${n.topics[0]}, not a generic content calendar.`,
      `Includes the words for ${n.topics[1]} and a way to handle "${n.objection}".`,
      `A named next step: ${n.cta}.`,
      "No invented income claims. You add your own proof.",
    ],
    steps: [
      `Get clear on ${n.topics[0]}.`,
      `Put ${n.topics[1]} in one sentence with a real price.`,
      `Run ${n.topics[2]} on dates, on ${n.channel}.`,
    ],
    faq: [
      {
        q: "Who is this not for?",
        a: `Anyone who wants ${n.offer} to remove the need to decide. If "${n.objection}" describes a better, cheaper path, take that path.`,
      },
      {
        q: "What do I have to do?",
        a: "Replace the brackets with your facts, cut any line that isn't true, and deliver what you sell.",
      },
      {
        q: "Will this make money by Friday?",
        a: "No one honest can promise that. You still need a way to take payment and a person who sees the offer.",
      },
      {
        q: "What's the price?",
        a: `[PRICE]. A reference from this niche's typical ticket is ${n.ticket}. Use yours.`,
      },
    ],
    cta: n.cta,
    price: "[PRICE]",
  };
}

function carouselFor(n: Niche): CarouselSlide[] {
  return [
    {
      index: "01",
      kicker: n.label,
      headline: n.line,
      body: `For ${n.audience}. Swipe for the version you can actually use.`,
    },
    {
      index: "02",
      kicker: "The mess",
      headline: "It is not a motivation problem.",
      body: n.pain.charAt(0).toUpperCase() + n.pain.slice(1) + ".",
    },
    {
      index: "03",
      kicker: n.topics[0],
      headline: "Write this before you post.",
      body: `Who it is for, what they get, and what you will not do. That's ${n.topics[0]}.`,
    },
    {
      index: "04",
      kicker: n.topics[1],
      headline: "One sentence.",
      body: `I help ${n.audience} get ${n.result}. Cut every adjective that doesn't change the meaning.`,
    },
    {
      index: "05",
      kicker: "Proof",
      headline: "Specific, or leave it out.",
      body: n.proof.charAt(0).toUpperCase() + n.proof.slice(1) + ". If this isn't your story, don't borrow it.",
    },
    {
      index: "06",
      kicker: "Objection",
      headline: "Sometimes they are right.",
      body: `"${n.objection}" Say when that is the smart choice. Then say when it isn't.`,
    },
    {
      index: "07",
      kicker: n.topics[2],
      headline: "Put it on a date.",
      body: `Three blocks this week: ${n.topics[0]}, ${n.topics[1]}, ${n.topics[2]}. If it isn't scheduled, it isn't real.`,
    },
    {
      index: "08",
      kicker: "Next",
      headline: n.cta,
      body: `Offer, when you are ready to name it: ${n.offer}. Link: [LINK].`,
    },
  ];
}

function courseFor(n: Niche): Lesson[] {
  return [
    {
      n: "01",
      title: "Pick one offer",
      minutes: "12 min",
      teach: `${n.buyer.charAt(0).toUpperCase() + n.buyer.slice(1)} usually has four half-offers. This lesson forces one: ${n.offer}, aimed at ${n.result}.`,
      script: `Start on a blank doc. Say: we are not building a brand empire today. We are writing one offer. Type this sentence with me. I help ${n.audience} get ${n.result} with ${n.offer}. Read it out loud. If you need a second sentence to explain it, the first sentence failed. Cross out any extra service you were about to staple on. That's the lesson.`,
      shot: "Screen record a blank doc. Type the sentence. Highlight the extra service and delete it. No intro bumper.",
      task: "Paste your final sentence under the video. One sentence only.",
    },
    {
      n: "02",
      title: "Use their words",
      minutes: "15 min",
      teach: `Headlines fail when they don't sound like ${n.audience}. Collect language around ${n.pain}.`,
      script: `Open whatever inbox you actually use. Find three notes from real people. Read one out loud, then type the phrase they used, not the phrase you wish they used. Do that three times. If your inbox is empty, use reviews or DMs. If you have none, say so on camera and go get five conversations before you write a page. Do not invent quotes.`,
      shot: "Blur private names. Show the doc where phrases land. Do not show client secrets you don't have permission to show.",
      task: "List 10 phrases. Star the 3 that could be headlines.",
    },
    {
      n: "03",
      title: "Draft the page",
      minutes: "18 min",
      teach: `A page needs a claim (${n.line}), proof you really have, the offer, the objection, and ${n.cta}.`,
      script: `We're going to fill five boxes and stop. Box one, the line: ${n.line}. Box two, proof — if you don't have ${n.proof} as your own story, type EXAMPLE and move on. Box three, the offer. Box four, write their objection: ${n.objection}. Answer it without getting cute. Box five, the button: ${n.cta}. If a sentence guarantees money, delete it while they watch.`,
      shot: "A simple doc with five labeled boxes, not a polished website. Typing in real time, including the deletes.",
      task: "Export the doc. Replace every bracket before you send it to anyone.",
    },
    {
      n: "04",
      title: "Ten honest notes",
      minutes: "14 min",
      teach: `Outreach for ${n.channel}. The rule: one specific reason you're writing, no blast.`,
      script: `Write one note in front of them. Hey [NAME], your [SPECIFIC THING] — then stop and explain that the specific thing has to be real or you don't send it. Offer two sentences on ${n.topics[0]}. Ask if they want it. Show yourself deleting a version that could be sent to 100 people unchanged. Ten notes is the assignment, not 100.`,
      shot: "A notes app or email draft. Zoom the text. Do not display someone else's contact details.",
      task: "Send 10, or write why you can't find 10 specific people yet.",
    },
    {
      n: "05",
      title: "Deliver without chaos",
      minutes: "12 min",
      teach: `Scope is how ${n.who} stop rebuilding ${n.pain} after they get the sale.`,
      script: `Open the timeline. Day 0, day 2, day 7, day 14. Read what is included. Then read what is not. Say the price out loud with a placeholder if you don't have one, near ${n.ticket}, and don't apologize. End the course by stating the next thing the student does this week, on a calendar, not in their head.`,
      shot: "The timeline doc full screen. A calendar app for the last ten seconds with one block created.",
      task: "Put three work blocks on next week's calendar and screenshot the week.",
    },
  ];
}

function resumeFor(n: Niche): ResumeSample {
  return {
    name: "[YOUR NAME]",
    title: n.role,
    contact: `[CITY, e.g. ${n.city}] · [EMAIL] · [PHONE] · [PORTFOLIO OR LINKEDIN]`,
    summary: `${n.role} helping ${n.audience}. Recent work centers on ${n.topics[0]} and ${n.topics[1]}, with a plain measure of success: ${n.result}.`,
    skills: [n.topics[0], n.topics[1], n.topics[2], n.topics[3], "Written scope and pricing", "Client communication"],
    roles: [
      {
        where: `[EMPLOYER OR STUDIO] — ${n.role}`,
        dates: "[START] – [END]",
        bullets: [
          `Led ${n.topics[0]} for ${n.audience}, from first call through handoff.`,
          `Put ${n.topics[1]} in a one-page scope so revisions had a boundary.`,
          `Replace this line with a true result. Do not paste "${n.proof}" unless it is yours.`,
        ],
      },
      {
        where: "[EARLIER EMPLOYER] — [TITLE]",
        dates: "[START] – [END]",
        bullets: [
          `Supported ${n.topics[2]} on a weekly cadence, not as a last-minute scramble.`,
          "Add one tool you actually know and one outcome you can discuss in an interview.",
        ],
      },
    ],
    education: "[DEGREE OR CERTIFICATE], [SCHOOL], [YEAR] — delete this line if it doesn't help.",
  };
}

function sheetFor(n: Niche): { rows: SheetRow[]; spend: number; revenue: number; note: string } {
  const scale = n.id === "founders" ? 4 : n.id === "realtors" ? 2 : 1;
  return {
    note: `Sample month for ${n.who}. Replace every number. ROI uses only the ad row, not your whole life. Formula: (revenue from those ads − ad spend) / ad spend. A negative number means the ads lost money. That is a useful result, not a broken sheet.`,
    rows: [
      { name: "Money in from clients or sales", planned: 4000 * scale, actual: 2800 * scale },
      { name: "Contractors", planned: 600 * scale, actual: 450 * scale },
      { name: "Software", planned: 80, actual: 95 },
      { name: "Ads", planned: 200 * scale, actual: 150 * scale },
      { name: "Platform fees", planned: 120, actual: 90 },
      { name: "Education and books", planned: 40, actual: 0 },
      { name: "Owner pay", planned: 1500 * scale, actual: 1000 * scale },
    ],
    spend: 150 * scale,
    revenue: n.id === "makers" ? 220 : 480 * scale,
  };
}

function adsCopy(n: Niche): { sub: string; points: [string, string, string] } {
  const points: Record<string, [string, string, string]> = {
    freelancers: ["Fixed scope", "Price in writing", "A start date"],
    coaches: ["A named buyer", "A 12-week plan", "A way to apply"],
    realtors: ["Past clients", "A real consult", "A follow-up date"],
    trainers: ["Three sessions", "A Sunday check-in", "A written plan"],
    makers: ["A clearer title", "Honest photos", "Fees you can see"],
    founders: ["The problem", "Proof you have", "A clear ask"],
  };
  const sub: Record<string, string> = {
    freelancers: "I can do it in Canva",
    coaches: "I need to think about it",
    realtors: "We already know an agent",
    trainers: "I travel too much",
    makers: "The market is saturated",
    founders: "We are too early",
  };
  return {
    sub: sub[n.id] ?? n.objection,
    points: points[n.id] ?? ["A clear offer", "A real price", "A next step"],
  };
}

function pack(title: string, dek: string, bullets: string[], tags: string[], view: View, fileBody: string, extra: DownloadFile[] = [], ext = "md"): Built {
  return {
    title,
    dek,
    filename: fileName(title, ext),
    mime: ext === "csv" ? "text/csv" : "text/markdown",
    fileBody,
    extraFiles: extra,
    listing: listing(title, dek, bullets, tags),
    view,
  };
}

function build(slug: string, n: Niche): Built {
  const who = n.label.toLowerCase();
  switch (slug) {
    case "prompt-packs": {
      const title = `${n.label} prompt pack`;
      const dek = `12 prompts for ${n.who}. Paste them into ChatGPT, Claude, or Gemini. They are filled in around ${n.offer}, with brackets left only where a real name or number has to be yours.`;
      const sections: StackSection[] = [{ heading: "Prompts", note: "Each one can be copied whole.", items: promptsFor(n) }];
      const bullets = ["12 full prompts with a job, rules, and an output shape", `Written for ${n.topics.join(", ")}`, "Instructions to mark missing facts instead of inventing them"];
      return pack(title, dek, bullets, ["prompts", who, "chatgpt", n.topics[0], "freelance tools"], { kind: "stack", sections }, mdStack(title, dek, sections));
    }
    case "email-sequences": {
      const title = `${n.label} launch emails`;
      const dek = `Six emails that sell ${n.offer} without a fake countdown. Written to ${n.audience}. You add your name, your link, your price, and your refund rule.`;
      const sections: StackSection[] = [{ heading: "The sequence", note: "Day 0, 2, 4, 6, 8, and 10.", items: emailsFor(n) }];
      return pack(
        title,
        dek,
        ["6 emails with subject and preview lines", "A last email that does not invent a deadline", "Brackets for price, link, proof, and refunds"],
        ["email sequence", who, "launch emails", "newsletter"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "hook-banks": {
      const title = `${n.label} hook bank`;
      const dek = `24 opening lines for ${n.channel}, sorted so you don't post the same contrarian take all week. Written for ${n.who}. This is not a padded list of 100.`;
      const sections: StackSection[] = [{ heading: "Hooks", items: hooksFor(n) }];
      return pack(
        title,
        dek,
        ["24 hooks in 7 jobs: point of view, specific, story, mistake, proof, objection, invitation", `Tuned to ${n.channel}`, "A note on when not to attach a call to action"],
        ["hooks", "social posts", who, n.channel.split(" ")[0].toLowerCase()],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "cold-dms": {
      const title = `${n.label} DM scripts`;
      const dek = `Six short scripts for ${n.who}: first note, one bump, a 20-second voice note, a referral ask, a last line, and the reply when they say tell me more. Built around ${n.offer}.`;
      const sections: StackSection[] = [
        {
          heading: "Read this before you send any",
          items: [
            {
              title: "The rule",
              body: `The first line has to mention something that person actually did. These scripts are not for blasting 100 identical messages. That gets accounts limited, and it trains ${n.audience} to ignore you. Send the bump once.`,
            },
          ],
        },
        { heading: "Scripts", items: dmsFor(n) },
      ];
      return pack(
        title,
        dek,
        ["6 scripts under a length you can send", "A one-bump rule", `Language for the objection "${n.objection}"`],
        ["dm scripts", "outreach", who, "sales"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "study-guides": {
      const title = `${n.label} cheat sheet — ${n.cheat}`;
      const dek = `A one-sitting sheet for ${n.cheat}. Made for ${n.who}, not as a fake official exam. If you sell into a real certification, swap in a syllabus you are allowed to use.`;
      const sections = studyFor(n);
      return pack(
        title,
        dek,
        ["7 ideas, a 60-second script, and an 8-question drill", `Focused on ${n.cheat}`, "A warning against copying paid textbooks or live exam items"],
        ["cheat sheet", who, "study guide", n.topics[0]],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "workbooks": {
      const title = `${n.label} workbook`;
      const dek = `Five 30-minute sessions for ${n.buyer}. Each one ends with a done-when line, not a journaling spiral. The example offer is ${n.offer}.`;
      const sections = workbookFor(n);
      return pack(
        title,
        dek,
        ["5 sessions with a teaching note and a finish line", "Buyer, language, offer, objection, and calendar", "An example you replace with your facts"],
        ["workbook", who, "action sheets", "ebook"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "youtube-scripts": {
      const title = `${n.label} YouTube scripts`;
      const dek = `Four short scripts ${n.who} can say on camera: a mistake, a live rewrite, a careful proof story, and a calm invitation. Timed so the first line fits in one breath.`;
      const sections: StackSection[] = [{ heading: "Scripts", items: youtubeFor(n) }];
      return pack(
        title,
        dek,
        ["4 timed scripts", "Openings that can be spoken", "No promise that a video will travel"],
        ["youtube scripts", who, "video hooks", "short form"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "podcast-kits": {
      const title = `${n.label} podcast kit`;
      const dek = `A paper kit for a show aimed at ${n.audience}: premise, intro, outro, 8 episodes, guest questions, and a sponsor read you only use when a sponsor is real.`;
      const sections = podcastFor(n);
      return pack(
        title,
        dek,
        ["Intro and outro you can read cold", "8 episode titles and 8 guest questions", "A 30-second sponsor read with the ads labeled as ads"],
        ["podcast", who, "show kit", "sponsor"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "onboarding": {
      const title = `${n.label} client welcome packet`;
      const dek = `What ${n.who} send after payment: a welcome letter, a 14-day timeline, a questionnaire, and boundaries. Written for ${n.offer}.`;
      const sections = onboardFor(n);
      return pack(
        title,
        dek,
        ["Welcome letter", "Day 0 to day 14 timeline", "Questionnaire and working rules"],
        ["onboarding", "client packet", who, "welcome"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "resume-kits": {
      const sample = resumeFor(n);
      const title = `${n.role} resume kit`;
      const dek = `A one-column résumé sample for a ${n.role.toLowerCase()}, plus the rules that keep it readable by applicant tracking systems. Type over the sample. Do not invent jobs.`;
      const guide = `ATS rules: one column, standard headings (Summary, Skills, Experience, Education), no text boxes, no icons, no tables. Save the PDF from this page with a boring file name: Lastname-Role.pdf. If a bullet isn't true, delete it. The sample mention of proof is a warning, not a line to keep.`;
      const body = `# ${title}\n\n${dek}\n\n${guide}\n\n## Sample\n\n**${sample.name}**\n${sample.title}\n${sample.contact}\n\n${sample.summary}\n\nSkills: ${sample.skills.join(", ")}\n\n${sample.roles
        .map((role) => `### ${role.where}\n${role.dates}\n\n${role.bullets.map((b) => `- ${b}`).join("\n")}`)
        .join("\n\n")}\n\n${sample.education}${licenseBlock()}`;
      return pack(title, dek, ["Editable one-column sample", "ATS rules in plain language", `Skills aimed at ${n.topics[0]} and ${n.topics[1]}`], ["resume", "ats", n.role.toLowerCase(), "job search"], {
        kind: "resume",
        sample,
        guide,
      }, body);
    }
    case "meal-planners": {
      const days = mealsFor(n);
      const grocery = GROCERY[n.id] ?? GROCERY.freelancers;
      const title = `${n.mealName[0].toUpperCase()}${n.mealName.slice(1)} — 7 day planner`;
      const dek = `A week of breakfasts, lunches, dinners, and a grocery list for ${n.who}. Ordinary food, written so a busy week still gets cooked. Not a medical plan.`;
      const intro = `Theme: ${n.mealName}. Repeat lunches. The point is a decision you don't remake at 7 p.m. Check allergens yourself. If you need a clinical diet, this file is the wrong product.`;
      const md = `# ${title}\n\n${dek}\n\n${intro}\n\n${days
        .map((day) => `## ${day.day}\n\n- Breakfast: ${day.breakfast}\n- Lunch: ${day.lunch}\n- Dinner: ${day.dinner}\n- Prep: ${day.prep}`)
        .join("\n\n")}\n\n## Grocery\n\n${grocery.map((group) => `### ${group.group}\n${group.items.map((item) => `- ${item}`).join("\n")}`).join("\n\n")}${licenseBlock()}`;
      return pack(
        title,
        dek,
        ["7 days of meals", "One prep note per day", "A grouped grocery list"],
        ["meal planner", "grocery list", who, "printable"],
        { kind: "meals", intro, days, grocery },
        md,
      );
    }
    case "spreadsheets": {
      const sheet = sheetFor(n);
      const title = `${n.label} budget and ROI sheet`;
      const dek = `A monthly budget sized for ${n.who}, plus an ad ROI check. Numbers in the file are samples. Replace them.`;
      const columns = ["Category", "Planned", "Actual"];
      const rows = [
        ...sheet.rows.map((row) => [row.name, String(row.planned), String(row.actual)]),
        ["Ad spend (for ROI only)", String(sheet.spend), ""],
        ["Revenue from that ad spend", String(sheet.revenue), ""],
      ];
      const file = csv(columns, rows);
      const noteMd = `# ${title}\n\n${dek}\n\n${sheet.note}\n\nOpen the CSV in Google Sheets or Excel. Sum the Actual column. ROI = (Revenue from that ad spend − Ad spend) / Ad spend.\n\nTo sell a one-click Sheets copy: import this CSV, then share the link and tell buyers to make a copy.${licenseBlock()}`;
      return {
        title,
        dek,
        filename: fileName(title, "csv"),
        mime: "text/csv",
        fileBody: file,
        extraFiles: [{ filename: fileName(`${title} readme`, "md"), mime: "text/markdown", body: noteMd }],
        listing: listing(title, dek, ["Income, costs, and owner pay", "A separate ad ROI block", "Sample numbers you are meant to replace"], ["spreadsheet", "budget", "roi", who]),
        view: { kind: "sheet", note: sheet.note, rows: sheet.rows, spend: sheet.spend, revenue: sheet.revenue },
      };
    }
    case "pitch-decks": {
      const slides = slidesFor(n);
      const title = n.id === "founders" ? "Seed pitch deck kit" : `${n.label} pitch deck kit`;
      const dek =
        n.id === "founders"
          ? "Ten slides with the ask on slide 2 and again at the end. Brackets stay empty until the number is real."
          : `Ten slides for pitching ${n.offer} to a client. The investor version lives in the Founders niche. Do not invent traction.`;
      const md = `# ${title}\n\n${dek}\n\n${slides
        .map((slide) => `## ${slide.kicker} — ${slide.title}\n\n${slide.points.map((p) => `- ${p}`).join("\n")}`)
        .join("\n\n")}${licenseBlock()}`;
      return pack(
        title,
        dek,
        ["10 slides", "The ask is not hidden at the end", "Places to mark unchecked facts"],
        ["pitch deck", who, n.id === "founders" ? "investors" : "proposal", "slides"],
        { kind: "deck", slides },
        md,
      );
    }
    case "notion-templates": {
      const built = notionFor(n);
      const title = `${n.label} Notion dashboard`;
      const dek = `Four databases — clients, projects, money, and content — with sample rows for ${n.who}. Import the CSVs, then publish a duplicate link from your own free Notion account.`;
      const extra = built.bases.map((base) => ({
        filename: `${base.name.toLowerCase()}.csv`,
        mime: "text/csv",
        body: csv(base.columns, base.rows),
      }));
      const md = `# ${title}\n\n${dek}\n\n${built.guide}${licenseBlock()}`;
      return {
        title,
        dek,
        filename: fileName(`${title} setup`, "md"),
        mime: "text/markdown",
        fileBody: md,
        extraFiles: extra,
        listing: listing(title, dek, ["Clients, projects, money, content", "Sample rows you can delete", "Publish steps for a Notion duplicate link"], ["notion", "dashboard", who, "template"]),
        view: { kind: "notion", guide: built.guide, bases: built.bases },
      };
    }
    case "landing-copy": {
      const page = landingFor(n);
      const title = `${n.label} landing page copy`;
      const dek = `The words for a page that sells ${n.offer}: headline, subhead, bullets, steps, FAQ, and a button. Shown as a page, delivered as copy you can paste into any builder.`;
      const md = `# ${title}\n\n${dek}\n\n## Headline\n${page.hero}\n\n${page.sub}\n\n## Bullets\n${page.bullets.map((b) => `- ${b}`).join("\n")}\n\n## Steps\n${page.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n## FAQ\n${page.faq.map((item) => `### ${item.q}\n${item.a}`).join("\n\n")}\n\nButton: ${page.cta}\nPrice line: ${page.price}${licenseBlock()}`;
      return pack(
        title,
        dek,
        ["Headline through FAQ", "A button with a name", "An FAQ that refuses an income promise"],
        ["landing page", "sales copy", who, "offer"],
        { kind: "landing", page },
        md,
      );
    }
    case "carousels": {
      const slides = carouselFor(n);
      const title = `${n.label} carousel — 8 frames`;
      const dek = `Eight swipe frames on ${n.topics[0]} for ${n.who}. Print them to PDF and sell that today, or rebuild them in a free Canva account if you want an editable template link.`;
      const md = `# ${title}\n\n${dek}\n\nFrame size to rebuild: 1080×1350.\n\n${slides
        .map((slide) => `## ${slide.index} · ${slide.kicker}\n\n**${slide.headline}**\n\n${slide.body}`)
        .join("\n\n")}${licenseBlock()}`;
      return pack(title, dek, ["8 frames with a job each", "On-screen layout you can print", "Canva rebuild notes, 1080×1350"], ["carousel", "instagram", who, "canva"], { kind: "carousel", slides }, md);
    }
    case "coloring-books": {
      const files = coloringPages();
      const title = "Printable coloring pack — 6 pages";
      const dek = "Six original pages: a house, a rocket, a fish, a butterfly, a mandala, and a quilt. Black line on white, for US Letter. This is a small pack, not a 40-page character book.";
      const intro =
        "Print at 100% on letter paper, or open the SVG in Figma and export a PDF. Color the white shapes. These drawings are original geometry, not characters from a film or a show. A full kids book still needs 24–40 pages you have the right to sell, plus a photo of a printed page if you list it on Etsy.";
      const md = `# ${title}\n\n${dek}\n\n${intro}\n\nPages:\n${files.map((file) => `- ${file.label} (${file.filename})`).join("\n")}${licenseBlock()}`;
      return {
        title,
        dek,
        filename: fileName(`${title} readme`, "md"),
        mime: "text/markdown",
        fileBody: md,
        extraFiles: files.map((file) => ({ filename: file.filename, mime: "image/svg+xml", body: file.svg })),
        listing: listing(title, dek, ["6 original SVG pages", "Kids scenes and two patterns", "Print notes for letter paper"], ["coloring pages", "printable", "kids activity", "svg"]),
        view: { kind: "svgpack", intro, files },
      };
    }
    case "ad-creatives": {
      const copy = adsCopy(n);
      const files = adFiles({
        kicker: n.label,
        line: n.line,
        sub: copy.sub,
        cta: n.cta,
        points: copy.points,
      });
      const title = `${n.label} ad templates`;
      const dek = `Four square SVG ads for ${n.offer}. The words are set. Open them in a browser or Figma and export PNG at 1080×1080 if a shop wants images.`;
      const intro = `Layouts: poster, split list, big number, objection. The objection on the last frame is “${copy.sub}”. Swap in a photo you own if you want a lifestyle version. These files are templates for selling the offer, not a media-buying service.`;
      const md = `# ${title}\n\n${dek}\n\n${intro}\n\n${files.map((file) => `- ${file.label}: ${file.filename}`).join("\n")}${licenseBlock()}`;
      return {
        title,
        dek,
        filename: fileName(`${title} readme`, "md"),
        mime: "text/markdown",
        fileBody: md,
        extraFiles: files.map((file) => ({ filename: file.filename, mime: "image/svg+xml", body: file.svg })),
        listing: listing(title, dek, ["4 layouts at 1080×1080", `Copy aimed at ${n.audience}`, "SVG you can export to PNG"], ["ad templates", "social ads", who, "svg"]),
        view: { kind: "svgpack", intro, files },
      };
    }
    case "etsy-bundles": {
      const title = "Weekly desk planner + Etsy listing";
      const dek = `A one-week planner page (focus, orders or clients, money, and a shutdown note) plus an Etsy title, 13 tags, and a description. The example voice is for ${n.who}, and the planner still works if you sell it to anyone who sits at a desk.`;
      const sections: StackSection[] = [
        {
          heading: "Planner page",
          note: "Print this. It is the product, not the shop advice under it.",
          items: [
            {
              title: "This week",
              body: `Week of [DATE]\n\nThe one outcome that counts: ____________________\n\nMon  [ ]\nTue  [ ]\nWed  [ ]\nThu  [ ]\nFri  [ ]\nSat  [ ]\nSun  [ ]\n\nOrders, clients, or pitches in motion:\n1.\n2.\n3.\n\nMoney in / money out (rough):\n\nShutdown: what is unfinished on purpose?`,
            },
          ],
        },
        {
          heading: "Etsy listing you can paste",
          items: [
            {
              title: "Title",
              body: "Weekly Desk Planner Printable, Undated Productivity PDF, Small Business Planning Sheet, Letter Size Instant Download",
            },
            {
              title: "13 tags",
              body: "weekly planner, desk planner, printable pdf, undated planner, small business, instant download, letter size, productivity, order tracker, solopreneur, planning sheet, digital download, work planner",
            },
            {
              title: "Description",
              body: `One undated week. A single outcome, seven days, three things in motion, a rough money line, and a shutdown note.\n\nYou print it yourself. US Letter. Instant download, nothing is shipped.\n\nThis is a planning sheet, not business or financial advice. Personal use. Shops that need a commercial license should ask before buying.\n\nFiles: PDF after you print-save this page.`,
            },
          ],
        },
      ];
      return pack(
        title,
        dek,
        ["Undated weekly planner page", "Etsy title, 13 tags, and description", "A note that wall art is a separate product"],
        ["etsy", "printable planner", "desk planner", "instant download"],
        { kind: "stack", sections },
        mdStack(title, dek, sections),
      );
    }
    case "mini-courses": {
      const lessons = courseFor(n);
      const title = `${n.label} mini course — five lessons`;
      const dek = `A written mini course for ${n.who}: five lessons, the words to say if you record them, a shot list, and a task. Sell the text today. Add screen recordings with Loom if you want the video version from the poster.`;
      const md = `# ${title}\n\n${dek}\n\n${lessons
        .map(
          (lesson) =>
            `## Lesson ${lesson.n} — ${lesson.title} (${lesson.minutes})\n\n${lesson.teach}\n\n### Script\n${lesson.script}\n\n### Shot list\n${lesson.shot}\n\n### Student task\n${lesson.task}`,
        )
        .join("\n\n")}${licenseBlock()}`;
      return pack(
        title,
        dek,
        ["5 lessons with scripts and tasks", "Shot lists for a later screen recording", `Path from offer to delivery for ${n.offer}`],
        ["mini course", who, "screen recording scripts", "ai workflow"],
        { kind: "course", lessons },
        md,
      );
    }
    default:
      return pack("Missing product", "This item is not on the list.", [], [], { kind: "stack", sections: [] }, "");
  }
}

export function buildProduct(slug: string, nicheId: string): Built | null {
  if (!productBySlug(slug)) return null;
  const built = build(slug, nicheFromId(nicheId));
  if (!built.fileBody && built.view.kind === "stack" && built.view.sections.length === 0) return null;
  return built;
}
