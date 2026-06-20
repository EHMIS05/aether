import {
  Activity,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronRight,
  Cpu,
  Eye,
  Gauge,
  Headphones,
  LineChart,
  Menu,
  Orbit,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
} from 'chart.js';
import { Line, Radar } from 'react-chartjs-2';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import heroPoster from './assets/hero-poster.jpg';
import heroVideo from './assets/hero-aether.webm';
import { commerceMetrics, products, retentionData, revenueData, type Product } from './data';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend,
);

type Page = 'home' | 'products' | 'match' | 'dashboard' | 'about';
type Answers = {
  occupation: string;
  budget: string;
  goals: string[];
  scenario: string;
};

const navItems: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'match', label: 'AI Match' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'about', label: 'About' },
];

const defaultAnswers: Answers = {
  occupation: 'Student',
  budget: 'Under $1,000',
  goals: ['Learning', 'Focus'],
  scenario: 'Daily study and productivity',
};

function App() {
  const [page, setPage] = useState<Page>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  }, [page]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-aether-black text-white selection:bg-aether-cyan selection:text-black">
      <AmbientBackground />
      <Navigation page={page} setPage={setPage} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'products' && <ProductsPage setPage={setPage} />}
        {page === 'match' && <AIMatchPage />}
        {page === 'dashboard' && <DashboardPage />}
        {page === 'about' && <AboutPage setPage={setPage} />}
      </main>
    </div>
  );
}

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(125,211,252,.16),transparent_38%),radial-gradient(circle_at_95%_20%,rgba(167,139,250,.12),transparent_30%),#0A0A0A]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.032)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:76px_76px] opacity-30" />
    </div>
  );
}

