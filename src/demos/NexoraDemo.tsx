import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  Layers,
  Menu,
  Search,
  Users,
  X,
} from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

const CHART_SERIES = {
  '7D': [34, 48, 42, 65, 59, 82, 91],
  '30D': [28, 39, 44, 51, 63, 74, 88],
  '90D': [18, 29, 38, 49, 64, 78, 96],
};

const TELEMETRY_EVENTS = [
  { id: 'EV-904', service: 'checkout-edge-eu', latency: '14ms', throughput: '12.4k/s', state: 'Nominal' },
  { id: 'EV-905', service: 'billing-ledger-api', latency: '21ms', throughput: '4.1k/s', state: 'Nominal' },
  { id: 'EV-906', service: 'stream-ingest-us', latency: '48ms', throughput: '28.9k/s', state: 'Elevated' },
  { id: 'EV-907', service: 'auth-session-edge', latency: '11ms', throughput: '9.8k/s', state: 'Nominal' },
];

const PLANS = [
  {
    name: 'Starter',
    audience: 'For early-stage product teams',
    monthly: 49,
    annual: 39,
    events: '5M events / mo',
    retention: '30 days',
    seats: 'Up to 5 seats',
  },
  {
    name: 'Growth',
    audience: 'For scaling SaaS operations',
    monthly: 149,
    annual: 119,
    events: '50M events / mo',
    retention: '12 months',
    seats: 'Up to 25 seats',
  },
  {
    name: 'Enterprise',
    audience: 'For global multi-region clusters',
    monthly: 399,
    annual: 319,
    events: 'Custom volume',
    retention: '36 months',
    seats: 'Unlimited seats',
  },
];

