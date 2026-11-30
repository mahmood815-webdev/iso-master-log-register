import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function AuthBox({ onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setMessage('');

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        if (data.session) {
          onAuthSuccess?.(data.session.user);
        } else {
          setMessage('اکاؤنٹ بن گیا ہے! براہِ مہربانی اپنا ای میل/جی میل ان باکس چیک کر کے تصدیق (Confirm) کریں اور پھر لاگ ان کریں۔');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onAuthSuccess?.(data.user);
      }
    } catch (err) {
      setErrorMsg(err.message || 'کوئی مسئلہ پیش آ گیا ہے۔');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMsg('');
    setMessage('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + window.location.pathname,
        },
      });
      if (error) throw error;
    } catch (err) {
      setErrorMsg(err.message || 'کوئی مسئلہ پیش آ گیا ہے۔');
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'skyblue', padding: 20 }}>
      <div style={{ maxWidth: 380, margin: '40px auto', padding: 24, border: '1px solid #333', borderRadius: 10, backgroundColor: '#ffffff' }}>
        <h2>{isSignUp ? 'نیا اکاؤنٹ بنائیں (Sign Up)' : 'لاگ ان کریں (Sign In)'}</h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="email"
            placeholder="اپنا ای میل یا جی میل لکھیں"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="پاس ورڈ (کم از کم 6 حروف)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'انتظار کریں...' : isSignUp ? 'سائن اپ کریں' : 'لاگ ان کریں'}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{ width: '100%', marginTop: 10, padding: '8px 12px', cursor: 'pointer' }}
        >
          Continue with Google
          <button
  type="button"
  onClick={handleGoogleLogin}
  disabled={loading}
  style={{
    width: '100%',
    marginTop: 12,
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#ffffff',
    color: '#1f2937',
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: loading ? 'not-allowed' : 'pointer',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
  }}
>
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
  <span>{loading ? 'انتظار کریں...' : 'Continue with Google'}</span>
</button>
        </button>

        {errorMsg && <p style={{ color: 'red', marginTop: 10 }}>{errorMsg}</p>}
        {message && <p style={{ color: 'green', marginTop: 10 }}>{message}</p>}

        <button
          type="button"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setErrorMsg('');
            setMessage('');
          }}
          style={{ marginTop: 14, background: 'transparent', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
        >
          {isSignUp ? 'پہلے سے اکاؤنٹ ہے؟ لاگ ان پر جائیں' : 'نیا صارف ہیں؟ اکاؤنٹ بنائیں'}
        </button>
      </div>
    </div>
  );
}