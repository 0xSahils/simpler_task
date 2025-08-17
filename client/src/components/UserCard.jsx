import { useEffect, useMemo, useState } from "react";

// Get initials from first two words in a simple, readable way
function getInitials(name) {
  if (!name) return "?";
  const parts = String(name).trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const second = parts[1]?.[0] || "";
  const initials = (first + second).toUpperCase();
  return initials || "?";
}

// Generate a simple, readable gradient based on email length
function gradientFromEmail(email = "") {
  const safe = String(email || "");
  const hue = (safe.length * 37) % 360;
  const hue2 = (hue + 60) % 360;
  return `linear-gradient(135deg, hsl(${hue} 80% 60%), hsl(${hue2} 80% 60%))`;
}

export default function UserCard({ name, email, showActions = true }) {
  const initials = useMemo(() => getInitials(name), [name]);
  const bg = useMemo(
    () => ({ backgroundImage: gradientFromEmail(email) }),
    [email]
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let t;
    if (copied) t = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="card p-4 max-w-sm flex items-start gap-4">
      <div
        className="shrink-0 w-12 h-12 rounded-full shadow-inner ring-2 ring-white"
        style={bg}
        aria-hidden
      >
        <div className="w-full h-full grid place-items-center text-white font-semibold">
          {initials}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-primary truncate" title={name}>
            {name}
          </h3>
          {showActions && (
            <button
              className="text-xs px-2 py-1 rounded border hover:bg-gray-50"
              onClick={() => {
                navigator.clipboard.writeText(email).catch(() => {});
                setCopied(true);
              }}
            >
              {copied ? "Copied" : "Copy email"}
            </button>
          )}
        </div>
        <p className="text-gray-600 text-sm truncate" title={email}>
          {email}
        </p>
        {showActions && (
          <div className="mt-2 flex gap-2">
            <span className="text-[10px] uppercase tracking-wide text-blue-500 bg-gray-50 border px-2 py-0.5 rounded">
              Active
            </span>
            <span className="text-[10px] uppercase tracking-wide text-blue-500 bg-gray-50 border px-2 py-0.5 rounded">
              Verified
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
