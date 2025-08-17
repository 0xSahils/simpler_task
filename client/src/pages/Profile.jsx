import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return (window.location.href = "/login");
    fetch("/api/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u) return (window.location.href = "/login");
        setUser(u);
        setName(u.name);
      });
  }, []);

  async function saveProfile() {
    setMsg("");
    const token = localStorage.getItem("token");
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setMsg(data?.message || "Failed to update");
    setMsg("Saved");
  }

  async function uploadAvatar(ev) {
    const file = ev.target.files?.[0];
    if (!file) return;
    const token = localStorage.getItem("token");
    const form = new FormData();
    form.append("avatar", file);
    const res = await fetch("/api/avatar", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setAvatar(data.avatar);
      setMsg("Avatar updated");
    } else setMsg(data?.message || "Avatar upload failed");
  }

  if (!user) return null;

  return (
    <section>
      <h1 className="text-2xl font-bold text-primary mb-4">Your Profile</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-4">
          <div className="text-sm text-gray-500 mb-2">Avatar</div>
          <div className="flex items-center gap-4">
            <img
              src={
                avatar ||
                user.avatar ||
                "https://via.placeholder.com/80x80?text=Avatar"
              }
              alt="avatar"
              className="w-20 h-20 rounded-full object-cover border"
            />
            <label className="btn-alt cursor-pointer">
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={uploadAvatar}
              />
            </label>
          </div>
        </div>
        <div className="card p-4 md:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Full name
              </label>
              <input
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <input
                className="w-full border rounded-md px-3 py-2 bg-gray-50"
                value={user.email}
                disabled
              />
            </div>
          </div>
          <button className="btn mt-4" onClick={saveProfile}>
            Save changes
          </button>
          {msg && <div className="text-sm mt-2 text-green-700">{msg}</div>}
        </div>
      </div>
    </section>
  );
}
