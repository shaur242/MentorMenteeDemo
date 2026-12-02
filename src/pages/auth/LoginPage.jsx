import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  ArrowRight,
  Users,
  Target,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/common/Button';

const FEATURE_HIGHLIGHTS = [
  {
    icon: Users,
    title: 'Mentor Connections',
    description: 'Build meaningful relationships with experienced mentors.',
  },
  {
    icon: Target,
    title: 'Goal Management',
    description: 'Set goals and track your personal and professional growth.',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description: 'Monitor achievements and stay accountable throughout your journey.',
  },
];

export default function LoginPage() {
  const { login, isAuthenticated, currentRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // If already logged in, redirect straight to their dashboard
  if (isAuthenticated && currentRole) {
    const destination = location.state?.from?.pathname || `/${currentRole.toLowerCase()}/overview`;
    return <Navigate to={destination} replace />;
  }

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleManualLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your university email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(email, password, rememberMe);
      setLoading(false);
      if (res.success) {
        const dest = location.state?.from?.pathname || `/${res.user.role.toLowerCase()}/overview`;
        navigate(dest, { replace: true });
      } else {
        setError(res.error);
      }
    }, 250);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between font-sans overflow-x-hidden text-slate-900"
      style={{
        background: 'linear-gradient(145deg, #EFF6FF 0%, #FFFFFF 52%, #E8F1FF 100%)',
      }}
    >
      {/* Subtle Inline SVG Network Background */}
      <div
        className="pointer-events-none select-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full opacity-50"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="networkLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.07" />
            </linearGradient>
          </defs>

          <g stroke="url(#networkLine)" strokeWidth="1">
            <line x1="90" y1="160" x2="290" y2="110" />
            <line x1="290" y1="110" x2="460" y2="230" />
            <line x1="290" y1="110" x2="210" y2="320" />
            <line x1="90" y1="160" x2="210" y2="320" />
            <line x1="210" y1="320" x2="460" y2="230" />
            <line x1="460" y1="230" x2="660" y2="140" />
            <line x1="660" y1="140" x2="860" y2="250" />
            <line x1="860" y1="250" x2="1080" y2="130" />
            <line x1="1080" y1="130" x2="1310" y2="210" />
            <line x1="1080" y1="130" x2="1190" y2="360" />
            <line x1="1310" y1="210" x2="1190" y2="360" />

            <line x1="120" y1="680" x2="310" y2="590" />
            <line x1="310" y1="590" x2="510" y2="730" />
            <line x1="310" y1="590" x2="460" y2="230" />
            <line x1="510" y1="730" x2="760" y2="650" />
            <line x1="760" y1="650" x2="980" y2="790" />
            <line x1="980" y1="790" x2="1240" y2="690" />
            <line x1="1240" y1="690" x2="1360" y2="520" />
            <line x1="1190" y1="360" x2="1360" y2="520" />
            <line x1="760" y1="650" x2="860" y2="250" />
          </g>

          <g>
            <circle cx="90" cy="160" r="3" fill="#2563EB" fillOpacity="0.2" />
            <circle cx="290" cy="110" r="4" fill="#2563EB" fillOpacity="0.24" />
            <circle cx="460" cy="230" r="3" fill="#60A5FA" fillOpacity="0.3" />
            <circle cx="210" cy="320" r="2.5" fill="#2563EB" fillOpacity="0.18" />
            <circle cx="660" cy="140" r="3" fill="#60A5FA" fillOpacity="0.26" />
            <circle cx="860" cy="250" r="3.5" fill="#2563EB" fillOpacity="0.18" />
            <circle cx="1080" cy="130" r="4" fill="#2563EB" fillOpacity="0.22" />
            <circle cx="1310" cy="210" r="3" fill="#60A5FA" fillOpacity="0.3" />
            <circle cx="1190" cy="360" r="2.5" fill="#2563EB" fillOpacity="0.18" />

            <circle cx="120" cy="680" r="3" fill="#60A5FA" fillOpacity="0.26" />
            <circle cx="310" cy="590" r="4" fill="#2563EB" fillOpacity="0.2" />
            <circle cx="510" cy="730" r="3" fill="#2563EB" fillOpacity="0.18" />
            <circle cx="760" cy="650" r="3.5" fill="#60A5FA" fillOpacity="0.28" />
            <circle cx="980" cy="790" r="3" fill="#2563EB" fillOpacity="0.2" />
            <circle cx="1240" cy="690" r="4" fill="#2563EB" fillOpacity="0.22" />
            <circle cx="1360" cy="520" r="3" fill="#60A5FA" fillOpacity="0.26" />
          </g>

          <circle cx="290" cy="110" r="10" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="1080" cy="130" r="11" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="1240" cy="690" r="10" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="1" />
        </svg>
      </div>

      {/* Compact Top Header */}
      <header className="relative z-10 h-16 bg-white/85 backdrop-blur-sm border-b border-slate-200/80 px-6 sm:px-8 flex items-center">
        <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center text-white">
              <GraduationCap className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="block font-semibold text-sm tracking-tight text-navy-800 leading-tight">
                MENTOR ONE
              </span>
              <span className="block text-[11px] text-slate-500 font-normal leading-tight">
                University Mentoring Platform
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Split-Screen Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 sm:px-8 py-8 sm:py-12">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT SIDE – Introduction */}
          <section className="md:col-span-6 lg:col-span-7 space-y-6 lg:pr-8">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/90 border border-slate-200/80 text-xs font-medium text-slate-600">
                <GraduationCap className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
                <span>MENTOR ONE · University Mentoring Platform</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold text-navy-800 tracking-tight leading-[1.15]">
                Grow Together. Achieve More.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Connect with mentors, set meaningful goals, and take charge of your academic and professional journey.
              </p>
            </div>

            {/* Quiet Feature Highlights */}
            <div className="divide-y divide-slate-200/70 rounded-xl bg-white/80 backdrop-blur-xs border border-slate-200/80 max-w-lg">
              {FEATURE_HIGHLIGHTS.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex items-start gap-3 p-4">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-medium text-slate-900 leading-snug">
                        {feature.title}
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT SIDE – Single Login Card */}
          <section className="md:col-span-6 lg:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-navy-800 tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Sign in to continue to your MENTOR ONE account.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200/80 text-rose-700 text-xs flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              <form onSubmit={handleManualLogin} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    University Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.5}
                    />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@university.edu"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.5}
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Eye className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-600 border-slate-300 focus:ring-brand-600"
                    />
                    <span className="text-xs font-normal text-slate-600">Remember session</span>
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={loading}
                  className="w-full py-2.5 mt-2"
                  iconRight={ArrowRight}
                >
                  Sign In
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-slate-400 flex-shrink-0" strokeWidth={1.5} />
                <span>Secure access to your mentoring workspace.</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 py-4 px-6 text-center text-xs text-slate-500 border-t border-slate-200/70 bg-white/70">
        MENTOR ONE · University Mentoring Platform
      </footer>
    </div>
  );
}
