import { Link } from "react-router-dom";
import UserCard from "../components/UserCard.jsx";

export default function Home() {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return (
    <section>
      <div className="header-gradient rounded-xl p-8 text-white mb-6">
        <h1 className="text-3xl font-bold">Welcome to SimplerTech</h1>
        <p className="text-white/90 mt-1">
          Colorful UI with cards and gradients across the app.
        </p>
      </div>

      {!token ? (
        <div className="card p-6 bg-white">
          <p className="mb-4">
            Please{" "}
            <Link to="/login" className="text-accent">
              log in
            </Link>{" "}
            or{" "}
            <Link to="/signup" className="text-accent">
              sign up
            </Link>{" "}
            to view your dashboard.
          </p>
          <h2 className="font-semibold text-primary mb-3">Featured Users</h2>
          <p className="text-sm text-gray-600 mb-2">
            Sample users for design preview — not for login.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <UserCard
              name="Alice Johnson"
              email="alice@example.com"
              showActions={false}
            />
            <UserCard
              name="Bob Singh"
              email="bob@example.com"
              showActions={false}
            />
            <UserCard
              name="Charlie Kumar"
              email="charlie@example.com"
              showActions={false}
            />
          </div>
          <div className="mt-6 flex gap-3">
            <Link to="/login" className="btn">
              Log in
            </Link>
            <Link to="/signup" className="btn-alt">
              Create an account
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="card p-6 bg-white lg:col-span-2">
            <h2 className="font-semibold text-primary mb-3">Get Started</h2>
            <p className="text-gray-600 mb-4">
              Jump to your personalized dashboard to see your data.
            </p>
            <Link to="/dashboard" className="btn">
              Go to Dashboard
            </Link>
          </div>
          <div className="card p-6 bg-white">
            <h2 className="font-semibold text-primary mb-3">Shortcuts</h2>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>
                <Link to="/profile" className="text-accent">
                  Edit Profile
                </Link>
              </li>
              <li>
                <a href="#" className="text-accent">
                  Create Project
                </a>
              </li>
              <li>
                <a href="#" className="text-accent">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
