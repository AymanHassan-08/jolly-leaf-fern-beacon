import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { NicheSwitch, StatusPill, Wordmark } from "@/components/chrome";
import { accountCount, products, todayCount, type Readiness } from "@/data/catalog";
import { nicheFromId, parseNicheSearch } from "@/data/niches";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({
  validateSearch: parseNicheSearch,
  head: () => ({
    meta: [{ title: "Ready Desk — digital products you can sell" }],
  }),
  component: Home,
});

function Home() {
  const { niche: nicheId } = Route.useSearch();
  const niche = nicheFromId(nicheId);
  const navigate = useNavigate();
  const progress = useProgress();
  const [filter, setFilter] = useState<"all" | Readiness>("all");
  const shown = useMemo(
    () => products.filter((product) => filter === "all" || product.readiness === filter),
    [filter],
  );
  const held = products.filter((product) => product.missing);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-6 sm:px-6 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <Wordmark niche={nicheId} />
        <p className="text-sm text-muted tabular-nums">
          {todayCount} files ready · {accountCount} need an account
        </p>
      </header>

      <section className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">From the 20-product list</p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-6xl">
          Sixteen files you can sell. Four that still need a free account.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Pick the people you already talk to. Open a product, download the file, and put it where a stranger can pay.
          This studio writes the product. It does not run checkout. Income starts after a shop can pay you out.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Written for</h2>
        <NicheSwitch value={nicheId} onChange={(id) => navigate({ to: "/", search: { niche: id } })} />
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="rounded-lg border border-line bg-sheet p-5">
          <p className="text-xs font-semibold tracking-widest text-forest uppercase">Fastest listing for {niche.label}</p>
          <h2 className="mt-2 font-serif text-3xl">Start with the hook bank, then the prompt pack.</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Hooks give you something to post today. The prompt pack is the easiest file to put in a shop at {niche.ticket}{" "}
            language without designing anything. List at the low price. Do not buy ads until someone has paid.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/products/$slug"
              params={{ slug: "hook-banks" }}
              search={{ niche: nicheId }}
              className="inline-flex min-h-11 items-center rounded-md bg-forest px-4 text-sm font-semibold text-paper hover:bg-ink"
            >
              Open the hook bank
            </Link>
            <Link
              to="/products/$slug"
              params={{ slug: "prompt-packs" }}
              search={{ niche: nicheId }}
              className="inline-flex min-h-11 items-center rounded-md border border-line bg-paper px-4 text-sm font-semibold hover:border-ink"
            >
              Open the prompt pack
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-paper p-5">
          <h2 className="font-serif text-2xl">To collect money</h2>
          <ol className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            <li>1. Free shop on Gumroad, Payhip, Lemon Squeezy, Whop, or Shopify.</li>
            <li>2. A bank account or PayPal so that shop can pay you.</li>
            <li>3. Upload the file, paste the listing, set the low price.</li>
            <li>4. One post the same day, using a hook you didn’t have to invent.</li>
          </ol>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products">
          {(
            [
              ["all", `All 20`],
              ["today", `Sell today (${todayCount})`],
              ["account", `Needs an account (${accountCount})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={
                filter === id
                  ? "min-h-11 rounded-md bg-ink px-3 text-sm font-semibold text-paper"
                  : "min-h-11 rounded-md border border-line bg-sheet px-3 text-sm font-medium hover:border-ink"
              }
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {shown.map((product) => {
            const saved = progress.ready && progress.downloaded.includes(product.slug);
            return (
              <li key={product.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  search={{ niche: nicheId }}
                  className="flex h-full flex-col gap-3 rounded-lg border border-line bg-sheet p-4 hover:border-ink"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-serif text-3xl tabular-nums">{String(product.n).padStart(2, "0")}</span>
                    <StatusPill readiness={product.readiness} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">{product.name}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{product.blurb(niche)}</p>
                  </div>
                  <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold tabular-nums">{product.price}</span>
                    <span className="text-muted">First price {product.firstPrice}</span>
                    {saved ? <span className="text-forest">File saved</span> : null}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-lg border border-line bg-sheet p-5">
        <h2 className="font-serif text-3xl">What is still in the way</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          These four are written. The poster’s exact format needs one free account, or a photo, or a recording. Everything
          else on the list downloads as the product.
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {held.map((product) => (
            <li key={product.slug} className="border-t border-line pt-3">
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                search={{ niche: nicheId }}
                className="font-semibold hover:text-forest"
              >
                {product.n}. {product.name}
              </Link>
              <p className="mt-1 text-sm leading-relaxed text-muted">{product.missing}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
