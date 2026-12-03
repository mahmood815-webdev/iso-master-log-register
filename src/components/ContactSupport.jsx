import React, { useState, useEffect } from "react";
import { Mail, X, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactSupport({
  supportEmail = "mahmood815@gmail.com",
  buttonLabel = "Contact Support",
}) {
  // 👇 یہاں Web3Forms سے ملنے والی Access Key لکھیں
  const ACCESS_KEY = "api.web3forms.com/v1";

  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      setStatus({
        type: "error",
        text: "براہِ کرم تمام خانے درست طریقے سے پُر کریں۔",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: "ISO Master Log Register",
          subject: `[ISO Support] ${cleanSubject}`,
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          text: "آپ کی ای میل کامیابی کے ساتھ بھیج دی گئی ہے! جلد آپ سے رابطہ کیا جائے گا۔",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text: result.message || "ای میل بھیجنے میں مسئلہ آیا۔ دوبارہ کوشش کریں۔",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "انٹرنیٹ یا سرور کنکشن میں مسئلہ ہے۔ براہِ کرم دوبارہ کوشش کریں۔",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* فوٹر میں لگنے والا جدید Contact Support بٹن */}
      <button
        type="button"
        onClick={() => {
          setStatus({ type: "", text: "" });
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium
                   bg-blue-600/90 text-white border border-blue-400/40
                   hover:bg-blue-500 hover:shadow-md hover:shadow-blue-500/30
                   active:scale-[0.98] transition-all duration-150 cursor-pointer"
      >
        <Mail className="w-3.5 h-3.5" />
        <span>{buttonLabel}</span>
      </button>

      {/* Modal Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700/80
                       bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100
                       shadow-2xl overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2
                    id="support-modal-title"
                    className="text-sm font-semibold text-slate-900 dark:text-white"
                  >
                    Contact Support
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Direct message to {supportEmail}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500
                           hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {status.text && (
                <div
                  role="alert"
                  className={`mb-4 p-3 rounded-xl text-xs flex items-start gap-2 border ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800"
                      : "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="اپنا نام لکھیں"
                    className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700
                               bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700
                               bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="موضوع لکھیں"
                    className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700
                               bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="اپنا پیغام لکھیں..."
                    className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700
                               bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-white
                             bg-blue-600 hover:bg-blue-700 disabled:opacity-60
                             flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Email</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}