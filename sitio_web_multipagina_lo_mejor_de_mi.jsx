import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Star,
  Briefcase,
  ImageIcon,
  PenSquare,
  Info,
  Mail,
  Moon,
  SunMedium,
  Search,
  Filter,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Phone,
  Code2,
  Rocket
} from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");
const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25 }
};

function Button({ variant = "default", size = "md", className = "", ...props }) {
  const base = "inline-flex items-center gap-2 justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white",
    outline: "border border-slate-300 dark:border-slate-700 hover:bg-slate-100/60 dark:hover:bg-slate-800/60",
    ghost: "hover:bg-slate-100 dark:hover:bg-slate-800"
  };
  const sizes = { md: "h-10 px-4", sm: "h-8 px-3 text-sm", icon: "h-10 w-10 p-0" };
  return <button className={cx(base, variants[variant] || variants.default, sizes[size] || sizes.md, className)} {...props} />;
}
function Card({ className = "", ...props }) {
  return <div className={cx("border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl shadow-sm", className)} {...props} />;
}
function CardHeader({ className = "", ...props }) {
  return <div className={cx("p-4 border-b border-slate-200 dark:border-slate-800", className)} {...props} />;
}
function CardTitle({ className = "", ...props }) {
  return <div className={cx("text-lg font-semibold", className)} {...props} />;
}
function CardContent({ className = "", ...props }) {
  return <div className={cx("p-4", className)} {...props} />;
}
function Input({ className = "", ...props }) {
  return <input className={cx("w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40", className)} {...props} />;
}
function Textarea({ className = "", ...props }) {
  return <textarea className={cx("w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40", className)} {...props} />;
}
function Badge({ className = "", variant, ...props }) {
  const styles = variant === "secondary" ? "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100" : "bg-blue-600 text-white";
  return <span className={cx("inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full", styles, className)} {...props} />;
}

