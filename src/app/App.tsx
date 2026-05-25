import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check, BookOpen, Users, Award, Zap } from "lucide-react";

type Screen = "login" | "register" | "onboard-1" | "onboard-2" | "onboard-3" | "dashboard";

const GOALS = [
  { id: "career", label: "Mudar de carreira", icon: "🚀" },
  { id: "skill", label: "Aprender nova habilidade", icon: "🧠" },
  { id: "freelance", label: "Trabalhar como freelancer", icon: "💼" },
  { id: "business", label: "Empreender", icon: "📈" },
  { id: "personal", label: "Desenvolvimento pessoal", icon: "✨" },
  { id: "academic", label: "Complementar formação", icon: "🎓" },
];

const AREAS = [
  "Design", "Programação", "Marketing", "Negócios", "Fotografia",
  "Música", "Idiomas", "Finanças", "UX/UI", "Data Science",
];

const EXPERIENCE = [
  { id: "beginner", label: "Iniciante", desc: "Estou começando do zero" },
  { id: "intermediate", label: "Intermediário", desc: "Tenho alguma experiência" },
  { id: "advanced", label: "Avançado", desc: "Quero aprofundar meu conhecimento" },
];

const COURSES = [
  { title: "UI Design Fundamentals", category: "Design", duration: "12h", students: "4.2k", progress: 68, image: "photo-1561070791-2526d30994b5" },
  { title: "React do Zero ao Avançado", category: "Programação", duration: "28h", students: "8.1k", progress: 32, image: "photo-1555066931-4365d14bab8c" },
  { title: "Marketing Digital Completo", category: "Marketing", duration: "18h", students: "6.5k", progress: 0, image: "photo-1460925895917-afdab827c52f" },
];

const STATS = [
  { icon: BookOpen, value: "1.200+", label: "Cursos disponíveis" },
  { icon: Users, value: "180k", label: "Alunos ativos" },
  { icon: Award, value: "94%", label: "Taxa de conclusão" },
  { icon: Zap, value: "4.8★", label: "Avaliação média" },
];

function InputField({
  label, type = "text", placeholder, value, onChange, suffix
}: {
  label: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; suffix?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground/70 tracking-wide uppercase" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.08em" }}>
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>
        )}
      </div>
    </div>
  );
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full transition-all duration-500"
          style={{ background: i < step ? "#c4622d" : "rgba(26,26,24,0.12)" }}
        />
      ))}
    </div>
  );
}

