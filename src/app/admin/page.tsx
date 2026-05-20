"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Loader2, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // High-end mock administrative credentials
    setTimeout(() => {
      if (username === "admin" && password === "lumiere2026") {
        sessionStorage.setItem("lumiere_admin_authenticated", "true");
        router.push("/admin/dashboard");
      } else {
        setError("Invalid administrative credentials.");
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-charcoal flex items-center justify-center relative overflow-hidden px-6">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C8B195]/5 blur-[150px] pointer-events-none" />

      {/* Login Box */}
      <div className="w-full max-w-md glassmorphism-dark p-8 md:p-10 shadow-2xl relative z-10 text-alabaster select-none">
        
        {/* Brand identity */}
        <div className="text-center mb-10">
          <span className="text-[9px] tracking-[0.45em] uppercase text-[#C8B195] font-bold block mb-3">
            Secure Entry
          </span>
          <h1 className="font-serif text-3xl tracking-[0.2em] uppercase text-alabaster">
            LUMIÈRE
          </h1>
          <p className="text-[10px] text-alabaster/40 tracking-[0.1em] font-light mt-1 uppercase font-sans">
            Administrative Sanctuary
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-950/40 border border-red-500/30 text-red-300 text-xs tracking-wider rounded-xs font-light">
            <span className="font-bold mr-1">Access Denied:</span> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <User className="absolute left-1 top-3 text-[#C8B195] w-4 h-4" />
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder=" "
              id="admin-username"
              className="peer w-full bg-transparent border-b border-[#C8B195]/20 focus:border-[#C8B195] py-3 pl-8 pr-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors text-alabaster"
            />
            <label
              htmlFor="admin-username"
              className="absolute left-8 top-3 text-xs text-alabaster/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#C8B195] pointer-events-none"
            >
              Username
            </label>
          </div>

          <div className="relative">
            <Lock className="absolute left-1 top-3 text-[#C8B195] w-4 h-4" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              id="admin-password"
              className="peer w-full bg-transparent border-b border-[#C8B195]/20 focus:border-[#C8B195] py-3 pl-8 pr-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors text-alabaster"
            />
            <label
              htmlFor="admin-password"
              className="absolute left-8 top-3 text-xs text-alabaster/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#C8B195] pointer-events-none"
            >
              Password
            </label>
          </div>

          {/* Hint Overlay */}
          <div className="p-3 bg-alabaster/5 border border-alabaster/10 text-[10px] text-alabaster/50 tracking-wider leading-relaxed">
            <span className="font-semibold text-[#C8B195]">CONCIERGE HINT:</span> Use Username <code className="text-white">admin</code> and Password <code className="text-white">lumiere2026</code> to access analytics.
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-alabaster hover:bg-nude text-charcoal text-xs tracking-[0.2em] font-semibold uppercase hover-glow transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 size={12} className="animate-spin mr-2" /> Unlocking...
                </>
              ) : (
                <>
                  Access Terminal <ArrowRight size={11} className="ml-2" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Back to Sanctuary entrance */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-[9px] tracking-widest text-[#C8B195] hover:text-alabaster uppercase transition-colors"
          >
            &larr; Exit to Public Sanctuary
          </a>
        </div>

      </div>
    </div>
  );
}
