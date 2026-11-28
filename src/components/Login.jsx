import React, { useState } from 'react';

const translations = {
  en: {
    dir: 'ltr',
    title: 'Sign In',
    emailLabel: 'Email or Username',
    emailPlaceholder: 'mahmood815@gmail.com',
    passwordLabel: 'Password',
    signInBtn: 'Sign In',
    signingIn: 'Signing In...',
    newUserText: 'New user? Create an account',
    haveAccountText: 'Already have an account? Sign In',
    signUpTitle: 'Create Account',
    signUpBtn: 'Sign Up',
    subtitle: 'ISO 19650 BIM & Construction Document Control System',
  },
  ar: {
    dir: 'rtl',
    title: 'تسجيل الدخول',
    emailLabel: 'البريد الإلكتروني أو اسم المستخدم',
    emailPlaceholder: 'mahmood815@gmail.com',
    passwordLabel: 'كلمة المرور',
    signInBtn: 'تسجيل الدخول',
    signingIn: 'جاري الدخول...',
    newUserText: 'مستخدم جديد؟ إنشاء حساب',
    haveAccountText: 'لديك حساب بالفعل؟ تسجيل الدخول',
    signUpTitle: 'إنشاء حساب جديد',
    signUpBtn: 'إنشاء حساب',
    subtitle: 'نظام التحكم في وثائق البناء وإدارة المشاريع ISO 19650',
  },
  ur: {
    dir: 'rtl',
    title: 'لاگ ان کریں',
    emailLabel: 'ای میل یا صارف کا نام',
    emailPlaceholder: 'mahmood815@gmail.com',
    passwordLabel: 'پاس ورڈ',
    signInBtn: 'لاگ ان کریں',
    signingIn: 'لاگ ان ہو رہا ہے...',
    newUserText: 'نیا صارف ہیں؟ اکاؤنٹ بنائیں',
    haveAccountText: 'پہلے سے اکاؤنٹ موجود ہے؟ لاگ ان کریں',
    signUpTitle: 'نیا اکاؤنٹ بنائیں',
    signUpBtn: 'اکاؤنٹ بنائیں',
    subtitle: 'ISO 19650 BIM & Construction Document Control System',
  },
};

export default function Login({ onLogin, errorMessage, loading }) {
  // ڈیفالٹ زبان انگلش (Built-in) رکھی گئی ہے
  const [lang, setLang] = useState('en');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const t = translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) {
      onLogin({ email, password, isSignUp });
    }
  };

  return (
    <div
      dir={t.dir}
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#e0effa] via-[#f0f7fc] to-[#cfe5f7] relative overflow-hidden font-sans"
    >
      {/* پس منظر میں ہلکا سا پام لیف / سافٹ شیڈ ایفیکٹ */}
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(circle_at_top_right,_#93c5fd_0%,_transparent_50%),radial-gradient(circle_at_bottom_left,_#bfdbfe_0%,_transparent_50%)]" />

      {/* اوپر والا لوگو اور پروجیکٹ کا نام */}
      <div className="z-10 flex flex-col items-center mb-6 text-center" dir="ltr">
        <div className="flex items-center gap-3">
          {/* کسٹم SVG لوگو */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#0284c7] to-[#38bdf8] flex items-center justify-center shadow-md text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 leading-none">
              ISO MASTER LOG
            </h1>
            <p className="text-sm font-semibold text-slate-600 mt-1">
              آئی ایس او ماسٹر لاگ
            </p>
          </div>
        </div>
      </div>

      {/* مرکزی سفید کارڈ (Outlook / Google Style) */}
      <div className="z-10 w-full max-w-[420px] bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_40px_rgba(15,23,42,0.08)] border border-white p-7 sm:p-8 transition-all">
        
        {/* زبان تبدیل کرنے والا بٹن (Language Toggle Pill) */}
        <div className="flex justify-end mb-5" dir="ltr">
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200/80 shadow-inner">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-[#2563eb] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'ar'
                  ? 'bg-[#2563eb] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'ur'
                  ? 'bg-[#2563eb] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* ہیڈنگ */}
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">
          {isSignUp ? t.signUpTitle : t.title}
        </h2>

        {/* ایرر میسج اگر غلط پاس ورڈ ہو */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
            {errorMessage}
          </div>
        )}

        {/* لاگ ان فارم */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ای میل فیلڈ */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t.emailLabel}
            </label>
            <div className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                dir="ltr"
                className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-slate-300 bg-slate-50/60 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb] focus:bg-white transition-all"
              />
              {/* یوزر آئیکن */}
              <span className="absolute right-3 text-slate-400 pointer-events-none">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </span>
            </div>
          </div>

          {/* پاس ورڈ فیلڈ */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t.passwordLabel}
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                dir="ltr"
                className="w-full px-3.5 py-2.5 pr-16 rounded-lg border border-slate-300 bg-slate-50/60 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb] focus:bg-white transition-all"
              />
              {/* پاس ورڈ دکھانے/چھپانے اور تالے کا آئیکن */}
              <div className="absolute right-3 flex items-center gap-2 text-slate-400">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-slate-600 focus:outline-none"
                  title="Show/Hide Password"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* لاگ ان بٹن */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 px-4 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] active:bg-[#1e40af] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all disabled:opacity-60 cursor-pointer"
          >
            {loading ? t.signingIn : isSignUp ? t.signUpBtn : t.signInBtn}
          </button>
        </form>

        {/* نیا اکاؤنٹ بنانے کا لنک */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-xs font-semibold text-[#0284c7] hover:text-[#0369a1] hover:underline transition-colors cursor-pointer"
          >
            {isSignUp ? t.haveAccountText : t.newUserText}
          </button>
        </div>
      </div>

      {/* فوٹر ٹیکسٹ */}
      <p className="z-10 mt-6 text-xs text-slate-500 font-medium text-center">
        {t.subtitle}
      </p>
    </div>
  );
}