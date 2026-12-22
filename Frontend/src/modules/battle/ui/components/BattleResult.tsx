import { useState } from "react";
import type { BattleResult } from "../../types/battle.types";
import {
  capitalize,
  formatDate,
  getModelColor,
  getWinnerText,
} from "../../../../shared/utils";
import {
  CheckIcon,
  CopyIcon,
  ScaleIcon,
  TrophyIcon,
  ZapIcon,
} from "../../../../shared/components/Icons";

interface BattleResultProps {
  result: BattleResult;
  onNewBattle?: () => void;
}

export default function BattleResultView({
  result,
  onNewBattle,
}: BattleResultProps) {
  const isTie = result.winner === "tie";
  const colorA = getModelColor(result.modelA);
  const colorB = getModelColor(result.modelB);
  const totalScore = result.scoreA + result.scoreB || 1;
  const pctA = (result.scoreA / totalScore) * 100;
  const pctB = (result.scoreB / totalScore) * 100;

  return (
    <div className="space-y-5 animate-enter">
      {/* Winner Banner + Proportional Score Bar */}
      <div
        className={`bg-surface border border-border border-l-4 rounded-lg p-5 space-y-4 ${
          isTie ? "border-l-tie" : "border-l-win"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {isTie ? (
              <ScaleIcon className="w-5 h-5 text-tie shrink-0" />
            ) : (
              <TrophyIcon className="w-5 h-5 text-win shrink-0" />
            )}
            <h2 className="font-display text-base sm:text-lg font-semibold tracking-tight text-ink">
              {getWinnerText(result.winner)} · {result.scoreA} vs {result.scoreB}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-muted">
            {result.fromCache && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-elevated border border-border text-ink">
                <ZapIcon className="w-3 h-3 text-tie" />
                Cached
              </span>
            )}
            <span>{formatDate(result.createdAt)}</span>
          </div>
        </div>

        {/* 2-Segment Proportional Score Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="flex items-center gap-2 text-ink">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colorA }}
              />
              {capitalize(result.modelA)}{" "}
              <span className="text-ink-muted tabular-nums">
                ({result.scoreA}/10)
              </span>
            </span>
            <span className="flex items-center gap-2 text-ink">
              <span className="text-ink-muted tabular-nums">
                ({result.scoreB}/10)
              </span>{" "}
              {capitalize(result.modelB)}
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colorB }}
              />
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-elevated overflow-hidden flex gap-0.5">
            <div
              className="h-full rounded-l-full transition-all duration-500"
              style={{ width: `${pctA}%`, backgroundColor: colorA }}
            />
            <div
              className="h-full rounded-r-full transition-all duration-500"
              style={{ width: `${pctB}%`, backgroundColor: colorB }}
            />
          </div>
        </div>
      </div>

      {/* Prompt Specification */}
      <div className="bg-surface border border-border rounded-lg p-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
          Prompt Specification
        </div>
        <pre className="font-mono text-xs text-ink leading-relaxed whitespace-pre-wrap bg-canvas border border-border rounded-md p-3.5">
          {result.problem}
        </pre>
      </div>

      {/* 2-Column Side-by-Side Response Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ResponseCard
          model={result.modelA}
          response={result.responseA}
          reasoning={result.reasoningA}
          score={result.scoreA}
          isWinner={result.winner === result.modelA}
        />
        <ResponseCard
          model={result.modelB}
          response={result.responseB}
          reasoning={result.reasoningB}
          score={result.scoreB}
          isWinner={result.winner === result.modelB}
        />
      </div>

      {/* Footer CTA */}
      {onNewBattle && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onNewBattle}
            className="px-4 py-2 rounded-md bg-cta text-cta-ink font-medium text-sm hover:bg-zinc-200 transition-colors duration-150 cursor-pointer"
          >
            Run Another Evaluation
          </button>
        </div>
      )}
    </div>
  );
}

// ── Response Card ───────────────────────────────────────────────────
function ResponseCard({
  model,
  response,
  reasoning,
  score,
  isWinner,
}: {
  model: string;
  response: string;
  reasoning: string;
  score: number;
  isWinner: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const color = getModelColor(model);

  const handleCopy = () => {
    if (!response || !navigator.clipboard) return;
    navigator.clipboard.writeText(response).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="bg-surface border border-border rounded-lg flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-elevated/40">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm font-medium text-ink">
            {capitalize(model)}
          </span>
          <span
            className={`font-mono text-xs px-2 py-0.5 rounded border tabular-nums ${
              isWinner
                ? "bg-win/10 text-emerald-400 border-win/25"
                : "bg-elevated text-ink-muted border-border"
            }`}
          >
            {score}/10
          </span>
          {isWinner && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              Winner
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink px-2 py-1 rounded hover:bg-elevated border border-transparent hover:border-border transition-colors duration-150 cursor-pointer"
        >
          {copied ? (
            <>
              <CheckIcon className="w-3.5 h-3.5 text-win" />
              <span className="text-win">Copied</span>
            </>
          ) : (
            <>
              <CopyIcon className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Output */}
      <div className="p-4 flex-1">
        <pre className="bg-canvas border border-border rounded-md p-3.5 font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap max-h-80 overflow-y-auto">
          {response || "No response generated."}
        </pre>
      </div>

      {/* Judge Reasoning */}
      <div className="px-4 py-3.5 border-t border-border bg-elevated/25">
        <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1.5">
          Judge Reasoning
        </div>
        <p className="text-xs text-ink-muted leading-relaxed">
          {reasoning || "No reasoning provided."}
        </p>
      </div>
    </div>
  );
}
