import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useBattle } from "../../hooks/useBattle";
import Loader from "../../../../shared/components/Loader";
import {
  capitalize,
  formatDate,
  formatRelativeTime,
  getModelColor,
  truncate,
} from "../../../../shared/utils";
import type { BattleHistoryItem } from "../../types/battle.types";
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  PlusIcon,
  ScaleIcon,
  SearchIcon,
} from "../../../../shared/components/Icons";

type HistoryFilter = "all" | "decisive" | "tie";

export default function History() {
  const { history, pagination, isLoading, fetchHistory } = useBattle();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<HistoryFilter>("all");

  useEffect(() => {
    fetchHistory(1, 10);
  }, [fetchHistory]);

  const loadMore = () => {
    if (pagination?.hasMore) {
      fetchHistory(pagination.page + 1, 10);
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredHistory = history.filter((battle) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "tie" && battle.winner === "tie") ||
      (filter === "decisive" && battle.winner !== "tie");

    if (!matchesFilter) return false;
    if (!normalizedQuery) return true;

    return (
      battle.problem.toLowerCase().includes(normalizedQuery) ||
      battle.modelA.toLowerCase().includes(normalizedQuery) ||
      battle.modelB.toLowerCase().includes(normalizedQuery) ||
      battle.winner.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-enter">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-xl font-semibold tracking-tight text-ink">
            Battle History
          </h1>
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface border border-border text-ink-muted tabular-nums">
            {pagination
              ? `${pagination.total} evaluation${pagination.total === 1 ? "" : "s"}`
              : "Loading…"}
          </span>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <SearchIcon className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search evaluations…"
              aria-label="Search evaluations"
              className="w-56 sm:w-64 h-8 pl-8 pr-3 text-xs bg-surface border border-border rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent transition-colors duration-150"
            />
          </div>

          <div
            className="flex items-center bg-surface border border-border rounded-md p-0.5"
            role="group"
            aria-label="Filter evaluations"
          >
            {(
              [
                { key: "all", label: "All" },
                { key: "decisive", label: "Decisive" },
                { key: "tie", label: "Ties" },
              ] as const
            ).map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors duration-150 cursor-pointer ${
                    active
                      ? "bg-elevated text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main List Container */}
      {isLoading && history.length === 0 ? (
        <div className="bg-surface border border-border rounded-lg p-12">
          <Loader size="inline" label="Loading evaluation history…" />
        </div>
      ) : history.length === 0 ? (
        <div className="bg-surface border border-border rounded-lg p-12 text-center">
          <h3 className="text-sm font-semibold text-ink mb-1">
            No evaluations recorded
          </h3>
          <p className="text-xs text-ink-muted mb-5">
            Run your first AI battle and inspect detailed logs here.
          </p>
          <Link
            to="/battle"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-cta text-cta-ink text-xs font-medium hover:bg-zinc-200 transition-colors duration-150"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>New Battle</span>
          </Link>
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="bg-surface border border-border rounded-lg p-10 text-center text-xs text-ink-muted">
          No evaluations match your current search or filter.
        </div>
      ) : (
        <>
          <div className="bg-surface border border-border rounded-lg overflow-hidden divide-y divide-border">
            {filteredHistory.map((battle) => (
              <HistoryRow
                key={battle._id}
                battle={battle}
                isExpanded={expandedId === battle._id}
                onToggle={() =>
                  setExpandedId((prev) =>
                    prev === battle._id ? null : battle._id
                  )
                }
              />
            ))}
          </div>

          {/* Load More */}
          {pagination?.hasMore && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={loadMore}
                disabled={isLoading}
                className="px-4 py-2 rounded-md bg-surface border border-border text-xs font-medium text-ink hover:bg-elevated hover:border-border-strong transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader size="button" />
                    <span>Loading…</span>
                  </>
                ) : (
                  <span>
                    Load more ({pagination.total - history.length} remaining)
                  </span>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ── Expandable Row ──────────────────────────────────────────────────
function HistoryRow({
  battle,
  isExpanded,
  onToggle,
}: {
  battle: BattleHistoryItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isTie = battle.winner === "tie";
  const shortId = battle._id.slice(-4).toUpperCase();

  return (
    <div>
      {/* Summary Row */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className={`w-full px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
          isExpanded ? "bg-elevated/70" : "hover:bg-elevated/50"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="font-mono text-xs text-ink-subtle tabular-nums shrink-0">
            #{shortId}
          </span>
          <p className="text-sm text-ink font-medium truncate">
            {truncate(battle.problem, 95)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <ModelChip model={battle.modelA} score={battle.scoreA} />
            <span className="font-mono text-xs text-ink-subtle">vs</span>
            <ModelChip model={battle.modelB} score={battle.scoreB} />
          </div>

          <span
            className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[11px] border ${
              isTie
                ? "bg-tie/10 text-amber-400 border-tie/25"
                : "bg-win/10 text-emerald-400 border-win/25"
            }`}
          >
            {isTie ? "Tie" : `${capitalize(battle.winner)} Won`}
          </span>

          <span
            className="font-mono text-xs text-ink-muted tabular-nums w-16 text-right"
            title={formatDate(battle.createdAt)}
          >
            {formatRelativeTime(battle.createdAt)}
          </span>

          <ChevronDownIcon
            className={`w-4 h-4 text-ink-subtle transition-transform duration-150 ${
              isExpanded ? "rotate-180 text-ink" : ""
            }`}
          />
        </div>
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-border bg-canvas/50 px-5 py-5 space-y-5 animate-enter">
          {/* Full Problem Block */}
          <div className="bg-canvas border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Prompt Specification
              </span>
              <span className="font-mono text-[11px] text-ink-subtle">
                {formatDate(battle.createdAt)}
              </span>
            </div>
            <pre className="font-mono text-xs text-ink leading-relaxed whitespace-pre-wrap">
              {battle.problem}
            </pre>
          </div>

          {/* 2-Column Side-by-Side Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ResponseBlock
              model={battle.modelA}
              response={battle.responseA}
              reasoning={battle.reasoningA}
              score={battle.scoreA}
              isWinner={battle.winner === battle.modelA}
            />
            <ResponseBlock
              model={battle.modelB}
              response={battle.responseB}
              reasoning={battle.reasoningB}
              score={battle.scoreB}
              isWinner={battle.winner === battle.modelB}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ModelChip({ model, score }: { model: string; score: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-elevated border border-border text-xs">
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: getModelColor(model) }}
      />
      <span className="text-ink font-medium">{capitalize(model)}</span>
      <span className="font-mono text-ink-muted tabular-nums">{score}</span>
    </span>
  );
}

function ResponseBlock({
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
    <div className="bg-surface border border-border rounded-lg overflow-hidden flex flex-col">
      <div className="px-4 py-2.5 bg-elevated/50 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs font-semibold text-ink">
            {capitalize(model)}
          </span>
          <span
            className={`font-mono text-xs px-1.5 py-0.5 rounded border tabular-nums ${
              isWinner
                ? "bg-win/10 text-emerald-400 border-win/25"
                : "bg-elevated text-ink-muted border-border"
            }`}
          >
            {score}/10
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-1 rounded font-mono text-xs text-ink-muted hover:text-ink hover:bg-elevated border border-transparent hover:border-border transition-colors duration-150 cursor-pointer"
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

      <div className="p-4 bg-canvas flex-1">
        <pre className="font-mono text-xs text-ink leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
          {response || "No response."}
        </pre>
      </div>

      <div className="px-4 py-3 border-t border-border bg-elevated/25">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
          <ScaleIcon className="w-3 h-3" />
          <span>Judge Reasoning</span>
        </div>
        <p className="text-xs text-ink-muted leading-relaxed">
          {reasoning || "N/A"}
        </p>
      </div>
    </div>
  );
}
