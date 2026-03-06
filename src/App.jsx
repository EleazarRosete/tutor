import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  indigo: { 50:"#eef2ff",100:"#e0e7ff",200:"#c7d2fe",400:"#818cf8",500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81" },
  teal:   { 50:"#f0fdfa",100:"#ccfbf1",400:"#2dd4bf",500:"#14b8a6",600:"#0d9488",700:"#0f766e" },
  amber:  { 50:"#fffbeb",100:"#fef3c7",400:"#fbbf24",500:"#f59e0b",600:"#d97706" },
  gray:   { 50:"#f9fafb",100:"#f3f4f6",200:"#e5e7eb",300:"#d1d5db",400:"#9ca3af",500:"#6b7280",600:"#4b5563",700:"#374151",800:"#1f2937",900:"#111827" },
};

// ─── ICONS (inline SVG) ───────────────────────────────────────────────────────
const Icon = {
  Logo: () => <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8"><circle cx="16" cy="16" r="16" fill="#4f46e5"/><path d="M8 22l8-12 8 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="16" cy="10" r="2" fill="#fbbf24"/></svg>,
  Menu: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M4 6h16M4 12h16M4 18h16"/></svg>,
  X: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  Star: ({fill="currentColor"}) => <svg viewBox="0 0 20 20" fill={fill} className="w-4 h-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>,
  Book: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>,
  Users: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"/></svg>,
  Calendar: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5"><polyline points="20 6 9 17 4 12"/></svg>,
  Clock: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Home: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Settings: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  Logout: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Edit: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  Search: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  ChevronDown: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polyline points="6 9 12 15 18 9"/></svg>,
  Award: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  Zap: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Heart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  Globe: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  Mail: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Phone: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg>,
  ArrowRight: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  User: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Bell: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>,
  AlertTriangle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const TEACHERS = [
  { id:1, name:"Dr. Sarah Chen", subject:"Mathematics", bio:"PhD from MIT. 10+ years teaching calculus, statistics, and linear algebra. Passionate about making math accessible.", rating:4.9, reviews:128, photo:"SC", color:"#4f46e5", availability:["Mon 9am","Mon 2pm","Tue 10am","Wed 3pm","Thu 11am","Fri 9am"] },
  { id:2, name:"James Okafor", subject:"Physics", bio:"Former NASA researcher turned educator. Specializes in mechanics, thermodynamics, and modern physics.", rating:4.8, reviews:94, photo:"JO", color:"#0d9488", availability:["Mon 11am","Tue 9am","Tue 3pm","Wed 1pm","Thu 2pm"] },
  { id:3, name:"Priya Sharma", subject:"Chemistry", bio:"MSc in Organic Chemistry. Expert in helping students crack competitive exams and build strong fundamentals.", rating:4.9, reviews:156, photo:"PS", color:"#d97706", availability:["Mon 10am","Tue 11am","Wed 9am","Thu 10am","Fri 2pm"] },
  { id:4, name:"Lucas Martin", subject:"Computer Science", bio:"Senior software engineer with 15 years at top tech companies. Teaches algorithms, data structures, and web development.", rating:5.0, reviews:203, photo:"LM", color:"#7c3aed", availability:["Tue 2pm","Wed 11am","Thu 9am","Fri 10am","Fri 3pm"] },
  { id:5, name:"Amara Williams", subject:"English Literature", bio:"Published author and writing coach. Specializes in essay writing, literary analysis, and creative writing.", rating:4.7, reviews:87, photo:"AW", color:"#be185d", availability:["Mon 3pm","Wed 10am","Thu 3pm","Fri 11am"] },
  { id:6, name:"David Kim", subject:"Biology", bio:"Medical school graduate passionate about life sciences. Makes complex biological concepts easy to understand.", rating:4.8, reviews:112, photo:"DK", color:"#065f46", availability:["Mon 9am","Tue 2pm","Wed 2pm","Thu 9am","Fri 1pm"] },
];

const COURSES = [
  { id:1, title:"Calculus Mastery", desc:"From limits to integration — a complete calculus journey for high school and university students.", difficulty:"Advanced", teacher:"Dr. Sarah Chen", teacherId:1, lessons:24, icon:"📐", color:"#4f46e5" },
  { id:2, title:"Physics Fundamentals", desc:"Build a strong foundation in classical and modern physics with real-world problem solving.", difficulty:"Intermediate", teacher:"James Okafor", teacherId:2, lessons:18, icon:"⚛️", color:"#0d9488" },
  { id:3, title:"Organic Chemistry", desc:"Master reaction mechanisms and synthesis strategies for academic and competitive success.", difficulty:"Advanced", teacher:"Priya Sharma", teacherId:3, lessons:20, icon:"🧪", color:"#d97706" },
  { id:4, title:"Data Structures & Algorithms", desc:"Essential CS concepts for coding interviews and software engineering excellence.", difficulty:"Intermediate", teacher:"Lucas Martin", teacherId:4, lessons:30, icon:"💻", color:"#7c3aed" },
  { id:5, title:"Academic Writing Excellence", desc:"Craft compelling essays, reports, and literary analyses with confidence and style.", difficulty:"Beginner", teacher:"Amara Williams", teacherId:5, lessons:12, icon:"✍️", color:"#be185d" },
  { id:6, title:"Cell Biology & Genetics", desc:"Explore the molecular basis of life — from DNA replication to genetic inheritance.", difficulty:"Intermediate", teacher:"David Kim", teacherId:6, lessons:16, icon:"🔬", color:"#065f46" },
];

const DIFFICULTY_COLORS = {
  Beginner: { bg:"#d1fae5", text:"#065f46" },
  Intermediate: { bg:"#dbeafe", text:"#1e40af" },
  Advanced: { bg:"#ede9fe", text:"#5b21b6" },
};

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const Badge = ({ label, difficulty }) => {
  const c = DIFFICULTY_COLORS[difficulty] || { bg:"#f3f4f6", text:"#374151" };
  return <span style={{ background:c.bg, color:c.text }} className="text-xs font-semibold px-2.5 py-1 rounded-full">{label}</span>;
};

const Avatar = ({ initials, color, size = "md" }) => {
  const sz = size === "lg" ? "w-16 h-16 text-xl" : size === "sm" ? "w-8 h-8 text-xs" : "w-12 h-12 text-sm";
  return <div className={`${sz} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0`} style={{ background: color }}>{initials}</div>;
};

const Button = ({ children, variant = "primary", onClick, disabled, className = "", size = "md", type = "button" }) => {
  const base = "inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const sz = size === "sm" ? "px-3 py-1.5 text-sm" : size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm";
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white focus:ring-indigo-500 shadow-sm hover:shadow-md",
    secondary: "bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 focus:ring-indigo-500",
    teal: "bg-teal-600 hover:bg-teal-700 text-white focus:ring-teal-500 shadow-sm",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
    ghost: "text-gray-600 hover:bg-gray-100 focus:ring-gray-300",
    amber: "bg-amber-500 hover:bg-amber-600 text-white focus:ring-amber-400 shadow-sm",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${sz} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}>
      {children}
    </button>
  );
};

