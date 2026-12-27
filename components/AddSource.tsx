"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { Button, Status, Tag, cx, field } from "@/components/ui";
import { signalTypes, sourcePreview } from "@/lib/data";

export function AddSource() {
  const [url, setUrl] = useState(sourcePreview.url);
  const [checked, setChecked] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <section className="min-w-0 rounded-[20px] bg-wash p-5 md:p-6">
      <label htmlFor="source-url" className="mb-3 block text-[14.5px] font-semibold tracking-[-0.005em]">
        Add a source
      </label>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setChecked(url.trim().length > 0);
          setSaved(false);
        }}
      >
        <span className="relative min-w-0 flex-1 basis-72">
          <Link2 size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint" aria-hidden />
          <input
            id="source-url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setChecked(false);
            }}
            placeholder="Paste a feed, newsroom, listing page or PDF link"
            className={cx(field, "!h-11 w-full !rounded-[12px] !pl-10 !text-[14px] placeholder:text-faint")}
          />
        </span>
        <Button variant="primary" type="submit">
          Check source
        </Button>
        <Button>Add many</Button>
        <Button variant="link">Read a page once</Button>
      </form>

      {checked && (
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-2xl bg-paper p-4 shadow-card md:p-5">
            <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
              <Status tone="verified">Test fetch passed</Status>
              <span>{sourcePreview.kind}</span>
              <span className="text-muted">{sourcePreview.itemsFound} items found</span>
            </div>
            <p className="mb-4 text-[13px] text-muted">{sourcePreview.detail}</p>

            <h3 className="mb-1 text-[13px] font-semibold">What its newest items would produce</h3>
            <ul>
              {sourcePreview.wouldExtract.map((item) => (
                <li key={item.headline} className="grid gap-x-4 gap-y-1 border-t border-rule py-2.5 first:border-0 sm:grid-cols-[84px_1fr_auto] sm:items-baseline">
                  <span className="num text-[12px] text-muted">{item.date}</span>
                  <span>
                    <span className="text-[14px] leading-snug font-medium tracking-[-0.005em]">{item.headline}</span>
                    <span className="block text-[12px] text-faint">{item.note}</span>
                  </span>
                  <span>{item.type.startsWith("No ") ? <span className="text-[13px] text-faint">{item.type}</span> : <Tag tone="brand">{item.type}</Tag>}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid content-start gap-3 rounded-2xl bg-paper p-4 shadow-card md:p-5">
            <div>
              <label htmlFor="source-name" className="mb-1 block text-[12px] text-muted">
                Name
              </label>
              <input id="source-name" defaultValue={sourcePreview.suggestedName} className={cx(field, "w-full")} />
            </div>
            <div>
              <label htmlFor="source-types" className="mb-1 block text-[12px] text-muted">
                Read for
              </label>
              <select id="source-types" className={cx(field, "w-full")} defaultValue="all">
                <option value="all">All active signal types</option>
                {signalTypes.map((t) => (
                  <option key={t.key} value={t.key}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="source-frequency" className="mb-1 block text-[12px] text-muted">
                Fetch
              </label>
              <select id="source-frequency" className={cx(field, "w-full")} defaultValue="daily">
                <option value="hourly">Hourly</option>
                <option value="6h">Every 6 hours</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-[13px]">
              <input type="checkbox" className="h-4 w-4 accent-[#6a4df4]" /> Also use to find partners
            </label>
            <div className="flex items-center gap-3 pt-1">
              <Button variant="primary" onClick={() => setSaved(true)} disabled={saved}>
                {saved ? "Source saved" : "Save source"}
              </Button>
              {saved && <span className="text-[13px] text-verified-ink">First fetch is queued.</span>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
