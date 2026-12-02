import React, { useState } from "react";

export default function ContactSupport() {
  const supportEmail = "mahmood815@gmail.com"; // اپنا اصل ای میل ایڈریس یہاں لکھیں

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "", // "success" یا "error"
    text: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
        text: "براہِ کرم تمام لازمی خانے درست طریقے سے پُر کریں۔",
      });
      return;
    }

    const mailSubject = encodeURIComponent(`[Support] ${cleanSubject}`);
    const mailBody = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`
    );

    const mailtoLink = `mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`;

    setStatus({
      type: "success",
      text: "آپ کی سپورٹ درخواست تیار ہو گئی ہے۔ اگر آپ کی ای میل ایپ خود نہ کھلے تو نیچے دیے گئے بٹن سے براہِ راست ای میل کریں۔",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    try {
      window.location.href = mailtoLink;
    } catch {
      // اگر براؤزر mailto بلاک کرے تو نیچے دیا گیا بٹن کام کرے گا
    }
  };

  return (
    <section
      id="contact-support"
      className="w-full max-w-xl mx-auto p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">
        Contact Support
      </h2>
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
        کسی بھی مدد، فیڈبیک یا مسئلے کے لیے نیچے فارم پُر کریں۔
      </p>

      {status.text && (
        <div
          role="alert"
          className={`mb-4 p-3.5 rounded-xl text-sm border ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800"
              : "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800"
          }`}
        >
          {status.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="support-name"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1"
          >
            Name
          </label>
          <input
            id="support-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="اپنا نام لکھیں"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="support-email"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1"
          >
            Email
          </label>
          <input
            id="support-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="support-subject"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1"
          >
            Subject
          </label>
          <input
            id="support-subject"
            type="text"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="موضوع لکھیں"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="support-message"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1"
          >
            Message
          </label>
          <textarea
            id="support-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="اپنا پیغام لکھیں..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition cursor-pointer"
        >
          Send Support Email
        </button>
      </form>

      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-center">
        <a
          href={`mailto:${supportEmail}`}
          className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          براہِ راست ای میل ایپ کھولیں ({supportEmail})
        </a>
      </div>
    </section>
  );
}