import { useState, type FormEvent } from "react";
import type { ModelName, BattleRequest } from "../../types/battle.types";
import { AI_MODELS, PROMPT_PRESETS } from "../../../../shared/config";
import Loader from "../../../../shared/components/Loader";
import { CheckIcon, PlayIcon } from "../../../../shared/components/Icons";

interface BattleFormProps {
  onSubmit: (data: BattleRequest) => void;
  isLoading: boolean;
}

export default function BattleForm({ onSubmit, isLoading }: BattleFormProps) {
  const [problem, setProblem] = useState("");
  const [modelA, setModelA] = useState<ModelName>("mixtral");
  const [modelB, setModelB] = useState<ModelName>("cohere");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!problem.trim() || problem.trim().length < 5) {
      setError("Problem statement must be at least 5 characters.");
      return;
    }
    if (modelA === modelB) {
      setError("Challenger and Defender must be different models.");
      return;
    }

    onSubmit({ problem: problem.trim(), modelA, modelB });
  };

  const selectedA = AI_MODELS.find((m) => m.value === modelA);
  const selectedB = AI_MODELS.find((m) => m.value === modelB);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 1. Prompt Composer Card */}
      <section className="bg-surface border border-border rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
          <label
            htmlFor="battle-problem"
            className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted"
          >
            Problem Statement
          </label>

          <div className="flex flex-wrap items-center gap-1.5">
            {PROMPT_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                disabled={isLoading}
                onClick={() => {
                  setProblem(preset.prompt);
                  if (error) setError("");
                }}
                className="font-mono text-[11px] px-2.5 py-1 rounded bg-elevated border border-border text-ink-muted hover:text-ink hover:border-border-strong transition-colors duration-150 disabled:opacity-50 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <textarea
            id="battle-problem"
            value={problem}
            maxLength={5000}
            onChange={(e) => {
              setProblem(e.target.value);
              if (error) setError("");
            }}
            placeholder="Enter a technical prompt, algorithm challenge, or system design specification to evaluate both models…"
            rows={5}
            disabled={isLoading}
            className="w-full rounded-lg bg-elevated border border-border p-4 pb-8 font-mono text-xs sm:text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors duration-150 resize-y disabled:opacity-50"
          />
          <span className="absolute bottom-2.5 right-3 font-mono text-[11px] tabular-nums text-ink-subtle pointer-events-none">
            {problem.length} / 5000
          </span>
        </div>
      </section>

      {/* 2. 2-Column Model Selector */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ModelColumn
          title="CHALLENGER · MODEL A"
          oppositeTag="In Model B"
          value={modelA}
          otherModel={modelB}
          onChange={setModelA}
          disabled={isLoading}
        />
        <ModelColumn
          title="DEFENDER · MODEL B"
          oppositeTag="In Model A"
          value={modelB}
          otherModel={modelA}
          onChange={setModelB}
          disabled={isLoading}
        />
      </section>

      {/* Validation Error */}
      {error && (
        <div className="px-3.5 py-2.5 rounded-md bg-lose/10 border border-lose/25 text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      {/* 3. Action Footer Bar */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3 px-4 bg-surface border border-border rounded-lg">
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-elevated border border-border">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: selectedA?.color }}
          />
          <span className="font-mono text-xs font-medium text-ink">
            {selectedA?.label}
          </span>
          <span className="font-mono text-xs text-ink-subtle">vs</span>
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: selectedB?.color }}
          />
          <span className="font-mono text-xs font-medium text-ink">
            {selectedB?.label}
          </span>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-5 py-2 rounded-md bg-cta text-cta-ink font-medium text-sm
            hover:bg-zinc-200 transition-colors duration-150
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader size="button" />
              <span>Evaluating…</span>
            </>
          ) : (
            <>
              <PlayIcon className="w-3.5 h-3.5 fill-current" />
              <span>Run Evaluation</span>
            </>
          )}
        </button>
      </section>
    </form>
  );
}

// ── Model Column ────────────────────────────────────────────────────
function ModelColumn({
  title,
  oppositeTag,
  value,
  otherModel,
  onChange,
  disabled,
}: {
  title: string;
  oppositeTag: string;
  value: ModelName;
  otherModel: ModelName;
  onChange: (v: ModelName) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between px-0.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
          {title}
        </span>
        <span className="font-mono text-[11px] text-ink-subtle">
          {AI_MODELS.length} available
        </span>
      </div>

      <div className="space-y-2">
        {AI_MODELS.map((model) => {
          const isSelected = value === model.value;
          const isOther = otherModel === model.value;

          return (
            <button
              key={model.value}
              type="button"
              disabled={disabled || isOther}
              onClick={() => onChange(model.value as ModelName)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-left transition-colors duration-150 border ${
                isSelected
                  ? "bg-elevated border-accent"
                  : isOther
                  ? "bg-surface border-border opacity-40 cursor-not-allowed"
                  : "bg-elevated/70 border-border hover:border-border-strong hover:bg-elevated cursor-pointer"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: model.color }}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-ink">
                    {model.label}
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted truncate">
                    {model.modelId}
                  </div>
                </div>
              </div>

              {isSelected ? (
                <CheckIcon className="w-4 h-4 text-accent shrink-0" />
              ) : isOther ? (
                <span className="font-mono text-[11px] text-ink-subtle shrink-0">
                  {oppositeTag}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
