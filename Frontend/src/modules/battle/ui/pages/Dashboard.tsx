import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../auth/hooks/useAuth";
import { useBattle } from "../../hooks/useBattle";
import { AI_MODELS } from "../../../../shared/config";
import Loader from "../../../../shared/components/Loader";
import {
  capitalize,
  formatDate,
  formatRelativeTime,
  getModelColor,
  truncate,
} from "../../../../shared/utils";
import {
  HistoryIcon,
  PlusIcon,
  ServerIcon,
  SwordsIcon,
  TrophyIcon,
} from "../../../../shared/components/Icons";

type OutcomeFilter = "all" | "decisive" | "tie";

export default function Dashboard() {
  const { user } = useAuth();
  const { history, pagination, isLoading, fetchHistory } = useBattle();
  const [filter, setFilter] = useState<OutcomeFilter>("all");

  useEffect(() => {
    fetchHistory(1, 5);
  }, [fetchHistory]);

  const recentBattles = history.slice(0, 5);
  const totalBattles = pagination?.total ?? history.length;
  const lastBattle = recentBattles[0];

  const lastWinnerScore = lastBattle
    ? lastBattle.winner === lastBattle.modelA
      ? `${lastBattle.scoreA}/10`
      : lastBattle.winner === lastBattle.modelB
      ? `${lastBattle.scoreB}/10`
      : `${lastBattle.scoreA} vs ${lastBattle.scoreB}`
    : null;

  const filteredBattles = recentBattles.filter((battle) => {
    if (filter === "decisive") return battle.winner !== "tie";
    if (filter === "tie") return battle.winner === "tie";
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 animate-enter">
      {/* Compact Header Banner */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/70">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Welcome back{user?.name ? `, ${user.name}` : ""}
          </h1>
          <p className="text-sm text-ink-muted">
            Benchmark LLM outputs side-by-side with automated judge scoring.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium border border-border bg-surface text-ink hover:bg-elevated hover:border-border-strong transition-colors duration-150"
          >
            <HistoryIcon className="w-4 h-4 text-ink-muted" />
            <span>View History</span>
          </Link>
          <Link
            to="/battle"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-cta text-cta-ink hover:bg-zinc-200 transition-colors duration-150"
          >
            <PlusIcon className="w-4 h-4" />
            <span>New Battle</span>
          </Link>
        </div>
      </section>

      {/* 3-Column Bento KPI Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: TOTAL BATTLES */}
        <div className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              TOTAL BATTLES
            </span>
            <SwordsIcon className="w-4 h-4 text-ink-subtle" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-3xl font-semibold tabular-nums text-ink">
              {totalBattles}
            </span>
            <span className="font-mono text-[11px] text-ink-muted bg-elevated border border-border px-2 py-0.5 rounded">
              evaluated
            </span>
          </div>
        </div>

        {/* Card 2: LAST WINNER */}
        <div className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              LAST WINNER
            </span>
            <TrophyIcon className="w-4 h-4 text-ink-subtle" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            {lastBattle ? (
              <>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        lastBattle.winner === "tie"
                          ? "#f59e0b"
                          : getModelColor(lastBattle.winner),
                    }}
                  />
                  <span className="font-display text-2xl font-semibold tracking-tight text-ink truncate">
                    {lastBattle.winner === "tie"
                      ? "Tie"
                      : capitalize(lastBattle.winner)}
                  </span>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                  {lastWinnerScore}
                </span>
              </>
            ) : (
              <>
                <span className="font-display text-2xl font-semibold text-ink-subtle">
                  —
                </span>
                <span className="font-mono text-xs text-ink-subtle">
                  no runs yet
                </span>
              </>
            )}
          </div>
        </div>

        {/* Card 3: ACTIVE MODELS */}
        <div className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              ACTIVE MODELS
            </span>
            <ServerIcon className="w-4 h-4 text-ink-subtle" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-3xl font-semibold tabular-nums text-ink">
              {AI_MODELS.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-win" />
              <span className="text-xs text-ink-muted">providers online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Evaluations Table */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-sm font-semibold tracking-tight text-ink">
              Recent Evaluations
            </h2>
            <span className="font-mono text-[11px] text-ink-muted bg-elevated px-2 py-0.5 rounded border border-border tabular-nums">
              {filteredBattles.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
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
                  className={`font-mono text-xs px-2.5 py-1 rounded transition-colors duration-150 cursor-pointer border ${
                    active
                      ? "bg-elevated text-ink border-border-strong"
                      : "text-ink-muted hover:text-ink hover:bg-elevated/60 border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {isLoading ? (
          <Loader label="Loading recent evaluations…" />
        ) : recentBattles.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="w-10 h-10 rounded-lg bg-elevated border border-border flex items-center justify-center mx-auto mb-3 text-ink-muted">
              <SwordsIcon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-ink mb-1">
              No evaluations yet
            </h3>
            <p className="text-xs text-ink-muted max-w-sm mx-auto mb-5">
              Run your first head-to-head model comparison to track scores and
              judge reasoning here.
            </p>
            <Link
              to="/battle"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-cta text-cta-ink text-xs font-medium hover:bg-zinc-200 transition-colors duration-150"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Start First Battle</span>
            </Link>
          </div>
        ) : filteredBattles.length === 0 ? (
          <div className="px-6 py-10 text-center text-xs text-ink-muted">
            No {filter === "tie" ? "tie" : "decisive"} evaluations in your
            recent runs.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-elevated/40">
                  <th className="py-2.5 px-5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Prompt
                  </th>
                  <th className="py-2.5 px-4 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Matchup
                  </th>
                  <th className="py-2.5 px-4 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Score
                  </th>
                  <th className="py-2.5 px-4 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Result
                  </th>
                  <th className="py-2.5 px-5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted text-right">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {filteredBattles.map((battle) => {
                  const isTie = battle.winner === "tie";
                  return (
                    <tr
                      key={battle._id}
                      className="hover:bg-elevated/50 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-5 max-w-xs sm:max-w-sm">
                        <Link
                          to="/history"
                          className="font-mono text-xs text-ink hover:text-accent transition-colors block truncate"
                          title={battle.problem}
                        >
                          {truncate(battle.problem, 72)}
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 bg-elevated border border-border px-2 py-0.5 rounded text-xs text-ink">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: getModelColor(battle.modelA),
                              }}
                            />
                            {capitalize(battle.modelA)}
                          </span>
                          <span className="font-mono text-[11px] text-ink-subtle">
                            vs
                          </span>
                          <span className="inline-flex items-center gap-1.5 bg-elevated border border-border px-2 py-0.5 rounded text-xs text-ink">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: getModelColor(battle.modelB),
                              }}
                            />
                            {capitalize(battle.modelB)}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs text-ink tabular-nums">
                        {battle.scoreA} vs {battle.scoreB}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[11px] border ${
                            isTie
                              ? "bg-tie/10 text-amber-400 border-tie/25"
                              : "bg-win/10 text-emerald-400 border-win/25"
                          }`}
                        >
                          {isTie
                            ? "Tie"
                            : `${capitalize(battle.winner)} Won`}
                        </span>
                      </td>
                      <td
                        className="py-3.5 px-5 whitespace-nowrap text-right font-mono text-xs text-ink-muted tabular-nums"
                        title={formatDate(battle.createdAt)}
                      >
                        {formatRelativeTime(battle.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
