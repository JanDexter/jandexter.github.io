import { useState, useRef, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import type { DemoCredentialGroup } from "@/shared/data/projects";

interface DemoCredentialsProps {
  credentials: DemoCredentialGroup[];
}

type CopyState = "idle" | "copied" | "unavailable";

interface CopyButtonProps {
  value: string;
  label: string;
  onAnnounce: (message: string) => void;
}

function CopyButton({ value, label, onAnnounce }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = useCallback(async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
      onAnnounce(`Copied ${label}`);
      timeoutRef.current = setTimeout(() => {
        setState("idle");
        timeoutRef.current = null;
      }, 2000);
    } catch {
      setState("unavailable");
      onAnnounce("Copying unavailable");
      timeoutRef.current = setTimeout(() => {
        setState("idle");
        timeoutRef.current = null;
      }, 3000);
    }

    // Keep focus on the button
    buttonRef.current?.focus();
  }, [value, label, onAnnounce]);

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label}`}
        className="inline-flex items-center justify-center w-11 h-11 border-2 border-primary bg-card hover:bg-secondary transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        {state === "copied" ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
      </button>
      {state === "copied" && (
        <span className="text-xs text-green-700 dark:text-green-400" style={{ fontFamily: "'Space Mono', monospace" }}>
          Copied!
        </span>
      )}
      {state === "unavailable" && (
        <span className="text-xs text-red-700 dark:text-red-400" style={{ fontFamily: "'Space Mono', monospace" }}>
          Copying unavailable
        </span>
      )}
    </span>
  );
}

export function DemoCredentials({ credentials }: DemoCredentialsProps) {
  const [announcement, setAnnouncement] = useState("");

  const handleAnnounce = useCallback((message: string) => {
    // Clear then set to ensure re-announcement of same text
    setAnnouncement("");
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  return (
    <div className="mt-4">
      <div className="space-y-4">
        {credentials.map((group) => {
          const role = group.portalLabel.toLowerCase().includes("patient")
            ? "patient"
            : "therapist";

          return (
            <div
              key={group.portalLabel}
              className="border-2 border-primary p-4 bg-muted"
            >
              <h3
                className="text-sm font-bold mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {group.portalLabel}
              </h3>

              <div className="space-y-2">
                {/* Email */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs text-muted-foreground"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    Email:
                  </span>
                  <span
                    className="text-sm select-all"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      userSelect: "all",
                    }}
                  >
                    {group.email}
                  </span>
                  <CopyButton
                    value={group.email}
                    label={`${role} email`}
                    onAnnounce={handleAnnounce}
                  />
                </div>

                {/* Password */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs text-muted-foreground"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    Password:
                  </span>
                  <span
                    className="text-sm select-all"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      userSelect: "all",
                    }}
                  >
                    {group.password}
                  </span>
                  <CopyButton
                    value={group.password}
                    label={`${role} password`}
                    onAnnounce={handleAnnounce}
                  />
                </div>
              </div>

              <p
                className="text-xs text-muted-foreground mt-2"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                Shared demo account • sample data only
              </p>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <p
        className="text-xs text-muted-foreground mt-3 border-l-2 border-primary pl-3"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        This demo environment at pleks.pages.dev holds fabricated data only and
        no real patient information.
      </p>

      {/* Live region for screen reader announcements */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
    </div>
  );
}
