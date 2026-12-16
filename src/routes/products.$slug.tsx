import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { btnGhost, btnPrimary, CopyButton, NicheSwitch, StatusPill, Wordmark } from "@/components/chrome";
import { listingText, ProductBody } from "@/components/views";
import { productBySlug, type Product } from "@/data/catalog";
import { buildProduct } from "@/data/compose";
import { nicheFromId, parseNicheSearch } from "@/data/niches";
import { downloadAll, downloadFile } from "@/lib/files";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/products/$slug")({
  validateSearch: parseNicheSearch,
  head: ({ params }) => ({
    meta: [{ title: `${productBySlug(params.slug)?.name ?? "Product"} — Ready Desk` }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { niche: nicheId } = Route.useSearch();
  const niche = nicheFromId(nicheId);
  const navigate = useNavigate();
  const progress = useProgress();
  const product = productBySlug(slug);
  const built = useMemo(() => (product ? buildProduct(slug, nicheId) : null), [product, slug, nicheId]);
  const [tab, setTab] = useState<"file" | "listing" | "steps">("file");

  if (!product || !built) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-4xl">That product isn’t on the list.</h1>
        <Link to="/" search={{ niche: nicheId }} className="mt-6 inline-flex min-h-11 items-center font-semibold text-forest">
          Back to the desk
        </Link>
      </main>
    );
  }

  const files = [
    { filename: built.filename, mime: built.mime, body: built.fileBody },
    ...built.extraFiles,
  ];

  function saveFiles() {
    progress.markDownloaded(product!.slug);
    if (files.length === 1) downloadFile(files[0]);
    else void downloadAll(files);
  }

  function printFile() {
    progress.markDownloaded(product!.slug);
    window.print();
  }

  const printFirst = product.delivery === "pdf";

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 pb-28 sm:px-6 sm:py-10 sm:pb-10">
      <header className="no-print flex flex-wrap items-center justify-between gap-4">
        <Wordmark niche={nicheId} />
        <Link to="/" search={{ niche: nicheId }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All 20
        </Link>
      </header>

      <section className="no-print flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-3xl tabular-nums">{String(product.n).padStart(2, "0")}</span>
          <StatusPill readiness={product.readiness} />
          <span className="text-sm text-muted">{product.minutes}</span>
        </div>
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{built.title}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">{built.dek}</p>
        </div>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <span className="font-semibold tabular-nums">
            {product.price} · start at {product.firstPrice}
          </span>
          <span className="text-muted">Sell on {product.sellOn.join(", ")}</span>
        </p>
        <NicheSwitch
          value={nicheId}
          onChange={(id) => navigate({ to: "/products/$slug", params: { slug }, search: { niche: id } })}
        />
      </section>

      {product.blocker ? (
        <aside className="no-print rounded-lg border border-brick bg-brick-soft p-4 text-sm leading-relaxed text-ink">
          <p className="font-semibold text-brick">Before this matches the poster</p>
          <p className="mt-1">{product.blocker}</p>
        </aside>
      ) : null}

      <div className="no-print flex flex-wrap gap-2">
        {printFirst ? (
          <button type="button" className={btnPrimary} onClick={printFile}>
            <Printer className="size-4" aria-hidden="true" />
            Print / Save as PDF
          </button>
        ) : (
          <button type="button" className={btnPrimary} onClick={saveFiles}>
            <Download className="size-4" aria-hidden="true" />
            {files.length > 1 ? "Download the files" : "Download the file"}
          </button>
        )}
        {printFirst ? (
          <button type="button" className={btnGhost} onClick={saveFiles}>
            <Download className="size-4" aria-hidden="true" />
            Download source
          </button>
        ) : (
          <button type="button" className={btnGhost} onClick={printFile}>
            <Printer className="size-4" aria-hidden="true" />
            Print / Save as PDF
          </button>
        )}
      </div>

      <div className="no-print flex gap-2 border-b border-line" role="tablist">
        {(
          [
            ["file", "The product"],
            ["listing", "Listing copy"],
            ["steps", "Launch steps"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={
              tab === id
                ? "min-h-11 border-b-2 border-ink px-3 text-sm font-semibold"
                : "min-h-11 border-b-2 border-transparent px-3 text-sm font-medium text-muted"
            }
          >
            {label}
          </button>
        ))}
      </div>

      <div className="print-root rounded-lg border border-line bg-sheet p-4 shadow-sheet sm:p-6">
        <div className={tab === "file" ? "block" : "hidden print:block"}>
          <ProductBody key={`${slug}-${nicheId}`} view={built.view} />
        </div>
        {tab === "listing" ? (
          <div className="no-print">
            <ListingPanel product={product} text={listingText(built)} listing={built.listing} />
          </div>
        ) : null}
        {tab === "steps" ? (
          <div className="no-print">
            <Steps
              product={product}
              checked={progress.ready ? (progress.checks[product.slug] ?? []) : []}
              onToggle={(id) => progress.toggleCheck(product.slug, id)}
            />
          </div>
        ) : null}
      </div>

      {product.upgrade ? (
        <aside className="no-print rounded-lg border border-line bg-paper p-4 text-sm leading-relaxed">
          <p className="font-semibold">{product.upgrade.title}</p>
          <p className="mt-1 text-muted">{product.upgrade.body}</p>
        </aside>
      ) : null}

      <div className="no-print fixed inset-x-0 bottom-0 z-20 flex gap-2 border-t border-line bg-paper p-3 sm:hidden">
        <button type="button" className={`${btnPrimary} flex-1`} onClick={printFirst ? printFile : saveFiles}>
          {printFirst ? "Save as PDF" : "Download"}
        </button>
        <button type="button" className={`${btnGhost} flex-1`} onClick={() => setTab("listing")}>
          Listing
        </button>
      </div>
    </main>
  );
}

function ListingPanel({
  product,
  text,
  listing,
}: {
  product: Product;
  text: string;
  listing: { title: string; description: string; bullets: string[]; tags: string[] };
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-3xl">Paste this into the shop</h2>
        <CopyButton text={text} label="Copy listing" />
      </div>
      <p className="text-sm text-muted">
        Suggested first price {product.firstPrice}. Range on the original list: {product.price}. Platforms:{" "}
        {product.sellOn.join(", ")}.
      </p>
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase">Title</h3>
        <p className="mt-2 text-lg font-semibold">{listing.title}</p>
      </div>
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase">Description</h3>
        <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">{listing.description}</p>
      </div>
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase">Tags</h3>
        <p className="mt-2 text-sm">{listing.tags.join(", ")}</p>
      </div>
    </div>
  );
}

function Steps({
  product,
  checked,
  onToggle,
}: {
  product: Product;
  checked: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="font-serif text-3xl">Launch steps</h2>
      <p className="mt-2 text-sm text-muted">Checked steps stay on this browser.</p>
      <ul className="mt-4 flex flex-col gap-3">
        {product.steps.map((step, index) => {
          const on = checked.includes(step.id);
          return (
            <li key={step.id}>
              <label className="flex min-h-11 cursor-pointer gap-3 rounded-md border border-line bg-paper p-3">
                <input
                  type="checkbox"
                  className="mt-1 size-5 accent-forest"
                  checked={on}
                  onChange={() => onToggle(step.id)}
                />
                <span>
                  <span className="font-semibold">
                    {index + 1}. {step.label}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{step.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
