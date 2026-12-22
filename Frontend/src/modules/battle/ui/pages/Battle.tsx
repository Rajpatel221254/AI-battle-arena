import { useBattle } from "../../hooks/useBattle";
import BattleForm from "../components/BattleForm";
import BattleResultView from "../components/BattleResult";
import Loader from "../../../../shared/components/Loader";

export default function Battle() {
  const { currentBattle, isBattling, startBattle, clearCurrentBattle } =
    useBattle();

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 space-y-6 animate-enter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border/70">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
            Evaluation Workbench
          </h1>
          <p className="text-sm text-ink-muted mt-0.5">
            Select two models, submit a technical prompt, and compare automated
            judge scores.
          </p>
        </div>
        {currentBattle && !isBattling && (
          <button
            type="button"
            onClick={clearCurrentBattle}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-md text-xs font-medium border border-border bg-surface text-ink hover:bg-elevated hover:border-border-strong transition-colors duration-150 cursor-pointer"
          >
            New Evaluation
          </button>
        )}
      </div>

      {/* Loading State */}
      {isBattling && (
        <div className="bg-surface border border-border rounded-lg p-10 text-center space-y-4">
          <div className="inline-flex items-center justify-center">
            <Loader size="inline" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-ink">
              Running Evaluation
            </h2>
            <p className="font-mono text-xs text-ink-muted">
              Generating candidate responses in parallel and scoring with AI judge…
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-left">
            <div className="bg-elevated/60 border border-border rounded-lg p-4 space-y-2.5 animate-pulse">
              <div className="h-3 w-24 bg-border rounded" />
              <div className="h-3 w-full bg-border/60 rounded" />
              <div className="h-3 w-4/5 bg-border/60 rounded" />
              <div className="h-3 w-3/5 bg-border/60 rounded" />
            </div>
            <div className="bg-elevated/60 border border-border rounded-lg p-4 space-y-2.5 animate-pulse">
              <div className="h-3 w-24 bg-border rounded" />
              <div className="h-3 w-full bg-border/60 rounded" />
              <div className="h-3 w-4/5 bg-border/60 rounded" />
              <div className="h-3 w-3/5 bg-border/60 rounded" />
            </div>
          </div>
        </div>
      )}

      {/* Results or Composer */}
      {currentBattle && !isBattling ? (
        <BattleResultView
          result={currentBattle}
          onNewBattle={clearCurrentBattle}
        />
      ) : !isBattling ? (
        <BattleForm
          onSubmit={(data) => {
            void startBattle(data).catch(() => {});
          }}
          isLoading={isBattling}
        />
      ) : null}
    </div>
  );
}
