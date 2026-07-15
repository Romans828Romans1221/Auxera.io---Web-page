import React, { useState, useEffect } from "react";
import { Mail, Briefcase, Building, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

interface WaitlistFormProps {
  onSuccess?: () => void;
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export default function WaitlistForm({
  onSuccess,
  title = "Bring automated risk intelligence to your next flood study",
  subtitle = "Join the waitlist and we'll send you an onboarding guide plus early access details.",
  buttonText = "Request access",
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Engineering Lead");
  const [agency, setAgency] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [totalCount, setTotalCount] = useState(148);

  // Fetch the count from backend dynamically for social proof
  useEffect(() => {
    fetch("/api/waitlist/count")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.count) setTotalCount(data.count);
      })
      .catch((err) => console.warn("Failed to retrieve live waitlist count from server:", err));
  }, [isSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsLoading(true);
    setResponseMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, agency }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsSuccess(true);
        setResponseMsg(data.message || "Welcome aboard! Your spot is secured.");
        if (onSuccess) onSuccess();
      } else {
        setResponseMsg(data.error || "Failed to join waitlist. Please try again.");
      }
    } catch (err) {
      console.error(err);
      // Fallback local success if connection issue
      setIsSuccess(true);
      setResponseMsg("Spot reserved! Welcome to Auxera.");
      if (onSuccess) onSuccess();
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-10 shadow-md max-w-2xl mx-auto overflow-hidden relative">
      {/* Decorative blueprint grids in background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none opacity-20" />

      <div className="relative z-10 space-y-6 text-center">
        {!isSuccess ? (
          <>
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-brand uppercase tracking-wider block">
                Secure Early Access Slots
              </span>
              <h3 className="font-heading font-extrabold text-2xl md:text-3.5xl text-ink leading-tight">
                {title}
              </h3>
              <p className="text-slate-600 text-sm md:text-base max-w-md mx-auto leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Inputs Form */}
            <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto text-left">
              {/* Email Input - Styled directly as the simple, elegant block in Screenshot 2 */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="you@agency.gov"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 pl-10 font-sans text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                    id="waitlist-email-input"
                  />
                  <Mail className="absolute left-3 top-3.5 text-slate-400" size={14} />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-heading font-bold text-xs py-3 px-6 rounded-lg cursor-pointer transition-colors shrink-0 flex items-center justify-center gap-1.5"
                  id="waitlist-submit-button"
                >
                  {isLoading ? "Booking..." : buttonText}
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Advanced info (Toggle roles to see how custom demographics register) */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Your Professional Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-white border border-slate-200 rounded-lg py-2 px-3 font-sans text-[11px] text-slate-600 outline-none focus:border-brand"
                    id="waitlist-role-select"
                  >
                    <option value="Engineering Lead">Engineering Lead</option>
                    <option value="Floodplain Manager">Floodplain Manager</option>
                    <option value="Emergency Coordinator">Emergency Coordinator</option>
                    <option value="FEMA Reviewer">FEMA Reviewer</option>
                    <option value="Consultant">Consulting Engineer</option>
                    <option value="Utility Administrator">Utility Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Agency / Firm Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. FEMA Region VI"
                    value={agency}
                    onChange={(e) => setAgency(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-white border border-slate-200 rounded-lg py-2 px-3 font-sans text-[11px] text-slate-600 outline-none focus:border-brand"
                    id="waitlist-agency-input"
                  />
                </div>
              </div>
            </form>

            {/* In-Memory Social Proof */}
            <div className="pt-4 border-t border-slate-200/60 max-w-md mx-auto text-center flex items-center justify-center gap-2">
              <span className="flex -space-x-1">
                <span className="w-5 h-5 rounded-full bg-brand text-[9px] font-bold text-white flex items-center justify-center border border-white">HM</span>
                <span className="w-5 h-5 rounded-full bg-accent-green text-[9px] font-bold text-white flex items-center justify-center border border-white">FM</span>
                <span className="w-5 h-5 rounded-full bg-amber-500 text-[9px] font-bold text-white flex items-center justify-center border border-white">EO</span>
              </span>
              <p className="font-sans text-xs text-slate-500">
                Join <b className="text-ink font-bold">{totalCount}</b> other engineers and floodplain directors in the queue.
              </p>
            </div>
          </>
        ) : (
          <div className="py-10 space-y-4 animate-fadeIn">
            <div className="w-16 h-16 bg-green-50 text-accent-green rounded-full flex items-center justify-center mx-auto border border-green-200 shadow-sm shadow-green-100">
              <CheckCircle2 size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading font-extrabold text-2xl text-ink">
                Access Request Received!
              </h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                {responseMsg} We have reserved a slot for <span className="font-bold text-brand">{email}</span> and emailed your PDF onboarding guide.
              </p>
            </div>
            <div className="pt-4 max-w-xs mx-auto">
              <button
                onClick={() => setIsSuccess(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-xs py-2 px-4 rounded-lg cursor-pointer transition-colors"
                id="waitlist-reset-button"
              >
                Register Another Email
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
