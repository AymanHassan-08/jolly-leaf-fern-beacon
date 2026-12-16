export type Niche = {
  id: string;
  label: string;
  who: string;
  buyer: string;
  pain: string;
  offer: string;
  result: string;
  channel: string;
  proof: string;
  ticket: string;
  objection: string;
  cta: string;
  audience: string;
  city: string;
  role: string;
  cheat: string;
  mealName: string;
  line: string;
  topics: [string, string, string, string];
};

export const niches: Niche[] = [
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
    topics: ["proposals", "pricing", "referrals", "retainers"],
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
    topics: ["discovery calls", "offers", "content", "onboarding"],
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
    topics: ["listing appointments", "past clients", "open houses", "follow-up"],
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
    topics: ["assessments", "programming", "check-ins", "retention"],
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
    topics: ["SEO titles", "photos", "fees", "repeat buyers"],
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
    topics: ["the problem", "traction", "the ask", "use of funds"],
  },
];

const nicheIds = new Set(niches.map((n) => n.id));

export function isNicheId(value: string): boolean {
  return nicheIds.has(value);
}

export function nicheFromId(id: string): Niche {
  return niches.find((n) => n.id === id) ?? niches[1];
}

export function parseNicheSearch(search: Record<string, unknown>): { niche: string } {
  const raw = typeof search.niche === "string" ? search.niche : "";
  return { niche: isNicheId(raw) ? raw : "coaches" };
}
