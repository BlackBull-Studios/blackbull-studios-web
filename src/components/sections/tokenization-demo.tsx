"use client";

import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";
import {
  clampTokens,
  computeStake,
  demoAsset,
  illustrativeHash,
  tokenPriceUsd,
  tokenizationSteps,
} from "@/lib/tokenization";
import { cn } from "@/lib/utils";

const eventKeys = [
  "registered",
  "verified",
  "deployed",
  "minted",
  "allocated",
  "settled",
  "sealed",
] as const;

type TrailEntry = { key: (typeof eventKeys)[number]; detail: string; hash: string };

/** Hash-chained illustrative journal: each entry hashes the previous one. */
function buildTrail(tokens: number): TrailEntry[] {
  return eventKeys.reduce<TrailEntry[]>((entries, key, i) => {
    const previous = entries.at(-1)?.hash ?? "0".repeat(16);
    const detail =
      key === "minted"
        ? `supply=${demoAsset.totalSupply}`
        : key === "allocated" || key === "settled"
          ? `qty=${tokens}`
          : key === "deployed"
            ? demoAsset.standard
            : "";
    return [
      ...entries,
      { key, detail, hash: illustrativeHash(`${previous}|${key}|${detail}|${i}`) },
    ];
  }, []);
}

/**
 * Conceptual, clearly fictional walkthrough of a real-estate tokenization. Visitors move
 * through the seven stages and pick an amount of tokens to see a theoretical share.
 */
