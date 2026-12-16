import { useMemo, useState } from "react";
import type {
  Built,
  CarouselSlide,
  LandingPage,
  MealDay,
  ResumeSample,
  SheetRow,
  Slide,
  StackSection,
  View,
} from "@/data/compose";
import { CopyButton } from "@/components/chrome";
import { downloadFile } from "@/lib/files";

function StackView({ sections }: { sections: StackSection[] }) {
  return (
    <div className="flex flex-col gap-8">
      {sections.map((section) => (
        <section key={section.heading} className="flex flex-col gap-3">
          <h3 className="font-serif text-2xl">{section.heading}</h3>
          {section.note ? <p className="text-sm text-muted">{section.note}</p> : null}
          {section.items.map((item) => (
            <article key={item.title} className="rounded-md border border-line bg-paper p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  {item.meta ? (
                    <p className="text-xs font-semibold tracking-wide text-forest uppercase">{item.meta}</p>
                  ) : null}
                  <h4 className="mt-1 max-w-2xl font-semibold text-pretty">{item.title}</h4>
                </div>
                <CopyButton text={item.copy ?? item.body} />
              </div>
              <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap text-ink">{item.body}</p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}

function ResumeView({ sample, guide }: { sample: ResumeSample; guide: string }) {
  const [draft, setDraft] = useState(sample);
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{guide}</p>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
        <div className="no-print flex flex-col gap-3">
          <Field label="Name" value={draft.name} onChange={(name) => setDraft({ ...draft, name })} />
          <Field label="Title" value={draft.title} onChange={(title) => setDraft({ ...draft, title })} />
          <Field label="Contact" value={draft.contact} onChange={(contact) => setDraft({ ...draft, contact })} />
          <label className="flex flex-col gap-1 text-sm font-medium">
            Summary
            <textarea
              value={draft.summary}
              onChange={(event) => setDraft({ ...draft, summary: event.target.value })}
              rows={5}
              className="rounded-md border border-line bg-sheet p-3 text-sm font-normal text-ink"
            />
          </label>
        </div>
        <article className="rounded-md border border-ink bg-sheet p-6">
          <h3 className="font-serif text-3xl">{draft.name}</h3>
          <p className="mt-1 font-semibold">{draft.title}</p>
          <p className="mt-1 text-sm text-muted">{draft.contact}</p>
          <h4 className="mt-6 text-xs font-semibold tracking-widest uppercase">Summary</h4>
          <p className="mt-2 text-sm leading-relaxed">{draft.summary}</p>
          <h4 className="mt-6 text-xs font-semibold tracking-widest uppercase">Skills</h4>
          <p className="mt-2 text-sm">{draft.skills.join(" · ")}</p>
          <h4 className="mt-6 text-xs font-semibold tracking-widest uppercase">Experience</h4>
          {draft.roles.map((role) => (
            <div key={role.where} className="mt-3">
              <p className="font-semibold">{role.where}</p>
              <p className="text-sm text-muted">{role.dates}</p>
              <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
          <h4 className="mt-6 text-xs font-semibold tracking-widest uppercase">Education</h4>
          <p className="mt-2 text-sm">{draft.education}</p>
        </article>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 rounded-md border border-line bg-sheet px-3 text-sm font-normal text-ink"
      />
    </label>
  );
}

function MealsView({
  intro,
  days,
  grocery,
}: {
  intro: string;
  days: MealDay[];
  grocery: { group: string; items: string[] }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{intro}</p>
      <div className="grid gap-3">
        {days.map((day) => (
          <article key={day.day} className="print-break rounded-md border border-line bg-paper p-4">
            <h3 className="font-serif text-2xl">{day.day}</h3>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Breakfast</dt>
                <dd className="mt-1">{day.breakfast}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Lunch</dt>
                <dd className="mt-1">{day.lunch}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Dinner</dt>
                <dd className="mt-1">{day.dinner}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold tracking-wide text-forest uppercase">Prep</dt>
                <dd className="mt-1">{day.prep}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <section>
        <h3 className="font-serif text-2xl">Grocery</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {grocery.map((group) => (
            <div key={group.group} className="rounded-md border border-line bg-paper p-4">
              <h4 className="font-semibold">{group.group}</h4>
              <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function money(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function SheetView({
  note,
  rows,
  spend,
  revenue,
}: {
  note: string;
  rows: SheetRow[];
  spend: number;
  revenue: number;
}) {
  const [items, setItems] = useState(rows);
  const [adSpend, setAdSpend] = useState(spend);
  const [adRevenue, setAdRevenue] = useState(revenue);
  const income = items[0];
  const costActual = items.slice(1).reduce((sum, row) => sum + row.actual, 0);
  const left = (income?.actual ?? 0) - costActual;
  const roi = adSpend === 0 ? 0 : (adRevenue - adSpend) / adSpend;

  function exportCsv() {
    const lines = [
      "Category,Planned,Actual",
      ...items.map((row) => `"${row.name.replaceAll('"', '""')}",${row.planned},${row.actual}`),
      `"Ad spend (for ROI only)",${adSpend},`,
      `"Revenue from that ad spend",${adRevenue},`,
    ];
    downloadFile({ filename: "budget-and-roi.csv", mime: "text/csv", body: lines.join("\n") });
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{note}</p>
      <div className="overflow-x-auto rounded-md border border-line">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-chip text-xs tracking-wide uppercase">
            <tr>
              <th className="px-3 py-3 font-semibold">Category</th>
              <th className="px-3 py-3 font-semibold">Planned</th>
              <th className="px-3 py-3 font-semibold">Actual</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row, index) => (
              <tr key={row.name} className="border-t border-line">
                <td className="px-3 py-3">{row.name}</td>
                <td className="px-3 py-2">
                  <NumberCell
                    value={row.planned}
                    onChange={(plannedValue) =>
                      setItems(items.map((item, i) => (i === index ? { ...item, planned: plannedValue } : item)))
                    }
                  />
                </td>
                <td className="px-3 py-2">
                  <NumberCell
                    value={row.actual}
                    onChange={(actualValue) =>
                      setItems(items.map((item, i) => (i === index ? { ...item, actual: actualValue } : item)))
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="grid gap-3 sm:grid-cols-3">
        <Stat label="Money in, actual" value={money(income?.actual ?? 0)} />
        <Stat label="Costs, actual" value={money(costActual)} />
        <Stat label="Left after costs" value={money(left)} />
      </dl>
      <section className="rounded-md border border-line bg-paper p-4">
        <h3 className="font-serif text-2xl">Ad ROI</h3>
        <p className="mt-1 text-sm text-muted">(Revenue − spend) / spend. Only the ads, not the whole month.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Ad spend
            <NumberCell value={adSpend} onChange={setAdSpend} />
          </label>
          <label className="text-sm font-medium">
            Revenue from that spend
            <NumberCell value={adRevenue} onChange={setAdRevenue} />
          </label>
        </div>
        <p className={`mt-4 font-serif text-4xl tabular-nums ${roi < 0 ? "text-brick" : "text-forest"}`}>
          {(roi * 100).toFixed(0)}%
        </p>
      </section>
      <button
        type="button"
        onClick={exportCsv}
        className="no-print inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-sheet px-4 text-sm font-semibold"
      >
        Download this version as CSV
      </button>
    </div>
  );
}

function NumberCell({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <input
      inputMode="decimal"
      value={String(value)}
      onChange={(event) => {
        const next = Number(event.target.value);
        onChange(Number.isFinite(next) ? next : 0);
      }}
      className="mt-1 min-h-11 w-full rounded-md border border-line bg-sheet px-3 tabular-nums"
    />
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-chip px-4 py-3">
      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="mt-1 font-serif text-2xl tabular-nums">{value}</dd>
    </div>
  );
}

function DeckView({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  if (!slide) return null;
  return (
    <div className="flex flex-col gap-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm tabular-nums text-muted">
          Slide {index + 1} of {slides.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="min-h-11 rounded-md border border-line bg-sheet px-4 text-sm font-semibold disabled:opacity-40"
            onClick={() => setIndex((value) => Math.max(0, value - 1))}
            disabled={index === 0}
          >
            Previous
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-line bg-sheet px-4 text-sm font-semibold disabled:opacity-40"
            onClick={() => setIndex((value) => Math.min(slides.length - 1, value + 1))}
            disabled={index === slides.length - 1}
          >
            Next
          </button>
        </div>
      </div>
      <SlideCard slide={slide} className="print:hidden" />
      <div className="hidden print:block">
        {slides.map((item) => (
          <SlideCard key={item.kicker} slide={item} className="print-break mb-6" />
        ))}
      </div>
    </div>
  );
}

function SlideCard({ slide, className }: { slide: Slide; className?: string }) {
  return (
    <article className={`flex min-h-80 flex-col justify-between rounded-md border border-ink bg-sheet p-6 sm:p-10 ${className ?? ""}`}>
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">{slide.kicker}</p>
      <h3 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{slide.title}</h3>
      <ul className="mt-8 flex max-w-2xl flex-col gap-2 text-sm leading-relaxed sm:text-base">
        {slide.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

function LandingView({ page }: { page: LandingPage }) {
  return (
    <article className="overflow-hidden rounded-md border border-ink bg-sheet">
      <div className="border-b border-line px-6 py-10 sm:px-10">
        <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">{page.eyebrow}</p>
        <h3 className="mt-4 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">{page.hero}</h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{page.sub}</p>
        <p className="mt-6 inline-flex min-h-11 items-center rounded-md bg-forest px-4 text-sm font-semibold text-paper">
          {page.cta}
        </p>
        <p className="mt-3 text-sm text-muted">Price line on the page: {page.price}</p>
      </div>
      <div className="grid gap-8 px-6 py-8 sm:px-10 lg:grid-cols-2">
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase">Included</h4>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {page.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase">How it goes</h4>
          <ol className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {page.steps.map((step, index) => (
              <li key={step}>
                <span className="tabular-nums text-muted">{index + 1}. </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="border-t border-line px-6 py-8 sm:px-10">
        <h4 className="font-serif text-2xl">Questions</h4>
        <div className="mt-4 flex flex-col gap-4">
          {page.faq.map((item) => (
            <div key={item.q}>
              <p className="font-semibold">{item.q}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function CarouselView({ slides }: { slides: CarouselSlide[] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  if (!slide) return null;
  return (
    <div className="flex flex-col gap-4">
      <div className="no-print flex gap-2 overflow-x-auto">
        {slides.map((item, itemIndex) => (
          <button
            key={item.index}
            type="button"
            aria-pressed={itemIndex === index}
            onClick={() => setIndex(itemIndex)}
            className={
              itemIndex === index
                ? "min-h-11 shrink-0 rounded-md bg-ink px-3 text-sm font-semibold text-paper"
                : "min-h-11 shrink-0 rounded-md border border-line bg-sheet px-3 text-sm font-semibold"
            }
          >
            {item.index}
          </button>
        ))}
      </div>
      <Frame slide={slide} className="print:hidden" />
      <div className="hidden print:block">
        {slides.map((item) => (
          <Frame key={item.index} slide={item} className="print-break mb-4" />
        ))}
      </div>
    </div>
  );
}

function Frame({ slide, className }: { slide: CarouselSlide; className?: string }) {
  return (
    <article
      className={`mx-auto flex min-h-[32rem] w-full max-w-sm flex-col justify-between rounded-md border border-ink bg-sheet p-6 ${className ?? ""}`}
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">{slide.kicker}</p>
      <div>
        <h3 className="font-serif text-4xl leading-tight">{slide.headline}</h3>
        <p className="mt-4 text-sm leading-relaxed">{slide.body}</p>
      </div>
      <p className="text-sm tabular-nums text-muted">{slide.index} / 08</p>
    </article>
  );
}

function SvgPack({ intro, files }: { intro: string; files: { filename: string; label: string; svg: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{intro}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {files.map((file) => (
          <figure key={file.filename} className="print-break overflow-hidden rounded-md border border-line bg-sheet">
            <SvgPreview svg={file.svg} label={file.label} />
            <figcaption className="flex items-center justify-between gap-3 border-t border-line px-3 py-3 text-sm">
              <span className="font-semibold">{file.label}</span>
              <span className="no-print">
                <button
                  type="button"
                  className="min-h-11 font-semibold text-forest"
                  onClick={() => downloadFile({ filename: file.filename, mime: "image/svg+xml", body: file.svg })}
                >
                  Save
                </button>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function SvgPreview({ svg, label }: { svg: string; label: string }) {
  const markup = useMemo(() => svg.replace(/<\?xml[^?]*\?>/, ""), [svg]);
  return <div className="svg-frame" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: markup }} />;
}

export function ProductBody({ view }: { view: View }) {
  switch (view.kind) {
    case "stack":
      return <StackView sections={view.sections} />;
    case "resume":
      return <ResumeView sample={view.sample} guide={view.guide} />;
    case "meals":
      return <MealsView intro={view.intro} days={view.days} grocery={view.grocery} />;
    case "sheet":
      return <SheetView note={view.note} rows={view.rows} spend={view.spend} revenue={view.revenue} />;
    case "deck":
      return <DeckView slides={view.slides} />;
    case "notion":
      return (
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted">{view.guide}</p>
          {view.bases.map((base) => (
            <section key={base.name} className="overflow-x-auto rounded-md border border-line">
              <h3 className="bg-chip px-3 py-3 font-serif text-xl">{base.name}</h3>
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead>
                  <tr>
                    {base.columns.map((column) => (
                      <th key={column} className="px-3 py-2 text-xs font-semibold tracking-wide uppercase">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {base.rows.map((row) => (
                    <tr key={row.join("|")} className="border-t border-line">
                      {row.map((cell, index) => (
                        <td key={`${base.columns[index]}-${cell}`} className="px-3 py-3">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      );
    case "landing":
      return <LandingView page={view.page} />;
    case "carousel":
      return <CarouselView slides={view.slides} />;
    case "svgpack":
      return <SvgPack intro={view.intro} files={view.files} />;
    case "course":
      return (
        <div className="flex flex-col gap-4">
          {view.lessons.map((lesson) => (
            <article key={lesson.n} className="print-break rounded-md border border-line bg-paper p-4">
              <p className="text-xs font-semibold tracking-widest text-forest uppercase">
                Lesson {lesson.n} · {lesson.minutes}
              </p>
              <h3 className="mt-1 font-serif text-2xl">{lesson.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{lesson.teach}</p>
              <h4 className="mt-4 text-xs font-semibold tracking-widest uppercase">Say this if you record</h4>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">{lesson.script}</p>
              <h4 className="mt-4 text-xs font-semibold tracking-widest uppercase">Shot list</h4>
              <p className="mt-2 text-sm leading-relaxed">{lesson.shot}</p>
              <h4 className="mt-4 text-xs font-semibold tracking-widest uppercase">Student task</h4>
              <p className="mt-2 text-sm leading-relaxed">{lesson.task}</p>
            </article>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export function listingText(built: Built): string {
  return `${built.listing.title}\n\n${built.listing.description}\n\nTags: ${built.listing.tags.join(", ")}`;
}
