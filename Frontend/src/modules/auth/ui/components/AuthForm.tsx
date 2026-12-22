import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Loader from "../../../../shared/components/Loader";
import { ArenaLogoMark, EyeIcon, EyeOffIcon } from "../../../../shared/components/Icons";

interface AuthField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  autoComplete?: string;
}

interface AuthFormProps {
  title: string;
  subtitle: string;
  fields: AuthField[];
  submitLabel: string;
  isLoading: boolean;
  onSubmit: (data: Record<string, string>) => void | Promise<unknown>;
  footerText: string;
  footerLinkText: string;
  footerLinkTo: string;
}

export default function AuthForm({
  title,
  subtitle,
  fields,
  submitLabel,
  isLoading,
  onSubmit,
  footerText,
  footerLinkText,
  footerLinkTo,
}: AuthFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, ""]))
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    for (const field of fields) {
      const value = formData[field.name]?.trim();
      if (!value) {
        newErrors[field.name] = `${field.label} is required`;
      } else if (field.type === "email" && !/\S+@\S+\.\S+/.test(value)) {
        newErrors[field.name] = "Please enter a valid email address";
      } else if (field.type === "password" && value.length < 6) {
        newErrors[field.name] = "Password must be at least 6 characters";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    Promise.resolve(onSubmit(formData)).catch(() => {});
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-canvas dot-grid-bg">
      <div className="w-full max-w-[400px] animate-enter">
        <div className="bg-surface border border-border rounded-lg p-8">
          {/* Logo Mark & Heading */}
          <div className="mb-7">
            <div className="w-9 h-9 rounded-md bg-elevated border border-border-strong flex items-center justify-center text-ink mb-5">
              <ArenaLogoMark className="w-[18px] h-[18px]" />
            </div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-ink">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {fields.map((field) => {
              const isPassword = field.type === "password";
              const isShown = !!visiblePasswords[field.name];
              const inputType = isPassword && isShown ? "text" : field.type;

              return (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block text-xs font-medium text-ink-muted mb-1.5"
                  >
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      id={field.name}
                      name={field.name}
                      type={inputType}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }));
                        if (errors[field.name]) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next[field.name];
                            return next;
                          });
                        }
                      }}
                      className={`w-full h-10 rounded-md bg-elevated border text-sm text-ink placeholder:text-ink-subtle
                        focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent
                        transition-colors duration-150 ${
                          isPassword ? "pl-3 pr-10" : "px-3"
                        } ${
                        errors[field.name]
                          ? "border-lose/60"
                          : "border-border-strong/70 hover:border-border-strong"
                      }`}
                    />
                    {isPassword && (
                      <button
                        type="button"
                        aria-label={isShown ? "Hide password" : "Show password"}
                        onClick={() =>
                          setVisiblePasswords((prev) => ({
                            ...prev,
                            [field.name]: !prev[field.name],
                          }))
                        }
                        className="absolute inset-y-0 right-0 px-3 flex items-center text-ink-subtle hover:text-ink transition-colors duration-150 cursor-pointer"
                      >
                        {isShown ? (
                          <EyeOffIcon className="w-4 h-4" />
                        ) : (
                          <EyeIcon className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                  {errors[field.name] && (
                    <p className="mt-1.5 text-xs text-lose">{errors[field.name]}</p>
                  )}
                </div>
              );
            })}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-10 mt-2 rounded-md bg-cta text-cta-ink text-sm font-medium
                hover:bg-zinc-200 transition-colors duration-150
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader size="button" />
                  <span>Please wait…</span>
                </>
              ) : (
                submitLabel
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-border text-center">
            <p className="text-xs text-ink-muted">
              {footerText}{" "}
              <Link
                to={footerLinkTo}
                className="text-ink font-medium hover:text-accent transition-colors duration-150 ml-0.5"
              >
                {footerLinkText}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
