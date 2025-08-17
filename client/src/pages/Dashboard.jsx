import { useEffect, useState } from "react";
import UserCard from "../components/UserCard.jsx";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return (window.location.href = "/login");
    Promise.all([
      fetch("/api/me", { headers: { Authorization: `Bearer ${token}` } }).then(
        (r) => (r.ok ? r.json() : null)
      ),
      fetch("/api/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([u, d]) => {
        if (!u) return (window.location.href = "/login");
        setUser(u);
        setData(d);
      })
      .catch(() => (window.location.href = "/login"));
  }, []);

  if (!user) return null;

  return (
    <div
      className="min-h-[70vh] text-white rounded-xl overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)" }}
    >
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary to-primary-600 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome back, {user.name.split(" ")[0]}
        </h1>
        <p className="text-slate-300 mt-2">
          Here's a quick overview of your account.
        </p>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 grid gap-6 md:grid-cols-3">
        {/* User Card (dark variant) */}
        <div className="md:col-span-1">
          <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4">
            <UserCard name={user.name} email={user.email} showActions={true} />
          </div>
        </div>

        {/* Stats from API */}
        <div className="md:col-span-2 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-5">
            <div className="text-slate-300 text-sm">Projects</div>
            <div className="text-3xl font-semibold mt-1">
              {data?.projects?.total ?? "--"}
            </div>
            <div className="text-slate-400 text-xs mt-2">
              {data?.projects?.activeThisWeek ?? 0} active this week
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-5">
            <div className="text-slate-300 text-sm">Tasks</div>
            <div className="text-3xl font-semibold mt-1">
              {data?.tasks?.total ?? "--"}
            </div>
            <div className="text-slate-400 text-xs mt-2">
              {data?.tasks?.dueTomorrow ?? 0} due tomorrow
            </div>
          </div>
        </div>

        {/* Lists */}
        <div className="md:col-span-3 grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-5">
            <h2 className="font-semibold text-white">Recent Activity</h2>
            <ul className="text-slate-300 text-sm mt-3 space-y-2 list-disc pl-5">
              {(data?.activity || []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-5">
            <h2 className="font-semibold text-white">Quick Links</h2>
            <ul className="text-slate-300 text-sm mt-3 space-y-2">
              {(data?.quickLinks || []).map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="text-accent hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-5">
            <h2 className="font-semibold text-white">Announcements</h2>
            <ul className="text-slate-300 text-sm mt-3 space-y-2">
              {(data?.announcements || []).map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