function SidePanel() {
  return (
    <div
      className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
      style={{ background: "#1a1a18", minHeight: "100vh" }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=1200&fit=crop&auto=format')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-16">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#c4622d" }}>
            <BookOpen size={16} className="text-white" />
          </div>
          <span className="text-white font-semibold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kora</span>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Aprenda no seu ritmo, evolua de verdade.
          </h2>
          <p className="text-white/60 text-base leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Mais de 1.200 cursos criados por especialistas. Aprenda design, programação, negócios e muito mais.
          </p>
        </div>
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-4">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(8px)" }}>
            <Icon size={18} className="mb-2" style={{ color: "#c4622d" }} />
            <div className="text-white font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</div>
            <div className="text-white/50 text-xs mt-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [showPass, setShowPass] = useState(false);

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ name: "", email: "", password: "" });
  const [onboard, setOnboard] = useState({
    goals: [] as string[],
    areas: [] as string[],
    experience: "",
    weeklyHours: "5",
    birthYear: "",
    profession: "",
  });

  const toggleGoal = (id: string) => {
    setOnboard(o => ({
      ...o,
      goals: o.goals.includes(id) ? o.goals.filter(g => g !== id) : [...o.goals, id],
    }));
  };

  const toggleArea = (area: string) => {
    setOnboard(o => ({
      ...o,
      areas: o.areas.includes(area) ? o.areas.filter(a => a !== area) : [...o.areas, area],
    }));
  };

  const slides: Screen[] = ["login", "register", "onboard-1", "onboard-2", "onboard-3", "dashboard"];
  const getStep = () => {
    const onboardScreens = ["onboard-1", "onboard-2", "onboard-3"];
    return onboardScreens.indexOf(screen) + 1;
  };

  const pageVariants = {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -24 },
  };

  const renderRight = () => {
    if (screen === "dashboard") return null;

    if (screen === "login") {
      return (
        <motion.div key="login" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
          <p className="text-sm text-muted-foreground mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Não tem uma conta?{" "}
            <button onClick={() => setScreen("register")} className="font-medium underline underline-offset-2 text-foreground hover:text-accent transition-colors">
              Cadastre-se grátis
            </button>
          </p>
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Bem-vindo de volta.
          </h1>
          <p className="text-muted-foreground mb-10" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Continue de onde parou.
          </p>
          <div className="flex flex-col gap-5">
            <InputField label="Email" placeholder="seu@email.com" value={loginData.email} onChange={v => setLoginData(d => ({ ...d, email: v }))} />
            <InputField
              label="Senha" type={showPass ? "text" : "password"} placeholder="••••••••"
              value={loginData.password} onChange={v => setLoginData(d => ({ ...d, password: v }))}
              suffix={
                <button onClick={() => setShowPass(s => !s)} className="text-muted-foreground hover:text-foreground transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <div className="flex justify-end">
              <button className="text-sm text-muted-foreground hover:text-accent transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Esqueci minha senha
              </button>
            </div>
            <button
              onClick={() => setScreen("dashboard")}
              className="mt-2 flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{ background: "#1a1a18", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Entrar <ArrowRight size={16} />
            </button>
          </div>
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-center text-xs text-muted-foreground mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>ou continue com</p>
            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg border border-border bg-white hover:bg-secondary transition-colors text-sm font-medium text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 6.294C4.672 4.169 6.656 3.58 9 3.58z"/></svg>
              Google
            </button>
          </div>
        </motion.div>
      );
    }

    if (screen === "register") {
      return (
        <motion.div key="register" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
          <p className="text-sm text-muted-foreground mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Já tem conta?{" "}
            <button onClick={() => setScreen("login")} className="font-medium underline underline-offset-2 text-foreground hover:text-accent transition-colors">
              Fazer login
            </button>
          </p>
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Crie sua conta.
          </h1>
          <p className="text-muted-foreground mb-10" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            É grátis. Sem cartão de crédito.
          </p>
          <div className="flex flex-col gap-5">
            <InputField label="Nome completo" placeholder="Ana Souza" value={regData.name} onChange={v => setRegData(d => ({ ...d, name: v }))} />
            <InputField label="Email" placeholder="seu@email.com" value={regData.email} onChange={v => setRegData(d => ({ ...d, email: v }))} />
            <InputField
              label="Senha" type={showPass ? "text" : "password"} placeholder="Mínimo 8 caracteres"
              value={regData.password} onChange={v => setRegData(d => ({ ...d, password: v }))}
              suffix={
                <button onClick={() => setShowPass(s => !s)} className="text-muted-foreground hover:text-foreground transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <button
              onClick={() => setScreen("onboard-1")}
              className="mt-2 flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{ background: "#c4622d", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Criar conta <ArrowRight size={16} />
            </button>
          </div>
          <p className="mt-6 text-xs text-center text-muted-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Ao criar conta você concorda com os{" "}
            <span className="underline cursor-pointer hover:text-foreground transition-colors">Termos de Uso</span>{" "}e a{" "}
            <span className="underline cursor-pointer hover:text-foreground transition-colors">Política de Privacidade</span>.
          </p>
        </motion.div>
      );
    }

    if (screen === "onboard-1") {
      return (
        <motion.div key="onboard-1" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
          <ProgressBar step={1} total={3} />
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Qual é seu objetivo?
          </h1>
          <p className="text-muted-foreground mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Selecione quantos quiser. Isso nos ajuda a personalizar sua experiência.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-10">
            {GOALS.map(goal => {
              const selected = onboard.goals.includes(goal.id);
              return (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className="relative flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-200 hover:border-accent/50 group"
                  style={{
                    border: selected ? "1.5px solid #c4622d" : "1.5px solid rgba(26,26,24,0.1)",
                    background: selected ? "rgba(196,98,45,0.06)" : "#ffffff",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <span className="text-xl">{goal.icon}</span>
                  <span className="text-sm font-medium text-foreground leading-tight">{goal.label}</span>
                  {selected && (
                    <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: "#c4622d" }}>
                      <Check size={10} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setScreen("onboard-2")}
            disabled={onboard.goals.length === 0}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "#1a1a18", color: "#fafaf8", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Continuar <ArrowRight size={16} />
          </button>
        </motion.div>
      );
    }

    if (screen === "onboard-2") {
      return (
        <motion.div key="onboard-2" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
          <ProgressBar step={2} total={3} />
          <button onClick={() => setScreen("onboard-1")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <ArrowLeft size={14} /> Voltar
          </button>
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Áreas de interesse
          </h1>
          <p className="text-muted-foreground mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Escolha as áreas que você quer explorar.
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {AREAS.map(area => {
              const selected = onboard.areas.includes(area);
              return (
                <button
                  key={area}
                  onClick={() => toggleArea(area)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    border: selected ? "1.5px solid #c4622d" : "1.5px solid rgba(26,26,24,0.12)",
                    background: selected ? "#c4622d" : "#ffffff",
                    color: selected ? "#ffffff" : "#1a1a18",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {area}
                </button>
              );
            })}
          </div>
          <div className="border-t border-border pt-6 mb-6">
            <p className="text-sm font-medium text-foreground mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>Qual é sua profissão atual?</p>
            <input
              placeholder="Ex: Designer, Estudante, Desenvolvedor..."
              value={onboard.profession}
              onChange={e => setOnboard(o => ({ ...o, profession: e.target.value }))}
              className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
          <button
            onClick={() => setScreen("onboard-3")}
            disabled={onboard.areas.length === 0}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "#1a1a18", color: "#fafaf8", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Continuar <ArrowRight size={16} />
          </button>
        </motion.div>
      );
    }

    if (screen === "onboard-3") {
      return (
        <motion.div key="onboard-3" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
          <ProgressBar step={3} total={3} />
          <button onClick={() => setScreen("onboard-2")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <ArrowLeft size={14} /> Voltar
          </button>
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Seu nível de experiência
          </h1>
          <p className="text-muted-foreground mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Nas áreas que você escolheu, como se descreveria?
          </p>
          <div className="flex flex-col gap-3 mb-8">
            {EXPERIENCE.map(exp => {
              const selected = onboard.experience === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => setOnboard(o => ({ ...o, experience: exp.id }))}
                  className="flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-200"
                  style={{
                    border: selected ? "1.5px solid #c4622d" : "1.5px solid rgba(26,26,24,0.1)",
                    background: selected ? "rgba(196,98,45,0.06)" : "#ffffff",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <div>
                    <p className="font-semibold text-foreground">{exp.label}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{exp.desc}</p>
                  </div>
                  {selected && (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#c4622d" }}>
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mb-8">
            <p className="text-sm font-medium text-foreground mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Quantas horas por semana você pretende estudar?
            </p>
            <div className="flex items-center gap-4">
              <input
                type="range" min="1" max="40" value={onboard.weeklyHours}
                onChange={e => setOnboard(o => ({ ...o, weeklyHours: e.target.value }))}
                className="flex-1 accent-[#c4622d]"
              />
              <span className="w-16 text-center font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {onboard.weeklyHours}h/sem
              </span>
            </div>
          </div>
          <button
            onClick={() => setScreen("dashboard")}
            disabled={!onboard.experience}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "#c4622d", color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Começar a aprender <ArrowRight size={16} />
          </button>
        </motion.div>
      );
    }

    return null;
  };

  if (screen === "dashboard") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
        style={{ background: "#fafaf8", fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Nav */}
        <nav className="border-b border-border sticky top-0 z-40" style={{ background: "rgba(250,250,248,0.9)", backdropFilter: "blur(12px)" }}>
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#c4622d" }}>
                <BookOpen size={14} className="text-white" />
              </div>
              <span className="font-bold text-lg text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kora</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["Explorar", "Meus cursos", "Comunidade"].map(item => (
                <button key={item} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm text-white" style={{ background: "#c4622d", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {regData.name ? regData.name[0].toUpperCase() : "A"}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-12">
          {/* Hero greeting */}
          <div className="mb-12">
            <p className="text-sm text-muted-foreground mb-1" style={{ letterSpacing: "0.06em", textTransform: "uppercase", fontSize: "0.72rem" }}>
              Bem-vindo de volta
            </p>
            <h1 className="text-4xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Olá, {regData.name || "Ana"} 👋
            </h1>
            <p className="text-muted-foreground mt-2">Continue de onde parou ou descubra algo novo.</p>
          </div>

          {/* Continue watching */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Em andamento</h2>
              <button className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-1">
                Ver todos <ArrowRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COURSES.map((course, i) => (
                <div
                  key={course.title}
                  className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer"
                  style={{ boxShadow: "0 1px 3px rgba(26,26,24,0.06)" }}
                >
                  <div className="relative h-44 overflow-hidden bg-secondary">
                    <img
                      src={`https://images.unsplash.com/${course.image}?w=600&h=350&fit=crop&auto=format`}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {course.progress > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: "rgba(0,0,0,0.2)" }}>
                        <div className="h-full transition-all duration-500" style={{ width: `${course.progress}%`, background: "#c4622d" }} />
                      </div>
                    )}
                    {course.progress === 0 && (
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-semibold text-white" style={{ background: "#c4622d", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        Novo
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium mb-2" style={{ color: "#c4622d", fontFamily: "'Plus Jakarta Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {course.category}
                    </p>
                    <h3 className="font-bold text-foreground mb-3 leading-snug" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {course.title}
                    </h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{course.duration}</span>
                      <span>{course.students} alunos</span>
                    </div>
                    {course.progress > 0 && (
                      <p className="text-xs text-muted-foreground mt-3">{course.progress}% concluído</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Weekly goal */}
          <section className="mb-12">
            <div className="rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6" style={{ background: "#1a1a18" }}>
              <div>
                <p className="text-xs font-medium mb-2" style={{ color: "#c4622d", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Meta semanal
                </p>
                <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {onboard.weeklyHours}h de estudo essa semana
                </h3>
                <p className="text-white/50 text-sm">2h 20min estudadas até agora</p>
              </div>
              <div className="flex items-center gap-6">
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day, i) => (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <div
                      className="w-2 rounded-full transition-all"
                      style={{
                        height: i < 2 ? "32px" : "16px",
                        background: i < 2 ? "#c4622d" : "rgba(255,255,255,0.12)",
                      }}
                    />
                    <span className="text-xs text-white/40">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Recommended */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recomendados para você</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Figma Avançado: Protótipos Interativos", category: "Design", duration: "9h", rating: "4.9", tag: "Popular" },
                { title: "TypeScript para Desenvolvedores React", category: "Programação", duration: "15h", rating: "4.8", tag: "Novo" },
                { title: "Copywriting que Converte", category: "Marketing", duration: "7h", rating: "4.7", tag: "Destaque" },
                { title: "Excel para Análise de Dados", category: "Finanças", duration: "11h", rating: "4.6", tag: null },
              ].map(course => (
                <div
                  key={course.title}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-accent/30 hover:shadow-sm transition-all duration-200 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl" style={{ background: "#f2f0eb" }}>
                    {course.category === "Design" ? "🎨" : course.category === "Programação" ? "💻" : course.category === "Marketing" ? "📣" : "📊"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{course.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{course.duration} · ★ {course.rating}</p>
                  </div>
                  {course.tag && (
                    <span className="text-xs px-2 py-1 rounded-md font-medium flex-shrink-0" style={{ background: "rgba(196,98,45,0.1)", color: "#c4622d", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {course.tag}
                    </span>
                  )}
                  <ArrowRight size={16} className="text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                </div>
              ))}
            </div>
          </section>
        </main>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2" style={{ background: "#fafaf8" }}>
      <SidePanel />
      <div className="flex flex-col justify-center px-8 py-12 md:px-16 lg:px-20 max-w-lg mx-auto w-full lg:max-w-none">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-10 lg:hidden">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#c4622d" }}>
            <BookOpen size={14} className="text-white" />
          </div>
          <span className="font-bold text-lg text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kora</span>
        </div>

        <AnimatePresence mode="wait">
          {renderRight()}
        </AnimatePresence>
      </div>
    </div>
  );
}