function useHashRoute(defaultPath = "/") {
  const [path, setPath] = useState(() => window.location.hash.replace("#", "") || defaultPath);
  useEffect(() => {
    const onHash = () => setPath(window.location.hash.replace("#", "") || defaultPath);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [defaultPath]);
  return { path };
}

const projectsSeed = [
  { id: "p1", title: "Dashboards de Datos", description: "Colección de paneles interactivos hechos con React y Recharts.", tags: ["react", "dataviz", "ui"], link: "https://example.com/dashboard" },
  { id: "p2", title: "Micro-servicio API", description: "API limpia y documentada con autenticación JWT.", tags: ["backend", "node", "api"], link: "https://example.com/api" },
  { id: "p3", title: "Landing de Producto", description: "Página rápida, accesible y con SEO listo.", tags: ["frontend", "landing", "performance"], link: "https://example.com/landing" },
  { id: "p4", title: "App de Notas Offline", description: "Notas con IndexedDB y sincronización diferida.", tags: ["pwa", "offline", "indexeddb"], link: "https://example.com/notes" }
];

const blogPostsSeed = [
  { id: "b1", title: "Cómo diseño UIs que se sienten vivas", excerpt: "Animaciones sutiles, jerarquía tipográfica y micro-interacciones que importan.", content: "Las micro-interacciones guían al usuario sin distraer. Uso motion para dar contexto y sistema de diseño para consistencia.", tags: ["diseño", "ui", "motion"], date: "2025-05-10" },
  { id: "b2", title: "Trucos de rendimiento en React que realmente importan", excerpt: "Memoización estratégica y división de código sin romper DX.", content: "Evita optimizar prematuramente. Identifica renders costosos con el profiler y usa React.lazy donde tiene sentido.", tags: ["react", "rendimiento"], date: "2025-04-18" },
  { id: "b3", title: "Accesibilidad como superpoder", excerpt: "Construir inclusivo abre tu producto a más usuarios y contextos.", content: "Colores con contraste AA, focus visibles, y semántica correcta mejoran UX para todos.", tags: ["a11y", "web"], date: "2025-02-01" }
];

const gallerySeed = Array.from({ length: 9 }).map((_, i) => ({
  id: `g${i + 1}`,
  title: `Composición ${i + 1}`,
  src: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>
      <defs>
        <linearGradient id='grad' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='hsl(${(i * 35) % 360}, 90%, 60%)' />
          <stop offset='100%' stop-color='hsl(${(i * 35 + 120) % 360}, 90%, 50%)' />
        </linearGradient>
      </defs>
      <rect width='100%' height='100%' fill='url(#grad)' />
      <circle cx='200' cy='150' r='80' fill='rgba(255,255,255,0.2)'/>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Inter, system-ui' font-size='28' fill='white'>Arte ${i + 1}</text>
    </svg>`)}"
}));

function Shell({ children, currentPath, theme, toggleTheme }) {
  const nav = [
    { to: "/", label: "Inicio", icon: Home },
    { to: "/portfolio", label: "Portafolio", icon: Briefcase },
    { to: "/blog", label: "Blog", icon: PenSquare },
    { to: "/galeria", label: "Galería", icon: ImageIcon },
    { to: "/sobre-mi", label: "Sobre mí", icon: Info },
    { to: "/contacto", label: "Contacto", icon: Mail }
  ];
  return (
    <div className={cx("min-h-screen w-full bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100", "transition-colors")} style={{ fontFamily: "Inter, ui-sans-serif, system-ui" }}>
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 border-b border-slate-200/60 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <a href="#/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow">
              <Rocket className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg leading-none">Lo mejor de mí</span>
          </a>
          <nav className="ml-auto hidden md:flex items-center gap-1">
            {nav.map(({ to, label, icon: Icon }) => (
              <a key={to} href={`#${to}`} className={cx("px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800", currentPath === to && "bg-slate-200/70 dark:bg-slate-700")}> 
                <span className="inline-flex items-center gap-2"><Icon className="h-4 w-4" />{label}</span>
              </a>
            ))}
          </nav>
          <div className="ml-2 flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-xl" onClick={toggleTheme} aria-label="Cambiar tema">
              {theme === "dark" ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-10">{children}</main>
      <footer className="border-t border-slate-200/60 dark:border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
          <div>
            <p className="font-semibold">Hecho con ❤️, React y un toque de magia.</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">SPA con enrutamiento por hash, animaciones sutiles y componentes reutilizables.</p>
          </div>
          <div className="flex md:justify-end items-center gap-3">
            <a className="inline-flex items-center gap-2 hover:underline" href="#/contacto"><Mail className="h-4 w-4"/>Contacto</a>
            <span className="text-slate-400">|</span>
            <a className="inline-flex items-center gap-2 hover:underline" href="https://github.com" target="_blank" rel="noreferrer"><Github className="h-4 w-4"/>GitHub</a>
            <a className="inline-flex items-center gap-2 hover:underline" href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4"/>LinkedIn</a>
            <a className="inline-flex items-center gap-2 hover:underline" href="https://twitter.com" target="_blank" rel="noreferrer"><Twitter className="h-4 w-4"/>X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Inicio() {
  return (
    <motion.section {...pageVariants} className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="space-y-5">
        <Badge className="rounded-full px-3 py-1">Bienvenido/a</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">Construyo experiencias web <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">rápidas</span>, <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-fuchsia-600">bellas</span> y <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600">accesibles</span>.</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">Este sitio de una sola página simula múltiples páginas reales con un router ligero. Explora el portafolio, lee el blog, mira la galería o escríbeme.</p>
        <div className="flex flex-wrap gap-3">
          <a href="#/portfolio"><Button className="rounded-2xl"><Briefcase className="h-4 w-4 mr-2"/>Ver Portafolio</Button></a>
          <a href="#/contacto"><Button variant="outline" className="rounded-2xl"><Mail className="h-4 w-4 mr-2"/>Hablemos</Button></a>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-6">
          {[{n:"+30", t:"Proyectos"},{n:"~99%", t:"Core Web Vitals"},{n:"A+", t:"Accesibilidad"}].map((m) => (
            <Card key={m.t} className="rounded-2xl">
              <CardContent className="p-4">
                <div className="text-2xl font-extrabold">{m.n}</div>
                <div className="text-sm text-slate-500">{m.t}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }} className="relative">
        <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-fuchsia-600 p-[3px] shadow-xl">
          <div className="w-full h-full rounded-3xl bg-white dark:bg-slate-950 grid place-items-center">
            <div className="text-center p-8">
              <Code2 className="w-12 h-12 mx-auto mb-3"/>
              <p className="text-xl font-semibold">Interacciones suaves, código limpio y foco en detalle.</p>
              <p className="text-slate-600 dark:text-slate-400">Explora las "páginas" desde el menú superior.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}

function Portafolio() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("todos");
  const tags = useMemo(() => ["todos", ...Array.from(new Set(projectsSeed.flatMap(p => p.tags)))], []);
  const filtered = useMemo(() => projectsSeed.filter(p => (tag === "todos" || p.tags.includes(tag)) && p.title.toLowerCase().includes(query.toLowerCase())), [query, tag]);
  return (
    <motion.section {...pageVariants}>
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-3xl font-bold flex items-center gap-2"><Briefcase className="h-6 w-6"/> Proyectos</h2>
        <Badge className="rounded-full">{filtered.length}</Badge>
      </div>
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
          <Input className="pl-9 rounded-xl" placeholder="Buscar proyecto..." value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4"/>
          {tags.map(t => (
            <Button key={t} size="sm" variant={t===tag?"default":"outline"} className="rounded-full" onClick={()=>setTag(t)}>{t}</Button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <Card key={p.id} className="rounded-2xl hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-slate-600 dark:text-slate-300">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(t => <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>)}
              </div>
              <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline">
                <ExternalLink className="h-4 w-4"/> Ver demo
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.section>
  );
}

function Blog() {
  const [q, setQ] = useState("");
  const posts = useMemo(() => blogPostsSeed
    .filter(b => b.title.toLowerCase().includes(q.toLowerCase()) || b.tags.some(t => t.toLowerCase().includes(q.toLowerCase())))
    .sort((a,b)=> new Date(b.date) - new Date(a.date)), [q]);
  return (
    <motion.section {...pageVariants}>
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-3xl font-bold flex items-center gap-2"><PenSquare className="h-6 w-6"/> Blog</h2>
        <Badge className="rounded-full">{posts.length}</Badge>
      </div>
      <div className="max-w-md mb-6 relative">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <Input className="pl-9 rounded-xl" placeholder="Buscar por título o tag..." value={q} onChange={(e)=>setQ(e.target.value)} />
      </div>
      <div className="grid gap-6">
        {posts.map(p => (
          <Card key={p.id} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-slate-500">{new Date(p.date).toLocaleDateString()}</div>
              <p className="text-slate-700 dark:text-slate-300">{p.excerpt}</p>
              <details className="group">
                <summary className="cursor-pointer select-none inline-flex items-center gap-2 text-sm text-blue-600 hover:underline">Leer más</summary>
                <p className="mt-2 text-slate-700 dark:text-slate-300">{p.content}</p>
              </details>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.tags.map(t => <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.section>
  );
}

function Galeria() {
  const [active, setActive] = useState(null);
  return (
    <motion.section {...pageVariants}>
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-3xl font-bold flex items-center gap-2"><ImageIcon className="h-6 w-6"/> Galería</h2>
        <Badge className="rounded-full">{gallerySeed.length}</Badge>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {gallerySeed.map(img => (
          <button key={img.id} onClick={()=>setActive(img)} className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <img src={img.src} alt={img.title} className="w-full h-48 object-cover"/>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
            <div className="absolute bottom-2 left-2 text-white text-sm font-medium drop-shadow">{img.title}</div>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm grid place-items-center p-6 z-[60]" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <motion.div initial={{scale:0.96, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.96, opacity:0}} className="bg-white dark:bg-slate-950 rounded-3xl max-w-3xl w-full overflow-hidden">
              <div className="p-3 flex justify-between items-center border-b border-slate-200 dark:border-slate-800">
                <div className="font-semibold">{active.title}</div>
                <Button variant="ghost" onClick={()=>setActive(null)} className="rounded-xl">Cerrar</Button>
              </div>
              <img src={active.src} alt={active.title} className="w-full"/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function SobreMi() {
  const skills = ["React", "TypeScript", "Tailwind", "Node", "Arquitectura", "A11y", "CI/CD", "Testing"];
  return (
    <motion.section {...pageVariants} className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-3xl font-bold flex items-center gap-2"><Info className="h-6 w-6"/> Sobre mí</h2>
        <Badge className="rounded-full">Perfil</Badge>
      </div>
      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-3">
          <p>Soy un constructor de productos digitales con cariño por los detalles. Me mueven la claridad, la accesibilidad y la velocidad. Creo en experiencias que respetan el tiempo de las personas.</p>
          <p>Me gusta traducir problemas ambiguos en soluciones simples, escalables y encantadoras.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {skills.map(s => <Badge key={s} variant="secondary" className="rounded-full">{s}</Badge>)}
          </div>
        </CardContent>
      </Card>
    </motion.section>
  );
}

function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [savedUrl, setSavedUrl] = useState("");
  const valid = form.nombre && /.+@.+/.test(form.email) && form.mensaje.length > 5;
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, fecha: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    setSavedUrl(url);
  };
  return (
    <motion.section {...pageVariants} className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold flex items-center gap-2"><Mail className="h-6 w-6"/> Contacto</h2>
        <p className="text-slate-600 dark:text-slate-300">¿Tienes una idea? Con gusto la llevo a producción. Completa el formulario y te responderé.</p>
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Nombre</label>
                <Input className="mt-1 rounded-xl" value={form.nombre} onChange={(e)=>setForm(f=>({...f, nombre: e.target.value}))} required />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input type="email" className="mt-1 rounded-xl" value={form.email} onChange={(e)=>setForm(f=>({...f, email: e.target.value}))} required />
              </div>
              <div>
                <label className="text-sm font-medium">Mensaje</label>
                <Textarea className="mt-1 rounded-xl" rows={5} value={form.mensaje} onChange={(e)=>setForm(f=>({...f, mensaje: e.target.value}))} required />
              </div>
              <div className="flex items-center gap-3">
                <Button type="submit" disabled={!valid} className="rounded-2xl">Enviar</Button>
                <a href="tel:+573001112233" className="inline-flex items-center gap-2 text-sm"><Phone className="h-4 w-4"/> +57 300 111 2233</a>
              </div>
              {savedUrl && (
                <div className="pt-3 text-sm">✅ Mensaje preparado. Puedes <a className="underline" href={savedUrl} download={`mensaje-${Date.now()}.json`}>descargar el comprobante</a>.</div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Disponibilidad & tiempos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>Respuestas usuales en 24–48h hábiles. Proyectos a medida con entregables semanales.</p>
            <p>Trabajo con contratos claros, demos frecuentes y métricas de éxito compartidas.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Lo que ofrezco</CardTitle>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            {["Diseño a código", "Sistemas de diseño", "PWAs", "APIs con Node", "A11y & QA", "Despliegue CI/CD"].map(v => (
              <div key={v} className="flex items-center gap-2"><Star className="h-4 w-4"/> {v}</div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
}

export default function App() {
  const { path } = useHashRoute("/");
  const [theme, setTheme] = useState(() => (typeof window !== "undefined" && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light"));
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);
  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  const Page = useMemo(() => {
    switch (path) {
      case "/": return <Inicio/>;
      case "/portfolio": return <Portafolio/>;
      case "/blog": return <Blog/>;
      case "/galeria": return <Galeria/>;
      case "/sobre-mi": return <SobreMi/>;
      case "/contacto": return <Contacto/>;
      default: return (
        <motion.section {...pageVariants} className="text-center py-20 space-y-4">
          <h2 className="text-3xl font-bold">404</h2>
          <p>No encontré esa ruta. ¿Quizá querías ir al inicio?</p>
          <a href="#/"><Button className="rounded-2xl">Volver al inicio</Button></a>
        </motion.section>
      );
    }
  }, [path]);
  return (
    <Shell currentPath={path} theme={theme} toggleTheme={toggleTheme}>
      <AnimatePresence mode="wait">
        <motion.div key={path} initial="initial" animate="animate" exit="exit" variants={pageVariants}>
          {Page}
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}
