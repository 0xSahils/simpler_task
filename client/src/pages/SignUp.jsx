import { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUp() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState("");

  function validate(values) {
    const e = {};
    if (!values.name.trim()) e.name = "Full name is required";
    if (!values.email.trim()) e.email = "Email is required";
    else if (!emailRegex.test(values.email)) e.email = "Enter a valid email";
    if (!values.password) e.password = "Password is required";
    else if (values.password.length < 6) e.password = "Min 6 characters";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      try {
        const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          // Auto-login after successful signup
          const loginRes = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: form.email,
              password: form.password,
            }),
          });
          const loginData = await loginRes.json().catch(() => ({}));
          if (loginRes.ok && loginData.token) {
            localStorage.setItem("token", loginData.token);
            window.location.replace("/dashboard");
            return;
          }
          setSubmitted(true);
          setServerMessage(
            loginData?.message ||
              "Account created, but auto-login failed. Please log in."
          );
        } else {
          const data = await res.json().catch(() => ({}));
          setServerMessage(data?.message || "Signup failed");
        }
      } catch (err) {
        // Fallback: allow demo to proceed without backend
        setSubmitted(true);
        setServerMessage("Submitted (demo mode): connect backend to persist");
      }
    }
  }

  function onChange(ev) {
    setForm({ ...form, [ev.target.name]: ev.target.value });
  }

  return (
    <section className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-primary mb-4">
        Create your account
      </h1>
      {submitted ? (
        <div className="card p-4 text-green-700">{serverMessage}</div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          <button type="submit" className="btn w-full">
            Sign Up
          </button>
        </form>
      )}
    </section>
  );
}