export default function NexoraDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [dashTab, setDashTab] = useState<'Overview' | 'Telemetry' | 'Cohorts' | 'Billing'>('Overview');
  const [timeWindow, setTimeWindow] = useState<'7D' | '30D' | '90D'>('30D');
  const [searchTerm, setSearchTerm] = useState('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [authModal, setAuthModal] = useState<'signin' | 'signup' | null>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authDone, setAuthDone] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nexora-hero-anim',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const bars = CHART_SERIES[timeWindow];
  const areaPoints = bars
    .map((val, idx) => `${idx * 100},${120 - val}`)
    .join(' ');
  const filteredEvents = TELEMETRY_EVENTS.filter((e) =>
    e.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const submitAuth = (e: FormEvent) => {
    e.preventDefault();
    if (!authEmail.includes('@')) return;
    setAuthDone(true);
  };

  return (
    <DemoShell demoName="NEXORA SaaS Analytics" slug="nexora" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#090D16] text-[#F8FAFC] selection:bg-[#38BDF8] selection:text-[#090D16]"
      >
        {/* 3-Zone Top Bar */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-3.5">
            <a
              href="#nexora-top"
              className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              NEXORA
            </a>

            <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-400">
              <a href="#nexora-workspace" className="hover:text-white whitespace-nowrap shrink-0">
                Workspace
              </a>
              <a href="#nexora-features" className="hover:text-white whitespace-nowrap shrink-0">
                Capabilities
              </a>
              <a href="#nexora-pricing" className="hover:text-white whitespace-nowrap shrink-0">
                Pricing
              </a>
              <button
                type="button"
                onClick={() => {
                  setAuthDone(false);
                  setAuthModal('signin');
                }}
                className="hover:text-white whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAuthDone(false);
                  setAuthModal('signup');
                }}
                className="rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#090D16] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                Start Free Trial
              </button>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Toggle Menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="border-t border-slate-800 bg-[#090D16] px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm text-slate-300">
                <a href="#nexora-workspace" onClick={() => setMobileMenu(false)}>
                  Workspace
                </a>
                <a href="#nexora-features" onClick={() => setMobileMenu(false)}>
                  Capabilities
                </a>
                <a href="#nexora-pricing" onClick={() => setMobileMenu(false)}>
                  Pricing
                </a>
              </div>
            </div>
          )}
        </header>

        {/* SaaS Hero */}
        <section id="nexora-top" className="mx-auto max-w-[1260px] px-6 pt-14 pb-12 text-center">
          <p className="nexora-hero-anim text-xs font-medium text-[#38BDF8]">
            Cloud Telemetry &amp; Revenue Analytics
          </p>
          <h1
            className="nexora-hero-anim mx-auto mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Observability Built for High-Velocity SaaS Teams.
          </h1>
          <p className="nexora-hero-anim mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
            Track product cohorts, API throughput, and net revenue retention inside one unified,
            zero-jitter workspace.
          </p>
          <div className="nexora-hero-anim mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAuthDone(false);
                setAuthModal('signup');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-xs font-semibold text-[#090D16]"
            >
              <span>Create Demo Workspace</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href="#nexora-pricing"
              className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500"
            >
              Compare Plans
            </a>
          </div>
        </section>

        {/* Interactive Live Dashboard Preview */}
        <section id="nexora-workspace" className="mx-auto max-w-[1320px] px-6 pb-20">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] lg:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside className="border-b border-slate-800 bg-[#0B1120] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <p className="px-3 text-[11px] font-medium text-slate-500">Workspace Views</p>
              <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
                {(
                  [
                    { name: 'Overview', icon: BarChart3 },
                    { name: 'Telemetry', icon: Activity },
                    { name: 'Cohorts', icon: Users },
                    { name: 'Billing', icon: CreditCard },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = dashTab === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setDashTab(item.name)}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 hidden border-t border-slate-800 pt-4 text-xs text-slate-400 lg:block">
                <p className="text-[11px] text-slate-500">Active Region</p>
                <p className="mt-1 font-mono text-slate-200">ap-south-1 · Primary</p>
              </div>
            </aside>

            {/* Main Dashboard Canvas */}
            <div className="p-6 lg:col-span-9">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] text-slate-400">Workspace / {dashTab}</p>
                  <h2 className="mt-0.5 text-lg font-semibold text-white">
                    {dashTab} Performance
                  </h2>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090D16] p-1">
                  {(['7D', '30D', '90D'] as const).map((win) => (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setTimeWindow(win)}
                      className={`rounded-md px-3 py-1 font-mono text-xs tabular-nums transition-colors ${
                        timeWindow === win
                          ? 'bg-slate-800 text-[#38BDF8]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {win}
                    </button>
                  ))}
                </div>
              </div>

              {/* KPI Strip */}
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    label: 'Net ARR (Demo)',
                    val: timeWindow === '7D' ? '$482k' : timeWindow === '30D' ? '$1.94M' : '$5.42M',
                    delta: '+18.4%',
                  },
                  {
                    label: 'P95 Latency',
                    val: timeWindow === '7D' ? '14ms' : timeWindow === '30D' ? '16ms' : '19ms',
                    delta: '-4ms',
                  },
                  {
                    label: 'Retention Rate',
                    val: timeWindow === '7D' ? '98.2%' : timeWindow === '30D' ? '96.8%' : '95.4%',
                    delta: '+2.1%',
                  },
                  {
                    label: 'Ingest Volume',
                    val: timeWindow === '7D' ? '11.2M' : timeWindow === '30D' ? '44.8M' : '128M',
                    delta: '+24%',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-slate-800 bg-[#0B1120] p-4"
                  >
                    <p className="text-[11px] text-slate-400">{kpi.label}</p>
                    <p className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
                      {kpi.val}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-emerald-400 tabular-nums">
                      {kpi.delta} vs prior
                    </p>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 lg:col-span-7">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">Query Velocity Trend</span>
                    <span className="font-mono text-slate-400">{timeWindow} window</span>
                  </div>
                  <svg viewBox="0 0 600 130" className="mt-4 h-36 w-full overflow-visible">
                    <polyline
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      points={areaPoints}
                    />
                    {bars.map((val, idx) => (
                      <circle
                        key={idx}
                        cx={idx * 100}
                        cy={120 - val}
                        r="4"
                        fill="#090D16"
                        stroke="#38BDF8"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 lg:col-span-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">Region Distribution</span>
                    <span className="font-mono text-slate-400 tabular-nums">7 nodes</span>
                  </div>
                  <div className="mt-5 flex h-32 items-end gap-2">
                    {bars.map((val, idx) => (
                      <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                        <div
                          style={{ height: `${val}%` }}
                          className="w-full rounded-t bg-[#38BDF8]/80 transition-all duration-300"
                        />
                        <span className="font-mono text-[10px] text-slate-500">N{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Filterable Event Table */}
              <div className="mt-5 rounded-xl border border-slate-800 bg-[#0B1120] p-4">
                <div className="flex flex-col justify-between gap-3 pb-3 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-slate-200">Live Service Streams</span>
                  <div className="relative">
                    <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-500" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter service..."
                      className="rounded-lg border border-slate-800 bg-[#090D16] py-1.5 pr-3 pl-8 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-y border-slate-800 text-slate-400">
                      <tr>
                        <th className="py-2 font-medium">Stream ID</th>
                        <th className="py-2 font-medium">Service</th>
                        <th className="py-2 font-medium">Latency</th>
                        <th className="py-2 font-medium">Throughput</th>
                        <th className="py-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 font-mono tabular-nums">
                      {filteredEvents.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-900/60">
                          <td className="py-2.5 text-slate-400">{row.id}</td>
                          <td className="py-2.5 text-white">{row.service}</td>
                          <td className="py-2.5 text-slate-300">{row.latency}</td>
                          <td className="py-2.5 text-slate-300">{row.throughput}</td>
                          <td className="py-2.5">
                            <span
                              className={
                                row.state === 'Nominal' ? 'text-emerald-400' : 'text-amber-400'
                              }
                            >
                              {row.state}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities & Pricing Comparison */}
        <section id="nexora-features" className="mx-auto max-w-[1260px] px-6 py-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Unified Schema Ingestion',
                desc: 'Normalize product, billing, and edge logs without writing fragile ETL scripts.',
              },
              {
                icon: Activity,
                title: 'Sub-20ms Alert Routing',
                desc: 'Detect anomaly spikes across regional microservices before customers notice.',
              },
              {
                icon: BarChart3,
                title: 'Cohort Revenue Attribution',
                desc: 'Tie infrastructure usage directly to expansion revenue and churn signals.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6"
                >
                  <Icon className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold text-white">{feat.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="nexora-pricing" className="mx-auto max-w-[1260px] px-6 py-16">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Transparent Scale Pricing
            </h2>
            <div className="mt-6 flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0F172A] p-1">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`rounded-md px-4 py-1.5 text-xs font-medium ${
                  billingCycle === 'monthly' ? 'bg-slate-800 text-white' : 'text-slate-400'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`rounded-md px-4 py-1.5 text-xs font-medium ${
                  billingCycle === 'annual' ? 'bg-slate-800 text-[#38BDF8]' : 'text-slate-400'
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLANS.map((plan, idx) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  idx === 1
                    ? 'border-[#38BDF8]/60 bg-[#0F172A]'
                    : 'border-slate-800 bg-[#0B1120]'
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{plan.audience}</p>
                  <p className="mt-5 font-mono text-4xl font-semibold text-white tabular-nums">
                    ${billingCycle === 'annual' ? plan.annual : plan.monthly}
                    <span className="text-xs font-normal text-slate-400"> / mo</span>
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-xs text-slate-300">
                    <li>Ingestion: {plan.events}</li>
                    <li>Data Retention: {plan.retention}</li>
                    <li>Team Access: {plan.seats}</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAuthDone(false);
                    setAuthModal('signup');
                  }}
                  className={`mt-7 w-full rounded-lg py-2.5 text-xs font-semibold ${
                    idx === 1
                      ? 'bg-[#38BDF8] text-[#090D16]'
                      : 'border border-slate-700 text-white hover:border-slate-500'
                  }`}
                >
                  Select {plan.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-800/80 px-6 py-8 text-xs text-slate-500">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>NEXORA Cloud · Fictional SaaS Concept by Vyntrio Design</span>
            <span>Status: Demo Mode</span>
          </div>
        </footer>

        {/* Sign In / Sign Up Modal UI */}
        {authModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setAuthModal(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0F172A] p-7"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {authModal === 'signin' ? 'Sign In to Nexora' : 'Create Demo Workspace'}
                </h3>
                <button
                  type="button"
                  onClick={() => setAuthModal(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {authDone ? (
                <div className="mt-6 space-y-4">
                  <p className="text-sm text-emerald-400">
                    Workspace preview initialized for {authEmail}. (Simulated demo UI only)
                  </p>
                  <button
                    type="button"
                    onClick={() => setAuthModal(null)}
                    className="w-full rounded-lg bg-[#38BDF8] py-2.5 text-xs font-semibold text-[#090D16]"
                  >
                    Return to Dashboard
                  </button>
                </div>
              ) : (
                <form onSubmit={submitAuth} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs text-slate-400">Work Email</label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="alex@company.io"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400">Password</label>
                    <input
                      type="password"
                      required
                      defaultValue="demo-password"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#38BDF8] py-3 text-xs font-semibold text-[#090D16]"
                  >
                    {authModal === 'signin' ? 'Enter Workspace' : 'Launch Sandbox'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
