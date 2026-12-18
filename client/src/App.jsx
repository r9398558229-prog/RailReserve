import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  TrainFront,
  Search,
  ArrowLeftRight,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Clock,
  Ticket,
  Menu,
  LogOut,
  User,
  X,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

// Get saved user information
function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

// Navigation bar
function Navbar({ user, setUser }) {
  const [mobileMenu, setMobileMenu] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMobileMenu(false);
  };

  return (
    <nav className="relative z-20 flex items-center justify-between bg-white px-6 py-5 shadow-md md:px-16">
      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold text-blue-800"
      >
        <TrainFront size={32} />
        RailReserve
      </Link>

      <div className="hidden items-center gap-7 font-semibold md:flex">
        <Link to="/" className="transition hover:text-blue-700">
          Home
        </Link>

        {user ? (
          <>
            <Link to="/bookings" className="hover:text-blue-700">
              My Bookings
            </Link>

            {user.role === "admin" && (
              <Link to="/admin" className="hover:text-blue-700">
                Admin
              </Link>
            )}

            <span className="text-blue-800">
              Welcome, {user.name || "User"}
            </span>

            <button
              onClick={logout}
              className="flex items-center gap-2 text-red-600 hover:text-red-800"
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-700">
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-blue-700 px-5 py-3 text-white transition hover:bg-blue-800"
            >
              Register
            </Link>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => setMobileMenu(!mobileMenu)}
        className="text-blue-800 md:hidden"
        aria-label="Toggle navigation"
      >
        {mobileMenu ? <X size={28} /> : <Menu size={28} />}
      </button>

      {mobileMenu && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-4 bg-white p-6 shadow-lg md:hidden">
          <Link to="/" onClick={() => setMobileMenu(false)}>
            Home
          </Link>

          {user ? (
            <>
              <Link to="/bookings" onClick={() => setMobileMenu(false)}>
                My Bookings
              </Link>

              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setMobileMenu(false)}>
                  Admin
                </Link>
              )}

              <p className="font-semibold text-blue-800">
                Welcome, {user.name}
              </p>

              <button
                onClick={logout}
                className="flex items-center gap-2 text-left text-red-600"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenu(false)}>
                Login
              </Link>

              <Link to="/register" onClick={() => setMobileMenu(false)}>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// Home page
function Home() {
  const navigate = useNavigate();

  const [from, setFrom] = useState("Vijayawada");
  const [to, setTo] = useState("Chennai");
  const [date, setDate] = useState("2026-12-25");

  const today = new Date().toLocaleDateString("en-CA");

  const swapStations = () => {
    setFrom(to);
    setTo(from);
  };

  const searchTrains = () => {
    if (!from.trim() || !to.trim() || !date) {
      alert("Please enter all journey details.");
      return;
    }

    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      alert("Departure and destination cannot be the same.");
      return;
    }

    if (date < today) {
      alert("Please select today or a future journey date.");
      return;
    }

    const query = new URLSearchParams({
      source: from.trim(),
      destination: to.trim(),
      travelDate: date,
    });

    navigate(`/trains?${query.toString()}`);
  };

  return (
    <>
      <section
        style={{
          background:
            "linear-gradient(to right, #172554, #1e40af, #4338ca)",
        }}
        className="min-h-137.5  text-white md:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-semibold tracking-widest text-blue-200">
            YOUR JOURNEY, OUR PRIORITY
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Book Your Train Tickets With Confidence.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">
            Discover routes, compare journeys and manage your train bookings
            in one convenient place.
          </p>

          <div className="mt-12 rounded-3xl bg-white p-6 text-slate-900 shadow-2xl md:p-9">
            <h2 className="mb-6 text-2xl font-bold">
              Find Your Train
            </h2>

            <div className="grid gap-5 md:grid-cols-4">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 font-semibold">
                  <MapPin size={18} />
                  From
                </span>

                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Departure station"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <div className="relative">
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 font-semibold">
                    <MapPin size={18} />
                    To
                  </span>

                  <input
                    type="text"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Destination station"
                    className="w-full rounded-xl border border-slate-300 p-4 pr-12 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </label>

                <button
                  type="button"
                  onClick={swapStations}
                  title="Swap stations"
                  className="absolute right-3 top-10 rounded-full bg-blue-100 p-2 text-blue-700 transition hover:bg-blue-200"
                >
                  <ArrowLeftRight size={18} />
                </button>
              </div>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 font-semibold">
                  <CalendarDays size={18} />
                  Journey Date
                </span>

                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={searchTrains}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 p-4 font-bold text-white transition hover:bg-orange-600"
                >
                  <Search size={20} />
                  Search Trains
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
        <FeatureCard
          icon={<Ticket size={30} />}
          title="Easy Booking"
          description="Book and manage your train tickets conveniently."
        />

        <FeatureCard
          icon={<ShieldCheck size={30} />}
          title="Secure Platform"
          description="Authentication and protected booking management."
        />

        <FeatureCard
          icon={<Clock size={30} />}
          title="Quick Search"
          description="Find available trains using your journey details."
        />
      </section>
    </>
  );
}