function Navigation({
  page,
  setPage,
  menuOpen,
  setMenuOpen,
}: {
  page: Page;
  setPage: (page: Page) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/34 px-4 py-3 shadow-glow backdrop-blur-2xl">
        <button
          className="group flex items-center gap-3"
          onClick={() => setPage('home')}
          aria-label="Open home page"
        >
          <span className="grid size-9 place-items-center rounded-full border border-aether-cyan/40 bg-aether-cyan/10 shadow-glow">
            <Orbit className="size-4 text-aether-cyan transition-transform duration-500 group-hover:rotate-180" />
          </span>
          <span className="text-sm font-semibold tracking-[0.42em] text-white">AETHER</span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`rounded-full px-4 py-2 text-sm transition duration-300 ${
                page === item.id
                  ? 'bg-white text-black'
                  : 'text-white/68 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage('match')}
          className="magnetic hidden items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white transition duration-300 hover:border-aether-cyan/60 hover:bg-aether-cyan/12 lg:flex"
        >
          <Sparkles className="size-4 text-aether-cyan" />
          Find Device
        </button>

        <button
          className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/8 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl border border-white/10 bg-black/80 p-3 backdrop-blur-2xl lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`rounded-2xl px-4 py-3 text-left text-sm ${
                page === item.id ? 'bg-white text-black' : 'bg-white/6 text-white/78'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function ScrollScrubHero({ setPage }: { setPage: (page: Page) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(next);
      const video = videoRef.current;
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = next * video.duration;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 h-[185vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
          poster={heroPoster}
          muted
          playsInline
          preload="auto"
          aria-label="Scroll-scrubbed cinematic AETHER intelligence video background"
        >
          <source src={heroVideo} type="video/webm" />
        </video>
        <div
          className="absolute inset-0 opacity-95"
          style={{
            background: `radial-gradient(circle at ${52 + progress * 16}% ${42 - progress * 10}%, rgba(125,211,252,.23), transparent 24%), radial-gradient(circle at ${28 - progress * 12}% ${68 + progress * 4}%, rgba(167,139,250,.18), transparent 28%), linear-gradient(180deg, rgba(5,5,5,.55), rgba(5,5,5,.82))`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(10,10,10,.94))]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pt-24 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div className="reveal">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/72 backdrop-blur-xl">
              <Play className="size-3 text-aether-cyan" />
              Future Intelligence Marketplace
            </p>
            <h1 className="max-w-5xl text-[4.8rem] font-semibold uppercase leading-[0.82] tracking-normal text-white sm:text-[7rem] md:text-[9rem] lg:text-[10.5rem]">
              AETHER
            </h1>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold uppercase leading-[0.94] tracking-normal text-white/92 sm:text-6xl lg:text-7xl">
              THE FUTURE
              <br />
              OF HUMAN
              <br />
              INTELLIGENCE
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              AETHER creates intelligent devices designed to enhance focus, learning, creativity and
              productivity.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setPage('products')}
                className="magnetic group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:shadow-glow"
              >
                Explore Products
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => setPage('match')}
                className="magnetic inline-flex items-center justify-center gap-3 rounded-full border border-white/14 bg-white/8 px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-aether-violet/60"
              >
                AI Match
                <Sparkles className="size-4 text-aether-violet" />
              </button>
            </div>
          </div>
          <div className="glass reveal hidden rounded-[2rem] p-5 lg:block">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-[0.32em] text-white/52">Live Demand</span>
              <span className="rounded-full bg-aether-cyan/12 px-3 py-1 text-xs text-aether-cyan">
                +38.4%
              </span>
            </div>
            <div className="mt-7 grid gap-4">
              {products.slice(0, 3).map((product, index) => (
                <div key={product.id} className="flex items-center gap-4 rounded-3xl bg-white/[0.045] p-3">
                  <img src={product.image} alt="" className="size-16 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{product.name}</p>
                    <p className="mt-1 text-xs text-white/48">{product.category}</p>
                  </div>
                  <span className="text-sm text-white/76">{88 + index * 3}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 h-1 w-56 -translate-x-1/2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-aether-cyan to-aether-violet"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function HomePage({ setPage }: { setPage: (page: Page) => void }) {
  return (
    <>
      <ScrollScrubHero setPage={setPage} />
      <section className="relative z-10 px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['01', 'Intelligent Retail', 'Personalized commerce decisions powered by behavior, goals, and product affinity.'],
            ['02', 'Private AI Devices', 'Hardware and software designed around focus, learning, creativity, and trust.'],
            ['03', 'Data Feedback Loop', 'Every match, purchase, and retention signal improves the digital commerce engine.'],
          ].map(([num, title, text]) => (
            <RevealCard key={title} className="p-7">
              <span className="text-sm text-aether-cyan">{num}</span>
              <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
              <p className="mt-4 leading-7 text-white/58">{text}</p>
            </RevealCard>
          ))}
        </div>
      </section>
    </>
  );
}

function ProductsPage({ setPage }: { setPage: (page: Page) => void }) {
  return (
    <PageShell
      eyebrow="Marketplace"
      title="Devices designed for intelligent living."
      description="AETHER connects premium hardware, personal AI, and retail intelligence in one product ecosystem."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} setPage={setPage} />
        ))}
      </div>
    </PageShell>
  );
}