const Input = ({ label, type = "text", value, onChange, placeholder, required, id }) => (
  <div className="space-y-1.5">
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500 ml-1">*</span>}</label>}
    <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none transition-colors bg-white text-gray-900 placeholder-gray-400" />
  </div>
);

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 id="modal-title" className="text-lg font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Close dialog"><Icon.X /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  const styles = { success:"bg-teal-600 text-white", error:"bg-red-600 text-white", info:"bg-indigo-600 text-white" };
  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-sm font-medium ${styles[type]} max-w-xs animate-bounce-in`} role="alert">
      {type === "success" ? <Icon.Check /> : <Icon.AlertTriangle />}
      {message}
      <button onClick={onClose} className="ml-2 opacity-80 hover:opacity-100" aria-label="Dismiss"><Icon.X /></button>
    </div>
  );
};

const Stars = ({ rating }) => (
  <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
    {[1,2,3,4,5].map(i => <Icon.Star key={i} fill={i <= Math.floor(rating) ? "#f59e0b" : "#d1d5db"} />)}
  </div>
);

// ─── APP STATE ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null); // { name, email, role }
  const [toast, setToast] = useState(null);
  const [bookings, setBookings] = useState([
    { id:1, teacherId:1, teacher:"Dr. Sarah Chen", subject:"Mathematics", date:"2026-03-10", time:"Mon 9am", status:"upcoming" },
    { id:2, teacherId:4, teacher:"Lucas Martin", subject:"Computer Science", date:"2026-03-12", time:"Wed 11am", status:"upcoming" },
  ]);
  const [teachers, setTeachers] = useState(TEACHERS);
  const [courses, setCourses] = useState(COURSES);

  const showToast = (message, type = "success") => setToast({ message, type });
  const navigate = (p) => { setPage(p); window.scrollTo(0,0); };

  const login = (email, password, name) => {
    const role = email.includes("admin") ? "admin" : "student";
    setUser({ name: name || email.split("@")[0], email, role });
    showToast(`Welcome back, ${name || email.split("@")[0]}!`);
    navigate(role === "admin" ? "admin" : "dashboard");
  };

  const logout = () => {
    setUser(null);
    showToast("Logged out successfully.", "info");
    navigate("landing");
  };

  const addBooking = (booking) => {
    setBookings(prev => [...prev, { ...booking, id: Date.now(), status:"upcoming" }]);
    showToast("Session booked successfully! 🎉");
  };

  const cancelBooking = (id) => {
    setBookings(prev => prev.filter(b => b.id !== id));
    showToast("Session cancelled.", "info");
  };

  const props = { page, navigate, user, login, logout, toast, showToast, setToast, bookings, addBooking, cancelBooking, teachers, setTeachers, courses, setCourses };

  return (
    <div className="min-h-screen bg-gray-50 font-sans" style={{ fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }
        .animate-fadeup { animation: fadeUp 0.5s ease forwards; }
        .animate-fadein { animation: fadeIn 0.3s ease forwards; }
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.12); }
        :focus-visible { outline: 2px solid #4f46e5; outline-offset: 2px; }
        .sidebar-link { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:10px; font-size:14px; font-weight:500; color:#374151; transition:all 0.15s; cursor:pointer; }
        .sidebar-link:hover { background:#eef2ff; color:#4f46e5; }
        .sidebar-link.active { background:#eef2ff; color:#4f46e5; }
        .gradient-hero { background: linear-gradient(135deg, #312e81 0%, #4f46e5 40%, #0d9488 100%); }
        .mesh-bg { background-image: radial-gradient(at 40% 20%, hsla(228,100%,74%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,0.1) 0px, transparent 50%); }
      `}</style>

      {page === "landing" && <LandingPage {...props} />}
      {page === "login" && <AuthPage {...props} mode="login" />}
      {page === "register" && <AuthPage {...props} mode="register" />}
      {(page === "dashboard" || page === "sessions" || page === "courses-dash" || page === "teachers-dash" || page === "profile") && user?.role !== "admin" &&
        <StudentDashboard {...props} activePage={page} />}
      {(page === "admin" || page === "admin-teachers" || page === "admin-courses" || page === "admin-sessions") && user?.role === "admin" &&
        <AdminDashboard {...props} activePage={page} />}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({ navigate, user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navLinks = ["About","Why Us","Services","Courses","Teachers","Contact"];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
    setMobileOpen(false);
  };

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("landing")}>
              <Icon.Logo />
              <span className="text-xl font-bold text-gray-900">Tutor<span className="text-indigo-600">Hub</span></span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(l => (
                <button key={l} onClick={() => scrollTo(l.toLowerCase().replace(" ","-"))} className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md px-1">
                  {l}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <Button onClick={() => navigate(user.role === "admin" ? "admin" : "dashboard")} variant="primary">
                  {user.role === "admin" ? "Admin Panel" : "Dashboard"} <Icon.ArrowRight />
                </Button>
              ) : (<>
                <Button variant="ghost" onClick={() => navigate("login")}>Log In</Button>
                <Button variant="primary" onClick={() => navigate("register")}>Sign Up Free</Button>
              </>)}
            </div>

            <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
              {mobileOpen ? <Icon.X /> : <Icon.Menu />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 animate-fadein">
            {navLinks.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase().replace(" ","-"))} className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors">
                {l}
              </button>
            ))}
            <div className="pt-2 flex gap-2">
              <Button variant="secondary" onClick={() => navigate("login")} className="flex-1">Log In</Button>
              <Button variant="primary" onClick={() => navigate("register")} className="flex-1">Sign Up</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="gradient-hero pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full" style={{ width: Math.random()*100+20, height: Math.random()*100+20, left:`${Math.random()*100}%`, top:`${Math.random()*100}%`, background:"white", opacity:0.1 }} />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeup text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium text-white mb-6">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                Trusted by 50,000+ students worldwide
              </div>
              <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-6">
                Learn Faster<br />with <span className="text-amber-400">Expert</span><br />Tutors
              </h1>
              <p className="text-xl text-indigo-100 leading-relaxed mb-8 max-w-lg">
                Connect with world-class tutors for personalized one-on-one sessions. From high school to university — we've got every subject covered.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="amber" size="lg" onClick={() => navigate("register")}>Get Started Free <Icon.ArrowRight /></Button>
                <Button variant="secondary" size="lg" onClick={() => scrollTo("courses")} className="!border-white !text-white hover:!bg-white/20">Browse Courses</Button>
              </div>
              <div className="mt-10 flex items-center gap-8">
                {[["50K+","Students"],["500+","Expert Tutors"],["98%","Satisfaction"]].map(([n,l]) => (
                  <div key={l}>
                    <div className="text-2xl font-black text-white">{n}</div>
                    <div className="text-sm text-indigo-200">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block animate-fadeup" style={{ animationDelay:"0.2s" }}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {TEACHERS.slice(0,4).map((t, i) => (
                      <div key={t.id} className="bg-white/10 rounded-2xl p-4 text-white" style={{ animationDelay:`${i*0.1}s` }}>
                        <Avatar initials={t.photo} color={t.color} />
                        <div className="mt-2">
                          <div className="font-semibold text-sm">{t.name.split(" ")[0]} {t.name.split(" ")[1]}</div>
                          <div className="text-xs text-indigo-200">{t.subject}</div>
                          <div className="flex items-center gap-1 mt-1">
                            <Icon.Star fill="#fbbf24" />
                            <span className="text-xs">{t.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 bg-white/10 rounded-2xl p-4 text-white text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-sm font-bold text-amber-900">✓</div>
                      <div>Session booked with <strong>Dr. Sarah Chen</strong> — Mon 9am</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">About TutorHub</span>
              <h2 className="text-4xl font-black text-gray-900 mt-3 mb-6">Reimagining Education for the Digital Age</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                TutorHub was founded on a simple belief: every student deserves access to expert guidance. We connect ambitious learners with world-class tutors, delivering personalized education that adapts to your pace, style, and goals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you're preparing for exams, mastering a new skill, or filling knowledge gaps — our platform provides the tools and talent to help you succeed. With flexible scheduling and interactive sessions, learning fits your life.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-700"><span className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-700"><Icon.Check /></span>WCAG-accessible platform</div>
                <div className="flex items-center gap-2 text-sm text-gray-700"><span className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700"><Icon.Check /></span>50+ subjects covered</div>
                <div className="flex items-center gap-2 text-sm text-gray-700"><span className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-700"><Icon.Check /></span>Flexible scheduling</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon:"📚", title:"10,000+", sub:"Lessons Delivered" },
                { icon:"⭐", title:"4.9/5", sub:"Average Rating" },
                { icon:"🌍", title:"80+", sub:"Countries Reached" },
                { icon:"🎓", title:"500+", sub:"Expert Tutors" },
              ].map(s => (
                <div key={s.title} className="bg-gray-50 rounded-2xl p-6 text-center card-hover">
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <div className="text-2xl font-black text-gray-900">{s.title}</div>
                  <div className="text-sm text-gray-500 mt-1">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why-us" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-4xl font-black text-gray-900 mt-3">Built for Your Success</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon:<Icon.Award />, title:"Expert Tutors", desc:"All tutors are vetted professionals with proven track records in their subjects.", color:"indigo" },
              { icon:<Icon.Calendar />, title:"Flexible Scheduling", desc:"Book sessions that fit your timetable — evenings, weekends, or early mornings.", color:"teal" },
              { icon:<Icon.Heart />, title:"Personalized Learning", desc:"Tailored lessons that adapt to your learning style, pace, and specific goals.", color:"amber" },
              { icon:<Icon.Globe />, title:"Affordable Plans", desc:"Transparent pricing with no hidden fees. Quality education at accessible rates.", color:"indigo" },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm card-hover border border-gray-100">
                <div className={`w-12 h-12 rounded-xl bg-${f.color === "teal" ? "teal" : f.color === "amber" ? "amber" : "indigo"}-100 flex items-center justify-center text-${f.color === "teal" ? "teal" : f.color === "amber" ? "amber" : "indigo"}-600 mb-4`}
                  style={{ background: f.color === "teal" ? "#ccfbf1" : f.color === "amber" ? "#fef3c7" : "#e0e7ff", color: f.color === "teal" ? "#0d9488" : f.color === "amber" ? "#d97706" : "#4f46e5" }}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-4xl font-black text-gray-900 mt-3">How We Help You Learn</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon:"🎯", title:"1-on-1 Tutoring", desc:"Dedicated sessions with an expert tutor focused entirely on your learning needs." },
              { icon:"📝", title:"Homework Help", desc:"Get unstuck fast with real-time assistance on assignments and problem sets." },
              { icon:"🏆", title:"Exam Preparation", desc:"Structured study plans and mock exams to ensure you walk in confident." },
              { icon:"🚀", title:"Skill Development", desc:"Go beyond the curriculum — learn coding, writing, critical thinking, and more." },
            ].map((s, i) => (
              <div key={i} className="group relative bg-gradient-to-br from-indigo-600 to-teal-600 rounded-2xl p-6 text-white overflow-hidden card-hover cursor-pointer">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-indigo-100 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section id="courses" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Courses</span>
              <h2 className="text-4xl font-black text-gray-900 mt-3">Popular Courses</h2>
            </div>
            <Button variant="secondary" onClick={() => navigate("register")}>View All <Icon.ArrowRight /></Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map(c => (
              <div key={c.id} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover border border-gray-100">
                <div className="h-2" style={{ background: c.color }} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{c.icon}</span>
                    <Badge label={c.difficulty} difficulty={c.difficulty} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{c.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{c.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-500 flex items-center gap-1"><Icon.Book />{c.lessons} lessons</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1"><Icon.User />{c.teacher}</div>
                  </div>
                  <div className="mt-4 relative">
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <button onClick={() => navigate("login")} className="text-sm font-semibold text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all">
                        🔒 Log in to access <Icon.ArrowRight />
                      </button>
                    </div>
                    <div className="h-8 bg-gray-100 rounded-xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Preview */}
      <section id="teachers" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Our Tutors</span>
            <h2 className="text-4xl font-black text-gray-900 mt-3">Meet Our Expert Teachers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEACHERS.map(t => (
              <div key={t.id} className="bg-gray-50 rounded-2xl p-6 card-hover border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar initials={t.photo} color={t.color} size="lg" />
                  <div>
                    <h3 className="font-bold text-gray-900">{t.name}</h3>
                    <p className="text-sm font-medium" style={{ color: t.color }}>{t.subject}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Stars rating={t.rating} />
                      <span className="text-xs text-gray-500">({t.reviews})</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">{t.bio}</p>
                <Button variant="primary" className="w-full justify-center" onClick={() => navigate("login")}>
                  🔒 Book Session
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Contact Us</span>
              <h2 className="text-4xl font-black text-gray-900 mt-3 mb-6">We'd Love to Hear From You</h2>
              <p className="text-gray-600 leading-relaxed mb-8">Have questions? Our support team is available 7 days a week to help you find the right tutor or course.</p>
              <div className="space-y-4">
                {[
                  { icon:<Icon.Mail />, label:"hello@tutorhub.com" },
                  { icon:<Icon.Phone />, label:"+1 (555) 123-4567" },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">{c.icon}</div>
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Icon.Logo />
              <span className="text-white font-bold text-lg">TutorHub</span>
            </div>
            <p className="text-sm">© 2026 TutorHub. All rights reserved. Built for learners worldwide.</p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const submit = () => { if (form.name && form.email && form.message) { setSent(true); setForm({ name:"", email:"", message:"" }); } };
  return sent ? (
    <div className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-8 text-center">
      <div className="text-4xl mb-3">✅</div>
      <h3 className="font-bold text-teal-800">Message sent!</h3>
      <p className="text-teal-600 text-sm mt-2">We'll get back to you within 24 hours.</p>
      <Button variant="teal" className="mt-4" onClick={() => setSent(false)}>Send another</Button>
    </div>
  ) : (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-4">
      <Input label="Name" id="contact-name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" required />
      <Input label="Email" id="contact-email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" required />
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
        <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="How can we help?" rows={4}
          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-none text-gray-900" />
      </div>
      <Button variant="primary" size="lg" onClick={submit} className="w-full justify-center">Send Message <Icon.ArrowRight /></Button>
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ navigate, login, mode }) {
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isLogin = mode === "login";

  const submit = () => {
    setError("");
    if (!form.email || !form.password) return setError("Please fill in all required fields.");
    if (!isLogin && form.password !== form.confirm) return setError("Passwords don't match.");
    if (!isLogin && !form.name) return setError("Please enter your name.");
    setLoading(true);
    setTimeout(() => { login(form.email, form.password, form.name); setLoading(false); }, 800);
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeup">
        <div className="text-center mb-8">
          <button onClick={() => navigate("landing")} className="flex items-center gap-2 mx-auto text-white font-bold text-2xl mb-4">
            <Icon.Logo /><span>TutorHub</span>
          </button>
          <h1 className="text-3xl font-black text-white">{isLogin ? "Welcome back" : "Create your account"}</h1>
          <p className="text-indigo-200 mt-2">{isLogin ? "Sign in to continue your learning journey" : "Join 50,000+ students learning with TutorHub"}</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl flex items-center gap-2" role="alert">
              <Icon.AlertTriangle />{error}
            </div>
          )}
          {!isLogin && <Input label="Full Name" id="auth-name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Jane Doe" required />}
          <Input label="Email Address" id="auth-email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="you@example.com" required />
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className="block text-sm font-medium text-gray-700">Password <span className="text-red-500">*</span></label>
              {isLogin && <button className="text-xs text-indigo-600 hover:underline">Forgot password?</button>}
            </div>
            <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••"
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none transition-colors" />
          </div>
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Confirm Password <span className="text-red-500">*</span></label>
              <input type="password" value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} placeholder="••••••••"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none transition-colors" />
            </div>
          )}

          <Button variant="primary" size="lg" onClick={submit} disabled={loading} className="w-full justify-center mt-2">
            {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Processing...</span>
              : isLogin ? "Sign In" : "Create Account"}
          </Button>

          <div className="text-center text-sm text-gray-500">
            {isLogin ? <>Don't have an account? <button onClick={() => navigate("register")} className="text-indigo-600 font-semibold hover:underline">Sign up free</button></>
              : <>Already have an account? <button onClick={() => navigate("login")} className="text-indigo-600 font-semibold hover:underline">Sign in</button></>}
          </div>

          {isLogin && (
            <div className="border-t pt-4 text-xs text-gray-400 text-center">
              Demo: student@demo.com | Admin: admin@demo.com (any password)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── STUDENT DASHBOARD ────────────────────────────────────────────────────────
function StudentDashboard({ activePage, navigate, user, logout, bookings, addBooking, cancelBooking, courses, teachers, showToast }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id:"dashboard", label:"Overview", icon:<Icon.Home /> },
    { id:"sessions", label:"My Sessions", icon:<Icon.Calendar /> },
    { id:"courses-dash", label:"Courses", icon:<Icon.Book /> },
    { id:"teachers-dash", label:"Teachers", icon:<Icon.Users /> },
    { id:"profile", label:"Profile", icon:<Icon.User /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <>
        {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />}
        <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
          <div className="p-5 border-b border-gray-100 flex items-center gap-2">
            <Icon.Logo />
            <span className="text-lg font-bold text-gray-900">Tutor<span className="text-indigo-600">Hub</span></span>
          </div>
          <nav className="flex-1 p-4 space-y-1" aria-label="Main navigation">
            {navItems.map(item => (
              <button key={item.id} onClick={() => { navigate(item.id); setSidebarOpen(false); }}
                className={`sidebar-link w-full text-left ${activePage === item.id ? "active" : ""}`}
                aria-current={activePage === item.id ? "page" : undefined}>
                {item.icon}{item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <Avatar initials={user?.name?.slice(0,2).toUpperCase() || "ST"} color="#4f46e5" size="sm" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate">{user?.name}</div>
                <div className="text-xs text-gray-500 truncate">{user?.email}</div>
              </div>
            </div>
            <button onClick={logout} className="sidebar-link w-full text-left text-red-600 hover:bg-red-50">
              <Icon.Logout />Log out
            </button>
          </div>
        </aside>
      </>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Open sidebar">
            <Icon.Menu />
          </button>
          <div className="flex-1 lg:ml-0 ml-2">
            <h1 className="text-lg font-bold text-gray-900">
              {navItems.find(n => n.id === activePage)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 relative" aria-label="Notifications">
              <Icon.Bell />
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" aria-hidden="true"></span>
            </button>
            <Avatar initials={user?.name?.slice(0,2).toUpperCase() || "ST"} color="#4f46e5" size="sm" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {activePage === "dashboard" && <DashOverview navigate={navigate} bookings={bookings} user={user} courses={courses} />}
          {activePage === "sessions" && <SessionsPage bookings={bookings} cancelBooking={cancelBooking} teachers={teachers} showToast={showToast} />}
          {activePage === "courses-dash" && <CoursesPage courses={courses} />}
          {activePage === "teachers-dash" && <TeachersPage teachers={teachers} addBooking={addBooking} showToast={showToast} />}
          {activePage === "profile" && <ProfilePage user={user} />}
        </main>
      </div>
    </div>
  );
}

function DashOverview({ navigate, bookings, user, courses }) {
  const upcoming = bookings.filter(b => b.status === "upcoming");
  return (
    <div className="space-y-6 animate-fadein">
      <div className="bg-gradient-to-r from-indigo-600 to-teal-600 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-black">Good morning, {user?.name?.split(" ")[0]}! 👋</h2>
        <p className="text-indigo-100 mt-1">You have {upcoming.length} upcoming session{upcoming.length !== 1 ? "s" : ""}.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label:"Upcoming Sessions", value: upcoming.length, icon:<Icon.Calendar />, color:"#4f46e5", bg:"#eef2ff" },
          { label:"Courses Enrolled", value: courses.length, icon:<Icon.Book />, color:"#0d9488", bg:"#f0fdfa" },
          { label:"Hours Learned", value:"12h", icon:<Icon.Clock />, color:"#d97706", bg:"#fffbeb" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {upcoming.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Upcoming Sessions</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate("sessions")}>View all <Icon.ArrowRight /></Button>
          </div>
          <div className="divide-y divide-gray-50">
            {upcoming.slice(0,3).map(b => (
              <div key={b.id} className="flex items-center gap-4 px-6 py-4">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0"><Icon.Calendar /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-900 text-sm">{b.teacher}</div>
                  <div className="text-xs text-gray-500">{b.subject} · {b.time}</div>
                </div>
                <span className="px-2.5 py-1 bg-teal-100 text-teal-700 text-xs font-semibold rounded-full">Upcoming</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label:"Browse Teachers", icon:<Icon.Users />, color:"indigo", page:"teachers-dash" },
            { label:"Browse Courses", icon:<Icon.Book />, color:"teal", page:"courses-dash" },
            { label:"My Sessions", icon:<Icon.Calendar />, color:"amber", page:"sessions" },
          ].map(a => (
            <button key={a.label} onClick={() => navigate(a.page)} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center gap-3 card-hover text-center group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                style={{ background: a.color === "teal" ? "#f0fdfa" : a.color === "amber" ? "#fffbeb" : "#eef2ff",
                         color: a.color === "teal" ? "#0d9488" : a.color === "amber" ? "#d97706" : "#4f46e5" }}>
                {a.icon}
              </div>
              <span className="text-sm font-semibold text-gray-700">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SessionsPage({ bookings, cancelBooking, teachers, showToast }) {
  const [cancelTarget, setCancelTarget] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newSlot, setNewSlot] = useState("");

  const doCancel = () => { cancelBooking(cancelTarget); setCancelTarget(null); };

  return (
    <div className="space-y-6 animate-fadein">
      <div className="flex items-center justify-between">
        <p className="text-gray-600 text-sm">{bookings.length} total session{bookings.length !== 1 ? "s" : ""}</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-4">📅</div>
          <h3 className="font-bold text-gray-900 mb-2">No sessions yet</h3>
          <p className="text-gray-500 text-sm">Browse teachers and book your first session!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => {
            const teacher = teachers.find(t => t.id === b.teacherId);
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <Avatar initials={teacher?.photo || "TU"} color={teacher?.color || "#4f46e5"} />
                <div className="flex-1">
                  <div className="font-bold text-gray-900">{b.teacher}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{b.subject}</div>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><Icon.Calendar />{b.date}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1"><Icon.Clock />{b.time}</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="secondary" size="sm" onClick={() => { setRescheduleTarget(b); setNewSlot(""); }}>Reschedule</Button>
                  <Button variant="danger" size="sm" onClick={() => setCancelTarget(b.id)}>Cancel</Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Modal */}
      <Modal open={!!cancelTarget} onClose={() => setCancelTarget(null)} title="Cancel Session">
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-red-50 rounded-xl p-4 text-red-700">
            <Icon.AlertTriangle />
            <p className="text-sm">Are you sure you want to cancel this session? This action cannot be undone.</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setCancelTarget(null)}>Keep Session</Button>
            <Button variant="danger" onClick={doCancel}>Yes, Cancel</Button>
          </div>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal open={!!rescheduleTarget} onClose={() => setRescheduleTarget(null)} title="Reschedule Session">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Select a new time slot for your session with <strong>{rescheduleTarget?.teacher}</strong>.</p>
          <div className="grid grid-cols-2 gap-2">
            {(teachers.find(t => t.id === rescheduleTarget?.teacherId)?.availability || []).map(slot => (
              <button key={slot} onClick={() => setNewSlot(slot)}
                className={`px-3 py-2 text-sm rounded-xl border-2 transition-colors ${newSlot === slot ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold" : "border-gray-200 text-gray-700 hover:border-indigo-300"}`}>
                {slot}
              </button>
            ))}
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setRescheduleTarget(null)}>Cancel</Button>
            <Button variant="primary" disabled={!newSlot} onClick={() => { showToast(`Session rescheduled to ${newSlot}!`); setRescheduleTarget(null); }}>Confirm Reschedule</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function CoursesPage({ courses }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = courses.filter(c =>
    (filter === "All" || c.difficulty === filter) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || c.teacher.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="space-y-6 animate-fadein">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses or teachers..." aria-label="Search courses"
            className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none" />
        </div>
        <div className="flex gap-2" role="group" aria-label="Filter by difficulty">
          {["All","Beginner","Intermediate","Advanced"].map(f => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`px-3 py-2 text-xs font-semibold rounded-xl border-2 transition-colors whitespace-nowrap ${filter === f ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-gray-200 text-gray-600 hover:border-indigo-300"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(c => (
          <div key={c.id} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover border border-gray-100">
            <div className="h-2" style={{ background: c.color }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{c.icon}</span>
                <Badge label={c.difficulty} difficulty={c.difficulty} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">{c.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                <span className="flex items-center gap-1"><Icon.Book />{c.lessons} lessons</span>
                <span className="flex items-center gap-1"><Icon.User />{c.teacher}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-3 text-center py-12 text-gray-400">No courses found.</div>}
      </div>
    </div>
  );
}

function TeachersPage({ teachers, addBooking, showToast }) {
  const [search, setSearch] = useState("");
  const [bookingTeacher, setBookingTeacher] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase())
  );

  const confirmBooking = () => {
    addBooking({ teacherId: bookingTeacher.id, teacher: bookingTeacher.name, subject: bookingTeacher.subject, date: new Date().toISOString().split("T")[0], time: selectedSlot });
    setBookingTeacher(null);
    setSelectedSlot("");
  };

  return (
    <div className="space-y-6 animate-fadein">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teachers or subjects..." aria-label="Search teachers"
          className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(t => (
          <div key={t.id} className="bg-white rounded-2xl p-5 shadow-sm card-hover border border-gray-100">
            <div className="flex items-center gap-4 mb-3">
              <Avatar initials={t.photo} color={t.color} />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">{t.name}</h3>
                <p className="text-xs font-medium" style={{ color: t.color }}>{t.subject}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Stars rating={t.rating} />
                  <span className="text-xs text-gray-500">{t.rating} ({t.reviews})</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-2">{t.bio}</p>
            <div className="mb-3">
              <div className="text-xs font-semibold text-gray-700 mb-2">Available slots:</div>
              <div className="flex flex-wrap gap-1">
                {t.availability.slice(0,3).map(slot => (
                  <span key={slot} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{slot}</span>
                ))}
                {t.availability.length > 3 && <span className="text-xs text-gray-400">+{t.availability.length - 3} more</span>}
              </div>
            </div>
            <Button variant="primary" className="w-full justify-center" size="sm" onClick={() => { setBookingTeacher(t); setSelectedSlot(""); }}>
              <Icon.Calendar /> Book Session
            </Button>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-3 text-center py-12 text-gray-400">No teachers found.</div>}
      </div>

      <Modal open={!!bookingTeacher} onClose={() => setBookingTeacher(null)} title={`Book Session with ${bookingTeacher?.name}`}>
        <div className="space-y-4">
          {bookingTeacher && (
            <div className="flex items-center gap-3 bg-indigo-50 rounded-xl p-4">
              <Avatar initials={bookingTeacher.photo} color={bookingTeacher.color} size="sm" />
              <div>
                <div className="font-semibold text-gray-900 text-sm">{bookingTeacher.name}</div>
                <div className="text-xs text-gray-500">{bookingTeacher.subject}</div>
              </div>
            </div>
          )}
          <div>
            <div className="text-sm font-semibold text-gray-700 mb-3">Select a time slot:</div>
            <div className="grid grid-cols-2 gap-2">
              {bookingTeacher?.availability.map(slot => (
                <button key={slot} onClick={() => setSelectedSlot(slot)} aria-pressed={selectedSlot === slot}
                  className={`px-3 py-2.5 text-sm rounded-xl border-2 transition-colors ${selectedSlot === slot ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold" : "border-gray-200 text-gray-700 hover:border-indigo-300"}`}>
                  {slot}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setBookingTeacher(null)}>Cancel</Button>
            <Button variant="primary" disabled={!selectedSlot} onClick={confirmBooking}>
              <Icon.Check /> Confirm Booking
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function ProfilePage({ user }) {
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", bio: "Passionate learner focused on STEM subjects." });
  const [saved, setSaved] = useState(false);
  return (
    <div className="max-w-2xl space-y-6 animate-fadein">
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-5 mb-6">
          <Avatar initials={user?.name?.slice(0,2).toUpperCase() || "ST"} color="#4f46e5" size="lg" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full"><Icon.Shield />Student</span>
          </div>
        </div>

        <div className="space-y-4">
          <Input label="Full Name" id="profile-name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
          <Input label="Email Address" id="profile-email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <textarea value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} rows={3}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none resize-none text-gray-900" />
          </div>
          {saved && <div className="flex items-center gap-2 text-teal-600 text-sm font-medium bg-teal-50 px-4 py-2.5 rounded-xl"><Icon.Check />Profile saved successfully!</div>}
          <Button variant="primary" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 3000); }}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
function AdminDashboard({ activePage, navigate, user, logout, teachers, setTeachers, courses, setCourses, bookings, showToast }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id:"admin", label:"Overview", icon:<Icon.Home /> },
    { id:"admin-teachers", label:"Manage Teachers", icon:<Icon.Users /> },
    { id:"admin-courses", label:"Manage Courses", icon:<Icon.Book /> },
    { id:"admin-sessions", label:"Manage Sessions", icon:<Icon.Calendar /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-5 border-b border-gray-700 flex items-center gap-2">
          <Icon.Logo />
          <div>
            <span className="text-lg font-bold">TutorHub</span>
            <div className="text-xs text-gray-400 flex items-center gap-1"><Icon.Shield />Admin Panel</div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1" aria-label="Admin navigation">
          {navItems.map(item => (
            <button key={item.id} onClick={() => { navigate(item.id); setSidebarOpen(false); }}
              className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activePage === item.id ? "bg-indigo-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}
              aria-current={activePage === item.id ? "page" : undefined}>
              {item.icon}{item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <div className="text-xs text-gray-400 mb-2">{user?.email}</div>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 px-2 py-1.5 w-full rounded-lg hover:bg-gray-800 transition-colors">
            <Icon.Logout />Log out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Open sidebar"><Icon.Menu /></button>
          <h1 className="text-lg font-bold text-gray-900 ml-2 lg:ml-0">{navItems.find(n => n.id === activePage)?.label || "Admin"}</h1>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-semibold bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">Admin</span>
            <Avatar initials="AD" color="#4f46e5" size="sm" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {activePage === "admin" && <AdminOverview navigate={navigate} teachers={teachers} courses={courses} bookings={bookings} />}
          {activePage === "admin-teachers" && <AdminTeachers teachers={teachers} setTeachers={setTeachers} showToast={showToast} />}
          {activePage === "admin-courses" && <AdminCourses courses={courses} setCourses={setCourses} teachers={teachers} showToast={showToast} />}
          {activePage === "admin-sessions" && <AdminSessions bookings={bookings} teachers={teachers} />}
        </main>
      </div>
    </div>
  );
}

function AdminOverview({ navigate, teachers, courses, bookings }) {
  return (
    <div className="space-y-6 animate-fadein">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label:"Total Teachers", value: teachers.length, icon:<Icon.Users />, color:"#4f46e5", bg:"#eef2ff", page:"admin-teachers" },
          { label:"Total Courses", value: courses.length, icon:<Icon.Book />, color:"#0d9488", bg:"#f0fdfa", page:"admin-courses" },
          { label:"Active Sessions", value: bookings.length, icon:<Icon.Calendar />, color:"#d97706", bg:"#fffbeb", page:"admin-sessions" },
          { label:"Total Students", value:"1,247", icon:<Icon.Users />, color:"#7c3aed", bg:"#f5f3ff", page:"admin" },
        ].map(s => (
          <button key={s.label} onClick={() => navigate(s.page)} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4 card-hover text-left w-full">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <div className="text-2xl font-black text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Recent Bookings</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate("admin-sessions")}>View all</Button>
          </div>
          <div className="divide-y divide-gray-50">
            {bookings.slice(0,4).map(b => (
              <div key={b.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 text-xs"><Icon.Calendar /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">{b.teacher}</div>
                  <div className="text-xs text-gray-500">{b.subject} · {b.time}</div>
                </div>
                <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">Active</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Quick Manage</h3>
          </div>
          <div className="p-5 space-y-3">
            {[
              { label:"Add New Teacher", icon:<Icon.Plus />, color:"indigo", page:"admin-teachers" },
              { label:"Create New Course", icon:<Icon.Plus />, color:"teal", page:"admin-courses" },
              { label:"View All Sessions", icon:<Icon.Calendar />, color:"amber", page:"admin-sessions" },
            ].map(a => (
              <button key={a.label} onClick={() => navigate(a.page)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-colors text-sm font-medium text-gray-700 group">
                <span className="text-indigo-600">{a.icon}</span>{a.label}
                <span className="ml-auto text-gray-400 group-hover:text-indigo-500"><Icon.ArrowRight /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminTeachers({ teachers, setTeachers, showToast }) {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name:"", subject:"", bio:"" });

  const filtered = teachers.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setEditTarget(null); setForm({ name:"", subject:"", bio:"" }); setModalOpen(true); };
  const openEdit = (t) => { setEditTarget(t); setForm({ name: t.name, subject: t.subject, bio: t.bio }); setModalOpen(true); };

  const save = () => {
    if (!form.name || !form.subject) return;
    const colors = ["#4f46e5","#0d9488","#d97706","#7c3aed","#be185d","#065f46"];
    if (editTarget) {
      setTeachers(prev => prev.map(t => t.id === editTarget.id ? { ...t, ...form } : t));
      showToast("Teacher updated!");
    } else {
      const initials = form.name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
      setTeachers(prev => [...prev, { id: Date.now(), ...form, rating: 5.0, reviews: 0, photo: initials, color: colors[Math.floor(Math.random()*colors.length)], availability: [] }]);
      showToast("Teacher added!");
    }
    setModalOpen(false);
  };

  const doDelete = () => { setTeachers(prev => prev.filter(t => t.id !== deleteTarget)); setDeleteTarget(null); showToast("Teacher removed.", "info"); };

  return (
    <div className="space-y-5 animate-fadein">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teachers..." aria-label="Search teachers"
            className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none" />
        </div>
        <Button variant="primary" onClick={openAdd}><Icon.Plus />Add Teacher</Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" role="table">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Teacher</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Rating</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={t.photo} color={t.color} size="sm" />
                      <span className="font-medium text-gray-900">{t.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600">{t.subject}</td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1"><Stars rating={t.rating} /><span className="text-gray-500 text-xs">{t.rating}</span></div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(t)} aria-label={`Edit ${t.name}`}><Icon.Edit />Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => setDeleteTarget(t.id)} aria-label={`Delete ${t.name}`}><Icon.Trash />Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? "Edit Teacher" : "Add New Teacher"}>
        <div className="space-y-4">
          <Input label="Full Name" id="t-name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
          <Input label="Subject" id="t-subject" value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">Biography</label>
            <textarea value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} rows={3}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none resize-none" />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" disabled={!form.name || !form.subject} onClick={save}><Icon.Check />{editTarget ? "Update" : "Add Teacher"}</Button>
          </div>
        </div>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Teacher">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Are you sure you want to delete this teacher? All their data will be permanently removed.</p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={doDelete}><Icon.Trash />Delete Teacher</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function AdminCourses({ courses, setCourses, teachers, showToast }) {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ title:"", desc:"", teacherId:"", difficulty:"Beginner", lessons:"", icon:"📚" });

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.teacher.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setEditTarget(null); setForm({ title:"", desc:"", teacherId:"", difficulty:"Beginner", lessons:"", icon:"📚" }); setModalOpen(true); };
  const openEdit = (c) => { setEditTarget(c); setForm({ title: c.title, desc: c.desc, teacherId: c.teacherId, difficulty: c.difficulty, lessons: String(c.lessons), icon: c.icon }); setModalOpen(true); };

  const save = () => {
    const teacher = teachers.find(t => t.id === Number(form.teacherId));
    if (!form.title || !teacher) return;
    const colors = ["#4f46e5","#0d9488","#d97706","#7c3aed","#be185d","#065f46"];
    if (editTarget) {
      setCourses(prev => prev.map(c => c.id === editTarget.id ? { ...c, ...form, teacherId: Number(form.teacherId), teacher: teacher.name, lessons: Number(form.lessons) } : c));
      showToast("Course updated!");
    } else {
      setCourses(prev => [...prev, { id: Date.now(), ...form, teacherId: Number(form.teacherId), teacher: teacher.name, lessons: Number(form.lessons) || 10, color: colors[Math.floor(Math.random()*colors.length)] }]);
      showToast("Course created!");
    }
    setModalOpen(false);
  };

  const doDelete = () => { setCourses(prev => prev.filter(c => c.id !== deleteTarget)); setDeleteTarget(null); showToast("Course deleted.", "info"); };

  return (
    <div className="space-y-5 animate-fadein">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." aria-label="Search courses"
            className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none" />
        </div>
        <Button variant="primary" onClick={openAdd}><Icon.Plus />Create Course</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <div className="h-1.5" style={{ background: c.color }} />
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl">{c.icon}</span>
                <Badge label={c.difficulty} difficulty={c.difficulty} />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{c.title}</h3>
              <p className="text-xs text-gray-500 mb-3 line-clamp-2">{c.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                <span>{c.lessons} lessons</span><span>{c.teacher}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => openEdit(c)}><Icon.Edit />Edit</Button>
                <Button variant="danger" size="sm" onClick={() => setDeleteTarget(c.id)}><Icon.Trash />Delete</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? "Edit Course" : "Create Course"}>
        <div className="space-y-4">
          <Input label="Course Title" id="c-title" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea value={form.desc} onChange={e => setForm(p => ({ ...p, desc: e.target.value }))} rows={2}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none resize-none" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">Assigned Teacher <span className="text-red-500">*</span></label>
            <select value={form.teacherId} onChange={e => setForm(p => ({ ...p, teacherId: e.target.value }))}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none bg-white text-gray-900">
              <option value="">Select teacher...</option>
              {teachers.map(t => <option key={t.id} value={t.id}>{t.name} — {t.subject}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Difficulty</label>
              <select value={form.difficulty} onChange={e => setForm(p => ({ ...p, difficulty: e.target.value }))}
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none bg-white text-gray-900">
                {["Beginner","Intermediate","Advanced"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <Input label="Lessons Count" id="c-lessons" type="number" value={form.lessons} onChange={e => setForm(p => ({ ...p, lessons: e.target.value }))} placeholder="e.g. 12" />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" disabled={!form.title || !form.teacherId} onClick={save}><Icon.Check />{editTarget ? "Update" : "Create"}</Button>
          </div>
        </div>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Course">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Are you sure you want to delete this course? This action cannot be undone.</p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={doDelete}><Icon.Trash />Delete Course</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function AdminSessions({ bookings, teachers }) {
  const [search, setSearch] = useState("");
  const filtered = bookings.filter(b => b.teacher.toLowerCase().includes(search.toLowerCase()) || b.subject.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-5 animate-fadein">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon.Search /></span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search sessions..." aria-label="Search sessions"
          className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:outline-none bg-white" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-3">📅</div>
            <p>No sessions found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm" role="table">
              <thead><tr className="border-b border-gray-100 bg-gray-50">
                {["Teacher","Subject","Date","Time","Status"].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(b => {
                  const t = teachers.find(x => x.id === b.teacherId);
                  return (
                    <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Avatar initials={t?.photo || "??"} color={t?.color || "#4f46e5"} size="sm" />
                          <span className="font-medium text-gray-900">{b.teacher}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{b.subject}</td>
                      <td className="px-5 py-4 text-gray-600">{b.date}</td>
                      <td className="px-5 py-4 text-gray-600">{b.time}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${b.status === "upcoming" ? "bg-teal-100 text-teal-700" : "bg-gray-100 text-gray-600"}`}>
                          {b.status === "upcoming" ? "Upcoming" : "Completed"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label:"Total Sessions", value: bookings.length, color:"#4f46e5", bg:"#eef2ff" },
          { label:"Upcoming", value: bookings.filter(b=>b.status==="upcoming").length, color:"#0d9488", bg:"#f0fdfa" },
          { label:"Completed", value: bookings.filter(b=>b.status==="completed").length, color:"#d97706", bg:"#fffbeb" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4">
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