export function TokenizationDemo() {
  const t = useTranslations("TokenizationDemo");
  const format = useFormatter();
  const ids = useId();
  const [active, setActive] = useState(0);
  const [tokens, setTokens] = useState(250);
  const stake = computeStake(tokens, demoAsset);
  const total = tokenizationSteps.length;

  const usd = (value: number) =>
    format.number(value, { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  const trail = useMemo(() => buildTrail(stake.tokens), [stake.tokens]);

  const step = tokenizationSteps[active];

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface/40">
      <div
        role="note"
        aria-labelledby={`${ids}-disclaimer`}
        className="flex items-start gap-3 border-b border-line bg-accent/[0.07] px-6 py-4 sm:px-8"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-accent-2" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-muted">
          <strong id={`${ids}-disclaimer`} className="font-semibold text-text">
            {t("disclaimerTitle")}.
          </strong>{" "}
          {t("disclaimer")}
        </p>
      </div>

      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        {/* Asset + stake */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("title")}</h3>
            <p className="mt-3 leading-relaxed text-muted">{t("intro")}</p>
          </div>

          <div className="rounded-2xl border border-line bg-bg p-5">
            <p className="font-display text-lg font-semibold">{t("assetName")}</p>
            <p className="font-mono text-[0.7rem] tracking-wider text-muted uppercase">
              {t("assetKind")}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
              <div>
                <dt className="text-muted">{t("facts.value")}</dt>
                <dd className="mt-1 font-mono text-text">{usd(demoAsset.assetValueUsd)}</dd>
              </div>
              <div>
                <dt className="text-muted">{t("facts.supply")}</dt>
                <dd className="mt-1 font-mono text-text">
                  {format.number(demoAsset.totalSupply)} {t("tokensUnit")}
                </dd>
              </div>
              <div>
                <dt className="text-muted">{t("facts.price")}</dt>
                <dd className="mt-1 font-mono text-text">{usd(tokenPriceUsd(demoAsset))}</dd>
              </div>
              <div>
                <dt className="text-muted">{t("facts.network")}</dt>
                <dd className="mt-1 font-mono text-text">
                  {demoAsset.network} · {demoAsset.standard}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-bg p-5">
            <label htmlFor={`${ids}-tokens`} className="text-sm font-medium text-text">
              {t("selectorLabel")}
            </label>
            <p id={`${ids}-hint`} className="mt-1 text-xs text-muted">
              {t("selectorHint")}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={demoAsset.totalSupply}
                step={1}
                value={stake.tokens}
                aria-label={t("selectorLabel")}
                aria-describedby={`${ids}-hint`}
                onChange={(event) => setTokens(Number(event.target.value))}
                className="h-1.5 flex-1 cursor-pointer accent-[#7C3AFF]"
              />
              <input
                id={`${ids}-tokens`}
                type="number"
                inputMode="numeric"
                min={1}
                max={demoAsset.totalSupply}
                value={stake.tokens}
                aria-describedby={`${ids}-hint`}
                onChange={(event) => setTokens(clampTokens(Number(event.target.value), demoAsset))}
                className="w-24 rounded-lg border border-line-strong bg-surface px-3 py-2 text-right font-mono text-sm text-text"
              />
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4" aria-live="polite">
              <div>
                <dt className="text-xs text-muted">{t("share")}</dt>
                <dd
                  data-testid="stake-share"
                  className="mt-1 text-gradient font-display text-3xl font-semibold"
                >
                  {format.number(stake.sharePct / 100, {
                    style: "percent",
                    maximumFractionDigits: 2,
                  })}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{t("notional")}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                  {usd(stake.valueUsd)}
                </dd>
              </div>
            </dl>

            <div
              aria-hidden="true"
              className="mt-6 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(25,minmax(0,1fr))]"
            >
              {Array.from({ length: 100 }, (_, i) => {
                const fill = Math.min(1, Math.max(0, stake.sharePct - i));
                return (
                  <span
                    key={i}
                    className="relative aspect-square overflow-hidden rounded-[3px] bg-line"
                  >
                    <span
                      className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-300"
                      style={{ width: `${fill * 100}%` }}
                    />
                  </span>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-muted">{t("gridCaption")}</p>
          </div>
        </div>

        {/* Process + audit trail */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <nav aria-label={t("stepsLabel")}>
            <ol className="grid grid-cols-7 gap-1.5">
              {tokenizationSteps.map((id, i) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={i === active ? "step" : undefined}
                    aria-label={`${i + 1}. ${t(`steps.${id}.title`)}`}
                    className={cn(
                      "group flex w-full flex-col items-start gap-2 rounded-xl border px-2 py-3 text-left transition-colors sm:px-3",
                      i === active
                        ? "border-accent/70 bg-accent/10"
                        : "border-line hover:border-line-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs",
                        i <= active ? "text-accent-2" : "text-muted",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "h-0.5 w-full rounded-full",
                        i <= active ? "bg-accent" : "bg-line-strong",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="rounded-2xl border border-line bg-bg p-6 sm:p-7">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {t("stepOf", { current: active + 1, total })}
            </p>
            <h4 className="mt-3 text-2xl font-semibold tracking-tight" aria-live="polite">
              {t(`steps.${step}.title`)}
            </h4>
            <p className="mt-3 min-h-[4.5rem] leading-relaxed text-muted">
              {t(`steps.${step}.text`)}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setActive((v) => Math.max(0, v - 1))}
                disabled={active === 0}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-white/[0.04] disabled:opacity-40"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">{t("prev")}</span>
              </button>
              <button
                type="button"
                onClick={() => setActive((v) => Math.min(total - 1, v + 1))}
                disabled={active === total - 1}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-white/[0.04] disabled:opacity-40"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">{t("next")}</span>
              </button>
            </div>
          </div>

          <figure className="flex-1 overflow-hidden rounded-2xl border border-line bg-bg">
            <figcaption className="border-b border-line px-5 py-3 font-mono text-[0.7rem] tracking-wider text-muted uppercase">
              {t("auditLabel")}
            </figcaption>
            <ol className="divide-y divide-line font-mono text-[0.72rem] leading-relaxed sm:text-xs">
              {trail.map((entry, i) => (
                <li
                  key={entry.key}
                  className={cn(
                    "grid grid-cols-[1.5rem_1fr_auto] items-center gap-3 px-5 py-2.5 transition-colors duration-300",
                    i <= active ? "bg-accent/[0.04]" : "bg-transparent",
                  )}
                >
                  <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">
                    <span className={i <= active ? "text-accent-2" : "text-muted"}>
                      {t(`events.${entry.key}`)}
                    </span>
                    {entry.detail && <span className="text-muted"> {entry.detail}</span>}
                  </span>
                  <span className="text-muted">
                    0x{i <= active ? entry.hash.slice(0, 10) : "··········"}
                  </span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </div>
    </div>
  );
}
