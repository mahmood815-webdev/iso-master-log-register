import React, { useState, useEffect } from "react";

export default function ContactSupport() {
  const supportEmail = "mahmood815@gmail.com";

  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });

  // Escape دبانے پر Modal بند کرنے کی سہولت
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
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

    const fullSubject = `[ISO Master Log Support] ${cleanSubject}`;
    const fullBody =
      `Name: ${cleanName}\n` +
      `Reply Email: ${cleanEmail}\n\n` +
      `Message:\n${cleanMessage}`;

    const mailtoUrl = `mailto:${supportEmail}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(fullBody)}`;

    const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      supportEmail
    )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;

    setStatus({
      type: "success",
      text: "ای میل ڈرافٹ تیار ہو گیا ہے! آپ کی ای میل ایپ یا براؤزر میں ای میل کھل رہی ہے۔",
    });

    // پہلے ڈیفالٹ ای میل ایپ (mailto) کھولنے کی کوشش
    window.location.href = mailtoUrl;

    // اگر ڈیسک ٹاپ براؤزر میں mailto ایپ سیٹ نہ ہو تو نئے ٹیب میں Gmail بھی کھل جائے
    setTimeout(() => {
      window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
    }, 500);
  };

  return (
    <>
      {/* Contact Support بٹن — Hover پر رنگ واضح بدلتا ہے */}
      <button
        type="button"
        onClick={() => {
          setStatus({ type: "", text: "" });
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium
                   bg-slate-800/90 text-slate-100 border border-slate-600/70
                   hover:bg-blue-600 hover:text-white hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/25
                   active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <span>Contact Support</span>
      </button>

      {/* علیحدہ Modal / Popup ونڈو (صرف کلک کرنے پر ظاہر ہوگی) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/50 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900">
              <div>
                <h2
                  id="contact-modal-title"
                  className="text-base font-semibold text-slate-900 dark:text-white"
                >
                  Contact Support
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  براہِ راست ای میل بھیجنے کے لیے فارم پُر کریں
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500
                           hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {status.text && (
                <div
                  className={`mb-4 p-3 rounded-xl text-xs leading-relaxed border ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-rose-50 text-rose-800 border-rose-200"
                  }`}
                >
                  {status.text}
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
                               bg-white dark:bg-slate-800 text-slate-900 dark:text-white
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
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700
                               bg-white dark:bg-slate-800 text-slate-900 dark:text-white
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
                               bg-white dark:bg-slate-800 text-slate-900 dark:text-white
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
                               bg-white dark:bg-slate-800 text-slate-900 dark:text-white
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-white
                             bg-blue-600 hover:bg-blue-700 active:scale-[0.99]
                             shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                >
                  Send Support Email
                </button>
              </form>

              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
                >
                  براہِ راست ای میل ایپ کھولیں ({supportEmail})
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}