// import { useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import toast from "react-hot-toast";
// import { Zap } from "lucide-react";
// import { useAuth } from "../context/AuthContext";
// import { Input } from "../components/ui/Input";
// import Button from "../components/ui/Button";
// import AuthAside from "../components/auth/AuthAside";

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);

//   const fillDemo = () =>
//     setForm({ email: "alex@timetoprogram.com", password: "Test@1234" });

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await login(form);
//       toast.success("Welcome back!");
//       navigate(location.state?.from?.pathname || "/dashboard", {
//         replace: true,
//       });
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen">
//       <div className="flex w-full items-center justify-center px-4 py-10 lg:w-1/2">
//         <div className="w-full max-w-sm animate-in">
//           <Link
//             to="/"
//             className="mb-8 flex items-center justify-center gap-2.5 font-semibold"
//           >
//             <div className="brand-gradient flex h-10 w-10 items-center justify-center rounded-2xl shadow-[var(--shadow-brand)]">
//               <Zap className="h-5 w-5 fill-white text-white" />
//             </div>
//             <span className="font-display text-lg font-bold tracking-tight">
//               Flowboard
//             </span>
//           </Link>

//           <div className="card rounded-3xl p-8 shadow-[var(--shadow-soft)]">
//             <h1 className="font-display text-2xl font-semibold tracking-tight">
//               Welcome back
//             </h1>
//             <p className="mt-1.5 text-sm text-muted">
//               Log in to your workspace.
//             </p>

//             <form onSubmit={onSubmit} className="mt-6 space-y-4">
//               <Input
//                 id="email"
//                 label="Email"
//                 type="email"
//                 placeholder="you@company.com"
//                 autoComplete="email"
//                 required
//                 value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })}
//               />
//               <Input
//                 id="password"
//                 label="Password"
//                 type="password"
//                 placeholder="••••••••"
//                 autoComplete="current-password"
//                 required
//                 value={form.password}
//                 onChange={(e) => setForm({ ...form, password: e.target.value })}
//               />
//               <Button
//                 type="submit"
//                 size="lg"
//                 className="w-full"
//                 loading={loading}
//               >
//                 Log in
//               </Button>
//               <Button
//                 type="button"
//                 variant="outline"
//                 size="lg"
//                 className="w-full"
//                 onClick={fillDemo}
//               >
//                 Use demo account
//               </Button>
//             </form>
//           </div>

//           <p className="mt-5 text-center text-sm text-muted">
//             New here?{" "}
//             <Link
//               to="/register"
//               className="font-semibold text-brand-600 hover:text-brand-500"
//             >
//               Create an account
//             </Link>
//           </p>
//         </div>
//       </div>

//       <AuthAside
//         title="Welcome back to Flowboard"
//         subtitle="Log in and pick up right where you and your team left off."
//       />
//     </div>
//   );
// };

// export default Login;


import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const field =
  "w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const fillDemo = () =>
    setForm({ email: "alex@timetoprogram.com", password: "Test@1234" });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success("Welcome back!");
      navigate(location.state?.from?.pathname || "/dashboard", {
        replace: true,
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10 text-black">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black">
            <Zap className="h-4 w-4 fill-white text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Flowboard</span>
        </Link>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Log in to your workspace.
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                className={field}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className={field}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-black py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>

            <button
              type="button"
              onClick={fillDemo}
              className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 text-sm font-medium text-black transition hover:border-black"
            >
              Use demo account
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-neutral-500">
          New here?{" "}
          <Link
            to="/register"
            className="font-medium text-black underline underline-offset-4 hover:text-neutral-600"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;