// Reusable feature card
function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 text-blue-700">{icon}</div>
      <h3 className="mb-3 text-xl font-bold">{title}</h3>
      <p className="leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}

// Train search results
function TrainResults() {
  const [params] = useSearchParams();

  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const source = params.get("source") || "";
  const destination = params.get("destination") || "";
  const travelDate = params.get("travelDate") || "";

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        setLoading(true);
        setError("");

        const query = new URLSearchParams({
          source,
          destination,
          travelDate,
        });

        const response = await fetch(
          `${API_URL}/trains/search?${query.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to search trains.");
        }

        setTrains(
          Array.isArray(data) ? data : data.trains || []
        );
      } catch (err) {
        setError(err.message || "Could not connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    if (source && destination && travelDate) {
      fetchTrains();
    } else {
      setError("Please provide valid journey details.");
      setLoading(false);
    }
  }, [source, destination, travelDate]);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="font-semibold text-blue-700">
          ← Back to Home
        </Link>

        <h1 className="mt-6 text-3xl font-bold">
          Available Trains
        </h1>

        <p className="mt-2 text-slate-600">
          {source} → {destination} | {travelDate}
        </p>

        {loading && (
          <p className="mt-8 text-blue-700">
            Searching trains...
          </p>
        )}

        {error && (
          <div className="mt-8 rounded-xl bg-red-100 p-5 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && trains.length === 0 && (
          <div className="mt-8 rounded-xl bg-white p-8 shadow">
            No trains found for this route and date. Try another date or
            route.
          </div>
        )}

        <div className="mt-8 space-y-5">
          {trains.map((train) => (
            <div
              key={train._id}
              className="rounded-2xl bg-white p-6 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {train.trainName}
                  </h2>

                  <p className="text-sm text-slate-500">
                    Train No: {train.trainNumber}
                  </p>
                </div>

                <p className="text-xl font-bold text-green-700">
                  ₹{train.fare}
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-semibold">{train.source}</p>
                  <p className="text-slate-500">
                    {train.departureTime}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">{train.destination}</p>
                  <p className="text-slate-500">
                    {train.arrivalTime}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    {train.availableSeats} seats available
                  </p>
                  <p className="text-sm text-slate-500">
                    Demo database availability
                  </p>
                </div>
              </div>

              <Link
                to="/login"
                className="mt-6 inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Login to Book
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// Login page
function Login({ setUser }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("The server did not return valid login details.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);
      navigate("/");
    } catch (err) {
      setMessage(err.message || "Unable to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to your RailReserve account"
    >
      <form onSubmit={handleLogin} className="space-y-5">
        <input
          type="email"
          required
          placeholder="Email address"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          required
          placeholder="Password"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {message && (
          <p className="rounded-lg bg-red-100 p-3 text-red-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-700 p-4 font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-slate-600">
          New user?{" "}
          <Link to="/register" className="font-semibold text-blue-700">
            Register
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

// Registration page
function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      alert("Registration successful. Please log in.");
      navigate("/login");
    } catch (err) {
      setMessage(err.message || "Unable to register.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register with RailReserve"
    >
      <form onSubmit={handleRegister} className="space-y-5">
        <input
          type="text"
          required
          placeholder="Full name"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          required
          placeholder="Email address"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone number"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          required
          minLength={6}
          placeholder="Password (minimum 6 characters)"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {message && (
          <p className="rounded-lg bg-red-100 p-3 text-red-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-700 p-4 font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-center text-slate-600">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-blue-700">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

// Shared authentication layout
function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <Link to="/" className="text-sm font-semibold text-blue-700">
          ← Home
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="mb-8 mt-2 text-slate-500">{subtitle}</p>

        {children}
      </div>
    </main>
  );
}

// My bookings page
function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("Loading bookings...");
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in to view your bookings.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_URL}/bookings/my-bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookings.");
      }

      setBookings(
        Array.isArray(data) ? data : data.bookings || []
      );
    } catch (err) {
      setMessage(err.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed.");
      }

      alert("Booking cancelled successfully.");
      await loadBookings();
    } catch (err) {
      alert(err.message || "Unable to cancel booking.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-900">
          My Bookings
        </h1>

        {loading && (
          <p className="mt-6 text-blue-700">Loading bookings...</p>
        )}

        {message && (
          <p className="mt-6 rounded-lg bg-blue-50 p-4 text-blue-800">
            {message}
          </p>
        )}

        {!loading && !message && bookings.length === 0 && (
          <div className="mt-8 rounded-xl bg-white p-8 shadow">
            You have no bookings yet.
          </div>
        )}

        <div className="mt-8 space-y-5">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="rounded-xl bg-white p-6 shadow-md"
            >
              <h2 className="text-xl font-bold">
                {booking.train?.trainName || "Train"}
              </h2>

              <p className="mt-2 text-slate-600">
                Passenger: {booking.passengerName}
              </p>

              <p className="text-slate-600">
                Seats: {booking.seatsBooked}
              </p>

              <p className="text-slate-600">
                Total Fare: ₹{booking.totalFare}
              </p>

              <p className="mt-2 font-semibold">
                Status:{" "}
                <span
                  className={
                    booking.bookingStatus === "Confirmed"
                      ? "text-green-700"
                      : "text-red-600"
                  }
                >
                  {booking.bookingStatus}
                </span>
              </p>

              {booking.bookingStatus === "Confirmed" && (
                <button
                  type="button"
                  onClick={() => cancelBooking(booking._id)}
                  className="mt-4 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// Admin page placeholder
function AdminPage({ user }) {
  if (!user || user.role !== "admin") {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <h1 className="text-2xl font-bold text-red-600">
          Access denied
        </h1>
        <p className="mt-2 text-slate-600">
          This page is only available to administrators.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-slate-600">
          Welcome, {user.name}. You are logged in as an administrator.
        </p>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-xl font-bold">Train Management</h2>
          <p className="mt-2 text-slate-600">
            The admin dashboard interface will be connected to the train
            management API in the next development step.
          </p>
        </div>
      </div>
    </main>
  );
}

// Main application
export default function App() {
  const [user, setUser] = useState(getSavedUser);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar user={user} setUser={setUser} />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/trains" element={<TrainResults />} />

          <Route
            path="/login"
            element={<Login setUser={setUser} />}
          />

          <Route path="/register" element={<Register />} />

          <Route path="/bookings" element={<MyBookings />} />

          <Route
            path="/admin"
            element={<AdminPage user={user} />}
          />

          <Route
            path="*"
            element={
              <main className="p-10 text-center">
                <h1 className="text-3xl font-bold">
                  404 - Page Not Found
                </h1>

                <Link
                  to="/"
                  className="mt-5 inline-block text-blue-700"
                >
                  Return Home
                </Link>
              </main>
            }
          />
        </Routes>

        <footer className="bg-slate-950 px-6 py-8 text-center text-slate-300">
          © 2026 RailReserve. Train Ticket Booking & Management Portal.
        </footer>
      </div>
    </BrowserRouter>
  );
}