function ProductCard({ product, setPage }: { product: Product; setPage: (page: Page) => void }) {
  return (
    <RevealCard className="group relative overflow-hidden p-0">
      <div
        className="absolute inset-x-10 top-10 h-44 rounded-full blur-3xl transition duration-500 group-hover:opacity-90"
        style={{ backgroundColor: product.accent, opacity: 0.18 }}
      />
      <div className="relative grid gap-0 lg:grid-cols-[.95fr_1.05fr]">
        <div className="flex min-h-[320px] items-center justify-center bg-white/[0.025] p-8">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[320px] rounded-[1.6rem] object-cover shadow-2xl transition duration-700 group-hover:scale-105 group-hover:rotate-1"
          />
        </div>
        <div className="relative flex flex-col p-7">
          <p className="text-xs uppercase tracking-[0.28em] text-white/42">{product.category}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-normal">{product.name}</h2>
          <p className="mt-4 leading-7 text-white/58">{product.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.capabilities.map((capability) => (
              <span
                key={capability}
                className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/62"
              >
                {capability}
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 pt-8">
            <span className="text-2xl font-semibold">${product.price.toLocaleString()}</span>
            <button
              onClick={() => setPage('match')}
              className="magnetic group/btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition hover:shadow-glow"
            >
              Match Me
              <ChevronRight className="size-4 transition group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </RevealCard>
  );
}

function AIMatchPage() {
  const [answers, setAnswers] = useState<Answers>(defaultAnswers);
  const [showResult, setShowResult] = useState(true);
  const result = useMemo(() => recommendProduct(answers), [answers]);

  const toggleGoal = (goal: string) => {
    setShowResult(false);
    setAnswers((current) => ({
      ...current,
      goals: current.goals.includes(goal)
        ? current.goals.filter((item) => item !== goal)
        : [...current.goals, goal],
    }));
    window.setTimeout(() => setShowResult(true), 180);
  };

  const update = (key: keyof Answers, value: string) => {
    setShowResult(false);
    setAnswers((current) => ({ ...current, [key]: value }));
    window.setTimeout(() => setShowResult(true), 180);
  };

  return (
    <PageShell
      eyebrow="AI Recommendation System"
      title="Find the AETHER device matched to your life."
      description="The matching model evaluates occupation, budget, goals, and usage scenarios to recommend the highest-fit product."
    >
      <div className="grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
        <RevealCard className="p-6 sm:p-8">
          <FormGroup label="Occupation">
            <Segmented
              options={['Student', 'Creator', 'Researcher', 'Executive']}
              value={answers.occupation}
              onChange={(value) => update('occupation', value)}
            />
          </FormGroup>
          <FormGroup label="Budget">
            <Segmented
              options={['Under $1,000', '$1,000 - $1,500', '$1,500+']}
              value={answers.budget}
              onChange={(value) => update('budget', value)}
            />
          </FormGroup>
          <FormGroup label="Goals">
            <div className="grid grid-cols-2 gap-3">
              {['Learning', 'Focus', 'Creativity', 'Mobility', 'Productivity', 'Immersion'].map((goal) => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`flex min-h-12 items-center justify-between rounded-2xl border px-4 text-sm transition ${
                    answers.goals.includes(goal)
                      ? 'border-aether-cyan/50 bg-aether-cyan/12 text-white'
                      : 'border-white/10 bg-white/6 text-white/58 hover:text-white'
                  }`}
                >
                  {goal}
                  {answers.goals.includes(goal) && <Check className="size-4 text-aether-cyan" />}
                </button>
              ))}
            </div>
          </FormGroup>
          <FormGroup label="Usage Scenarios">
            <Segmented
              options={['Daily study and productivity', 'Travel and meetings', 'Creative spatial work', 'Deep focus sessions']}
              value={answers.scenario}
              onChange={(value) => update('scenario', value)}
            />
          </FormGroup>
        </RevealCard>

        <RevealCard className={`overflow-hidden p-0 transition duration-500 ${showResult ? 'opacity-100' : 'opacity-40'}`}>
          <div className="grid lg:grid-cols-[.92fr_1.08fr]">
            <div className="relative min-h-[340px] bg-white/[0.025] p-8">
              <div
                className="absolute inset-8 rounded-full opacity-30 blur-3xl"
                style={{ backgroundColor: result.product.accent }}
              />
              <img
                src={result.product.image}
                alt={result.product.name}
                className="relative mx-auto mt-4 w-full max-w-[320px] rounded-[1.6rem] object-cover shadow-2xl"
              />
            </div>
            <div className="p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-aether-cyan">Recommended Product</p>
              <h2 className="mt-4 text-4xl font-semibold">{result.product.name}</h2>
              <p className="mt-2 text-white/48">{result.product.category}</p>
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-white/62">Compatibility Score</span>
                  <span className="font-semibold text-aether-cyan">{result.score}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-aether-cyan to-aether-violet transition-all duration-700"
                    style={{ width: `${result.score}%` }}
                  />
                </div>
              </div>
              <p className="mt-7 leading-8 text-white/66">{result.reason}</p>
              <div className="mt-7 grid gap-3">
                {result.signals.map((signal) => (
                  <div key={signal.label}>
                    <div className="mb-2 flex justify-between text-xs text-white/44">
                      <span>{signal.label}</span>
                      <span>{signal.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-white/70 transition-all duration-700"
                        style={{ width: `${signal.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealCard>
      </div>
    </PageShell>
  );
}

function DashboardPage() {
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales Growth',
        data: revenueData,
        borderColor: '#7DD3FC',
        backgroundColor: 'rgba(125, 211, 252, 0.16)',
        tension: 0.42,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: '#EAF8FF',
      },
    ],
  };

  const radarData = {
    labels: ['Discovery', 'Trust', 'Fit', 'Price', 'Retention', 'Referral'],
    datasets: [
      {
        label: 'AETHER Intelligence',
        data: [92, 88, 94, 79, 86, 81],
        borderColor: '#A78BFA',
        backgroundColor: 'rgba(167, 139, 250, 0.18)',
        pointBackgroundColor: '#7DD3FC',
      },
      {
        label: 'Baseline Retail',
        data: [64, 59, 61, 73, 52, 48],
        borderColor: 'rgba(255,255,255,.36)',
        backgroundColor: 'rgba(255,255,255,.06)',
        pointBackgroundColor: 'rgba(255,255,255,.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1100 },
    plugins: {
      legend: { labels: { color: 'rgba(255,255,255,.68)' } },
      tooltip: {
        backgroundColor: 'rgba(10,10,10,.9)',
        borderColor: 'rgba(255,255,255,.12)',
        borderWidth: 1,
      },
    },
    scales: {
      x: { ticks: { color: 'rgba(255,255,255,.48)' }, grid: { color: 'rgba(255,255,255,.06)' } },
      y: { ticks: { color: 'rgba(255,255,255,.48)' }, grid: { color: 'rgba(255,255,255,.06)' } },
    },
  };

  return (
    <PageShell
      eyebrow="Commerce Analytics"
      title="Real-time intelligence for premium digital commerce."
      description="The AETHER dashboard models sales growth, retention, conversion, and recommendation performance."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {commerceMetrics.map((metric) => (
          <RevealCard key={metric.label} className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/50">{metric.label}</span>
              <span
                className={`grid size-10 place-items-center rounded-2xl ${
                  metric.tone === 'cyan' ? 'bg-aether-cyan/12 text-aether-cyan' : 'bg-aether-violet/12 text-aether-violet'
                }`}
              >
                <LineChart className="size-5" />
              </span>
            </div>
            <p className="mt-7 text-4xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-sm text-aether-cyan">{metric.trend} vs last quarter</p>
          </RevealCard>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
        <RevealCard className="min-h-[430px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Sales Growth</h2>
              <p className="mt-1 text-sm text-white/48">Monthly marketplace revenue index</p>
            </div>
            <Activity className="size-5 text-aether-cyan" />
          </div>
          <div className="h-[330px]">
            <Line data={lineData} options={chartOptions} />
          </div>
        </RevealCard>

        <RevealCard className="min-h-[430px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Recommendation Accuracy</h2>
              <p className="mt-1 text-sm text-white/48">Model impact across the customer journey</p>
            </div>
            <Gauge className="size-5 text-aether-violet" />
          </div>
          <div className="h-[330px]">
            <Radar
              data={radarData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 1100 },
                plugins: { legend: { labels: { color: 'rgba(255,255,255,.68)' } } },
                scales: {
                  r: {
                    angleLines: { color: 'rgba(255,255,255,.08)' },
                    grid: { color: 'rgba(255,255,255,.08)' },
                    pointLabels: { color: 'rgba(255,255,255,.62)' },
                    ticks: { color: 'rgba(255,255,255,.38)', backdropColor: 'transparent' },
                  },
                },
              }}
            />
          </div>
        </RevealCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {[
          ['User Retention', retentionData[retentionData.length - 1], 'Members returning after AI-guided onboarding.'],
          ['Conversion Rate', 14.7, 'Visitors purchasing after personalized product matching.'],
          ['Recommendation Accuracy', 94.1, 'Recommendation acceptance across commerce journeys.'],
        ].map(([label, value, text]) => (
          <RevealCard key={label} className="p-6">
            <h3 className="text-xl font-semibold">{label}</h3>
            <p className="mt-3 text-sm leading-6 text-white/50">{text}</p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-aether-cyan to-aether-violet"
                style={{ width: `${Number(value)}%` }}
              />
            </div>
          </RevealCard>
        ))}
      </div>
    </PageShell>
  );
}

function AboutPage({ setPage }: { setPage: (page: Page) => void }) {
  const sections = [
    {
      title: 'Our Mission',
      text: 'AETHER exists to make intelligence feel personal, calm, and useful. We build commerce around human potential, not endless browsing.',
      icon: Target,
    },
    {
      title: 'Future Intelligence',
      text: 'Our devices understand context, adapt to routines, and translate digital signals into better learning, focus, creativity, and decisions.',
      icon: BrainCircuit,
    },
    {
      title: 'Innovation Philosophy',
      text: 'Premium design is not surface decoration. It is the removal of friction until product, interface, and intelligence feel inevitable.',
      icon: Zap,
    },
    {
      title: 'Technology Vision',
      text: 'We imagine retail systems where every product recommendation is explainable, every interaction is measurable, and every device gets better over time.',
      icon: ShieldCheck,
    },
  ];

  return (
    <PageShell
      eyebrow="Brand Story"
      title="A technology company for the next intelligence layer."
      description="AETHER blends premium device design, AI systems, and digital commerce infrastructure into one future-facing brand."
    >
      <div className="grid gap-6">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <RevealCard
              key={section.title}
              className={`grid gap-8 p-7 sm:p-10 lg:grid-cols-[.4fr_.6fr] ${
                index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <div className="flex min-h-64 items-end rounded-[1.6rem] border border-white/10 bg-radial-grid bg-[size:100%_100%,52px_52px,52px_52px] p-6">
                <Icon className="size-14 text-aether-cyan" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-sm text-aether-violet">0{index + 1}</span>
                <h2 className="mt-5 text-4xl font-semibold sm:text-6xl">{section.title}</h2>
                <p className="mt-6 max-w-3xl text-lg leading-9 text-white/62">{section.text}</p>
              </div>
            </RevealCard>
          );
        })}
      </div>
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 text-center backdrop-blur-2xl">
        <h2 className="text-3xl font-semibold">Build the marketplace around the person.</h2>
        <button
          onClick={() => setPage('products')}
          className="magnetic mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black"
        >
          Explore AETHER
          <ArrowRight className="size-4" />
        </button>
      </div>
    </PageShell>
  );
}

function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="relative z-10 px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-12 max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/58 backdrop-blur-xl">
            <Sparkles className="size-3 text-aether-cyan" />
            {eyebrow}
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-normal sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/58">{description}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function RevealCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass reveal transition duration-500 hover:-translate-y-1 hover:border-white/20 ${className}`}>{children}</div>;
}

function FormGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-8 last:mb-0">
      <label className="mb-4 block text-sm uppercase tracking-[0.22em] text-white/48">{label}</label>
      {children}
    </div>
  );
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-sm transition ${
            option === value
              ? 'border-aether-violet/60 bg-aether-violet/14 text-white'
              : 'border-white/10 bg-white/6 text-white/58 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function recommendProduct(answers: Answers) {
  const scores = products.map((product) => {
    let score = 58;
    const occupation = answers.occupation.toLowerCase();
    const scenario = answers.scenario.toLowerCase();
    const goals = answers.goals.map((goal) => goal.toLowerCase());

    if (product.bestFor.includes(occupation)) score += 13;
    if (answers.budget === 'Under $1,000' && product.price < 1000) score += 10;
    if (answers.budget === '$1,000 - $1,500' && product.price >= 1000 && product.price <= 1500) score += 10;
    if (answers.budget === '$1,500+' && product.price > 1500) score += 10;
    if (product.id === 'core' && (goals.includes('learning') || goals.includes('productivity'))) score += 12;
    if (product.id === 'flow' && (goals.includes('focus') || scenario.includes('focus'))) score += 14;
    if (product.id === 'vision' && (goals.includes('immersion') || scenario.includes('spatial'))) score += 14;
    if (product.id === 'link' && (goals.includes('mobility') || scenario.includes('travel'))) score += 14;
    if (product.id === 'vision' && answers.occupation === 'Creator') score += 8;
    if (product.id === 'core' && answers.occupation === 'Executive') score += 8;
    return { product, score: Math.min(98, score) };
  });

  const winner = scores.sort((a, b) => b.score - a.score)[0];
  return {
    product: winner.product,
    score: winner.score,
    reason: `${winner.product.name} is the strongest fit because it aligns with your ${answers.occupation.toLowerCase()} workflow, ${answers.budget.toLowerCase()} budget range, and goals around ${answers.goals.join(', ').toLowerCase()}.`,
    signals: [
      { label: 'Lifestyle Fit', value: Math.min(99, winner.score + 1) },
      { label: 'Budget Fit', value: answers.budget === 'Under $1,000' && winner.product.price > 1000 ? 72 : 91 },
      { label: 'Goal Alignment', value: Math.min(97, winner.score + 4) },
      { label: 'Commerce Confidence', value: Math.min(96, winner.score - 1) },
    ],
  };
}

export default App;
