import React, { useMemo, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import { motion } from "framer-motion";
import {
  Download, Eye, Wand2, Copy, Plus, Trash2
} from "lucide-react";
import "./index.css";

function TwoMinutePortfolioGenerator() {
  const [activeTab, setActiveTab] = useState("builder");
  const [template, setTemplate] = useState("classic");
  const [accent, setAccent] = useState("indigo");
  const [dense, setDense] = useState(false);

  const [data, setData] = useState(() => ({
    name: "Amaan Mansoori",
    role: "Software Developer",
    summary:
      "Final-year B.Tech CSE student passionate about building scalable, cleanly designed web apps. I turn complex problems into intuitive, high-performance experiences.",
    email: "amaan@example.com",
    phone: "+91 98765 43210",
    location: "Bhopal, India",
    links: [
      { label: "GitHub", url: "https://github.com/amaan", icon: "github" },
      { label: "LinkedIn", url: "https://linkedin.com/in/amaan", icon: "linkedin" },
      { label: "Website", url: "https://amaan.dev", icon: "globe" },
    ],
    skills: [
      "JavaScript","TypeScript","React","Node.js","MongoDB","Express","Java","Python","DSA"
    ],
    projects: [
      {
        title: "AI Resume Parser",
        period: "2025",
        description:
          "Extracts skills, experience and projects using NLP; produces ATS-friendly summaries.",
        tech: ["Next.js","Python","FastAPI","PostgreSQL"],
        link: "https://example.com/parser"
      },
      {
        title: "Realtime Chat App",
        period: "2024",
        description:
          "End-to-end encrypted chat with presence, media upload and message search.",
        tech: ["React","Node","Socket.IO","Redis"],
        link: "https://example.com/chat"
      }
    ],
    experience: [
      {
        org: "Acme Labs",
        title: "SDE Intern",
        period: "May 2025 – Aug 2025",
        points: [
          "Built a multi-tenant analytics dashboard (reduced query time by 40%).",
          "Shipped role-based access and audit logging, covering 3 internal apps.",
        ]
      }
    ],
    education: [
      { inst: "LNCT, Bhopal", degree: "B.Tech CSE (2022–2026)", details: "CGPA: 8.4/10" }
    ],
  }));

  const accentClasses = useMemo(() => ({
    bg: `bg-${accent}-600`,
    text: `text-${accent}-600`,
    hover: `hover:bg-${accent}-700`,
  }), [accent]);

  const update = (path, value) => {
    setData(prev => {
      const clone = structuredClone(prev);
      let p = clone;
      for (let i = 0; i < path.length - 1; i++) p = p[path[i]];
      p[path[path.length - 1]] = value;
      return clone;
    });
  };

  const addItem = (key, newItem) => setData(prev => ({ ...prev, [key]: [...prev[key], newItem] }));
  const removeItem = (key, idx) => setData(prev => ({ ...prev, [key]: prev[key].filter((_, i) => i !== idx) }));

  const download = (filename, content, type = "text/html") => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportJSON = () => download("portfolio-data.json", JSON.stringify(data, null, 2), "application/json");

  const generateHTML = ({ data, template, accent, dense }) => {
    const safe = (s) => String(s || "");
    const encode = (s) => safe(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const linkIcon = (icon) => ({
      github: "",
      linkedin: "",
      globe: "🌐",
    }[icon] || "🔗");

    const accentColor = {
      indigo: "#4f46e5",
      violet: "#7c3aed",
      emerald: "#10b981",
      rose: "#e11d48",
      sky: "#0ea5e9",
      amber: "#f59e0b",
    }[accent] || "#4f46e5";

    const baseCss = `
      :root{ --accent:${accentColor}; --muted:#0b1220; --text:#0f172a; --sub:#475569; --card:#ffffff; }
      *{ box-sizing:border-box }
      body{ margin:0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji; color:var(--text); background:#f6f7fb; }
      .container{ max-width:1000px; margin:40px auto; padding:24px; }
      .card{ background:var(--card); border-radius:24px; box-shadow: 0 10px 30px rgba(2,6,23,.08); padding: clamp(20px, 3vw, 40px); }
      .header{ display:flex; gap:20px; align-items:center; }
      .avatar{ width:84px; height:84px; border-radius:22px; background:linear-gradient(135deg, var(--accent), #111827); color:white; display:grid; place-items:center; font-weight:800; font-size:28px; }
      h1{ margin:0; font-size:clamp(28px, 3.4vw, 42px); line-height:1.1 }
      .role{ color:var(--accent); font-weight:600; margin-top:2px }
      .summary{ color:var(--sub); margin-top:12px; max-width:65ch }
      .chips{ display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 0 }
      .chip{ padding:6px 10px; border-radius:999px; background:rgba(79,70,229,.08); color:#3730a3; font-size:13px; border:1px solid rgba(79,70,229,.12) }
      .grid{ display:grid; grid-template-columns: 2.2fr 1fr; gap:24px; margin-top:24px }
      .section h3{ margin:0 0 10px; font-size:18px; text-transform:uppercase; letter-spacing:.12em; color:#0b1220; }
      .item{ padding:14px 0; border-bottom:1px dashed rgba(2,6,23,.08) }
      .item:last-child{ border-bottom:0 }
      .item h4{ margin:0; font-size:17px }
      .item .meta{ color:var(--sub); font-size:13px; margin-top:4px }
      .points{ margin:8px 0 0 18px; color:#0f172a }
      .links{ display:flex; gap:10px; flex-wrap:wrap; color:var(--sub); margin-top:10px }
      .links a{ text-decoration:none; padding:6px 10px; border-radius:10px; background:#f1f5f9; color:#0f172a; border:1px solid #e2e8f0 }
      .contact{ display:flex; gap:14px; flex-wrap:wrap; margin-top:12px; color:#0b1220 }
      .contact span{ display:inline-flex; gap:6px; align-items:center }
      .badge{ display:inline-flex; align-items:center; gap:6px; background:var(--accent); color:#fff; font-weight:600; padding:6px 10px; border-radius:999px }
      @media (max-width:860px){ .grid{ grid-template-columns:1fr } }
      ${dense ? ".item{ padding:8px 0 } .grid{ gap:16px } .card{ padding:24px }" : ""}
    `;

    const initials = (String(data.name).match(/\b([A-Za-z])/g) || []).slice(0,2).join("");

    const links = (data.links || [])
      .map(l => `<a href="${encode(l.url)}" target="_blank" rel="noreferrer"><span>${linkIcon(l.icon)} ${encode(l.label)}</span></a>`) 
      .join("");

    const skills = (data.skills || []).map(s => `<span class="chip">${encode(s)}</span>`).join("");

    const projects = (data.projects || []).map(p => `
      <div class="item">
        <h4>${encode(p.title)} <span class="badge" style="margin-left:8px">${encode(p.period || "")}</span></h4>
        <div class="meta">${encode((p.tech||[]).join(" · "))}</div>
        <p style="margin:8px 0">${encode(p.description)}</p>
        ${p.link ? `<a class="badge" href="${encode(p.link)}" target="_blank" rel="noreferrer">Live / Repo</a>` : ""}
      </div>
    `).join("");

    const experience = (data.experience || []).map(e => `
      <div class="item">
        <h4>${encode(e.title)} — ${encode(e.org)}</h4>
        <div class="meta">${encode(e.period)}</div>
        ${(e.points||[]).length ? `<ul class="points">${e.points.map(pt => `<li>${encode(pt)}</li>`).join("")}</ul>` : ""}
      </div>
    `).join("");

    const education = (data.education || []).map(ed => `
      <div class="item">
        <h4>${encode(ed.inst)}</h4>
        <div class="meta">${encode(ed.degree)}</div>
        ${ed.details ? `<div style="margin-top:6px">${encode(ed.details)}</div>` : ""}
      </div>
    `).join("");

    const top = `
      <div class="header">
        <div class="avatar">${initials || "U"}</div>
        <div>
          <h1>${encode(data.name)}</h1>
          <div class="role">${encode(data.role)}</div>
          <p class="summary">${encode(data.summary)}</p>
          <div class="contact">
            ${data.email ? `<span>✉️ ${encode(data.email)}</span>` : ""}
            ${data.phone ? `<span>📞 ${encode(data.phone)}</span>` : ""}
            ${data.location ? `<span>📍 ${encode(data.location)}</span>` : ""}
          </div>
          <div class="links">${links}</div>
          <div class="chips">${skills}</div>
        </div>
      </div>`;

    const layoutClassic = `
      <div class="container">
        <div class="card">
          ${top}
          <div class="grid" style="margin-top:24px">
            <section class="section">
              <h3>Projects</h3>
              ${projects || "<div class=\"item\">Add your projects!</div>"}
              <h3 style="margin-top:16px">Experience</h3>
              ${experience || "<div class=\"item\">Add your experience!</div>"}
            </section>
            <aside class="section">
              <h3>Education</h3>
              ${education || "<div class=\"item\">Add your education!</div>"}
            </aside>
          </div>
        </div>
      </div>`;

    const layoutCentered = `
      <div class="container">
        <div class="card">
          ${top}
          <section class="section" style="margin-top:24px">
            <h3>Projects</h3>
            ${projects}
          </section>
          <section class="section" style="margin-top:8px">
            <h3>Experience</h3>
            ${experience}
          </section>
          <section class="section" style="margin-top:8px">
            <h3>Education</h3>
            ${education}
          </section>
        </div>
      </div>`;

    const body = template === "classic" ? layoutClassic : layoutCentered;

    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${encode(data.name)} — Portfolio</title>
  <meta name="description" content="${encode(data.summary)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>${baseCss}</style>
</head>
<body>${body}</body>
</html>`;
  };

  const exportHTML = () => {
    const html = generateHTML({ data, template, accent, dense });
    download("portfolio.html", html);
  };

  const iframeRef = useRef(null);
  const liveHTML = useMemo(() => generateHTML({ data, template, accent, dense }), [data, template, accent, dense]);
  const copyHTML = async () => { try { await navigator.clipboard.writeText(liveHTML); } catch {} };

  const TabButton = ({ id, icon: Icon, children }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-2 rounded-xl border text-sm flex items-center gap-2 transition ${
        activeTab === id ? `bg-white ${accentClasses.text} border-slate-300 shadow` : "bg-slate-50 border-slate-200 hover:bg-white"
      }`}
    >
      <Icon className="w-4 h-4" /> {children}
    </button>
  );

  const Field = ({ label, children }) => (
    <label className="block text-sm mb-3">
      <span className="block text-slate-600 mb-1">{label}</span>
      {children}
    </label>
  );

  const Text = (p) => (
    <input {...p} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300" />
  );

  const TextArea = (p) => (
    <textarea {...p} rows={4} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300" />
  );

  const SectionCard = ({ title, children, right }) => (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-700">{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <div className={`px-3 py-1.5 rounded-full text-white ${accentClasses.bg} font-semibold`}>2-Minute Portfolio Generator</div>
            <div className="text-slate-600">Fill → Preview → Export</div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <TabButton id="builder" icon={Wand2}>Builder</TabButton>
            <TabButton id="preview" icon={Eye}>Preview</TabButton>
            <button onClick={exportHTML} className={`px-4 py-2 rounded-xl text-sm font-semibold text-white ${accentClasses.bg} ${accentClasses.hover} flex items-center gap-2`}>
              <Download className="w-4 h-4" /> Export HTML
            </button>
            <button onClick={exportJSON} className="px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-slate-300 flex items-center gap-2">
              <Download className="w-4 h-4" /> Export JSON
            </button>
            <button onClick={copyHTML} className="px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-slate-300 flex items-center gap-2">
              <Copy className="w-4 h-4" /> Copy HTML
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            {/* Left: Builder */}
            <div className={activeTab === "builder" ? "block" : "hidden xl:block"}>
              <div className="grid gap-6">
                <SectionCard title="Basics" right={
                  <div className="flex gap-2 items-center">
                    <select value={template} onChange={e=>setTemplate(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300">
                      <option value="classic">Template: Classic</option>
                      <option value="centered">Template: Centered</option>
                    </select>
                    <select value={accent} onChange={e=>setAccent(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300">
                      <option value="indigo">Indigo</option>
                      <option value="violet">Violet</option>
                      <option value="emerald">Emerald</option>
                      <option value="rose">Rose</option>
                      <option value="sky">Sky</option>
                      <option value="amber">Amber</option>
                    </select>
                    <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={dense} onChange={e=>setDense(e.target.checked)} /> Dense</label>
                  </div>
                }>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Full Name"><Text value={data.name} onChange={e=>update(["name"], e.target.value)} /></Field>
                    <Field label="Role / Headline"><Text value={data.role} onChange={e=>update(["role"], e.target.value)} /></Field>
                  </div>
                  <Field label="Summary"><TextArea value={data.summary} onChange={e=>update(["summary"], e.target.value)} /></Field>
                  <div className="grid md:grid-cols-3 gap-4">
                    <Field label="Email"><Text value={data.email} onChange={e=>update(["email"], e.target.value)} /></Field>
                    <Field label="Phone"><Text value={data.phone} onChange={e=>update(["phone"], e.target.value)} /></Field>
                    <Field label="Location"><Text value={data.location} onChange={e=>update(["location"], e.target.value)} /></Field>
                  </div>
                </SectionCard>

                <SectionCard title="Links" right={<button className={`px-3 py-1.5 rounded-lg text-xs text-white ${accentClasses.bg}`} onClick={()=>addItem("links", { label: "Link", url: "https://", icon: "globe" })}><Plus className="w-3 h-3 inline" /> Add</button>}>
                  <div className="grid gap-3">
                    {data.links.map((l, i) => (
                      <div key={i} className="grid md:grid-cols-4 gap-2">
                        <Text value={l.label} onChange={e=>update(["links", i, "label"], e.target.value)} placeholder="Label" />
                        <Text value={l.url} onChange={e=>update(["links", i, "url"], e.target.value)} placeholder="https://" />
                        <select value={l.icon} onChange={e=>update(["links", i, "icon"], e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300">
                          <option value="github">GitHub</option>
                          <option value="linkedin">LinkedIn</option>
                          <option value="globe">Website</option>
                        </select>
                        <button onClick={()=>removeItem("links", i)} className="px-3 py-2 rounded-lg border border-slate-300"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Skills (chips)">
                  <div className="flex gap-2 flex-wrap">
                    {data.skills.map((s, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-3 py-1.5">
                        <input value={s} onChange={e=>update(["skills", i], e.target.value)} className="focus:outline-none" />
                        <button onClick={()=>removeItem("skills", i)} className="text-slate-500">×</button>
                      </div>
                    ))}
                    <button onClick={()=>addItem("skills", "New Skill")} className={`px-3 py-1.5 rounded-xl text-xs text-white ${accentClasses.bg}`}><Plus className="w-3 h-3 inline" /> Add Skill</button>
                  </div>
                </SectionCard>

                <SectionCard title="Projects" right={<button className={`px-3 py-1.5 rounded-lg text-xs text-white ${accentClasses.bg}`} onClick={()=>addItem("projects", { title:"New Project", period:"2025", description:"", tech:[], link:"" })}><Plus className="w-3 h-3 inline" /> Add</button>}>
                  <div className="grid gap-4">
                    {data.projects.map((p, i) => (
                      <div key={i} className="grid md:grid-cols-2 gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50">
                        <Text value={p.title} onChange={e=>update(["projects", i, "title"], e.target.value)} placeholder="Title" />
                        <Text value={p.period} onChange={e=>update(["projects", i, "period"], e.target.value)} placeholder="Period" />
                        <TextArea value={p.description} onChange={e=>update(["projects", i, "description"], e.target.value)} placeholder="What did you build? Impact?" />
                        <Text value={(p.tech||[]).join(", ")} onChange={e=>update(["projects", i, "tech"], e.target.value.split(",").map(s=>s.trim()).filter(Boolean))} placeholder="Tech (comma-separated)" />
                        <Text value={p.link||""} onChange={e=>update(["projects", i, "link"], e.target.value)} placeholder="Live/Repo URL" />
                        <div className="flex items-center"><button onClick={()=>removeItem("projects", i)} className="px-3 py-2 rounded-lg border border-slate-300"><Trash2 className="w-4 h-4" /></button></div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Experience" right={<button className={`px-3 py-1.5 rounded-lg text-xs text-white ${accentClasses.bg}`} onClick={()=>addItem("experience", { org:"Company", title:"Role", period:"2025", points:["Impact bullet point"] })}><Plus className="w-3 h-3 inline" /> Add</button>}>
                  <div className="grid gap-4">
                    {data.experience.map((e, i) => (
                      <div key={i} className="grid gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50">
                        <div className="grid md:grid-cols-3 gap-3">
                          <Text value={e.org} onChange={ev=>update(["experience", i, "org"], ev.target.value)} placeholder="Organization" />
                          <Text value={e.title} onChange={ev=>update(["experience", i, "title"], ev.target.value)} placeholder="Title" />
                          <Text value={e.period} onChange={ev=>update(["experience", i, "period"], ev.target.value)} placeholder="Period" />
                        </div>
                        <div className="grid gap-2">
                          {(e.points||[]).map((pt, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <input value={pt} onChange={ev=>update(["experience", i, "points", j], ev.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-slate-300" />
                              <button onClick={()=>update(["experience", i, "points"], e.points.filter((_, k)=>k!==j))} className="px-3 py-2 rounded-lg border border-slate-300"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          ))}
                          <button onClick={()=>update(["experience", i, "points"], [...(e.points||[]), "New bullet point with measurable impact"]) } className={`px-3 py-1.5 rounded-xl text-xs text-white ${accentClasses.bg}`}><Plus className="w-3 h-3 inline" /> Add Bullet</button>
                        </div>
                        <div><button onClick={()=>removeItem("experience", i)} className="px-3 py-2 rounded-lg border border-slate-300"><Trash2 className="w-4 h-4" /></button></div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Education" right={<button className={`px-3 py-1.5 rounded-lg text-xs text-white ${accentClasses.bg}`} onClick={()=>addItem("education", { inst:"Institute", degree:"Program (Year)", details:"CGPA" })}><Plus className="w-3 h-3 inline" /> Add</button>}>
                  <div className="grid gap-4">
                    {data.education.map((ed, i) => (
                      <div key={i} className="grid md:grid-cols-3 gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50">
                        <Text value={ed.inst} onChange={e=>update(["education", i, "inst"], e.target.value)} placeholder="Institute" />
                        <Text value={ed.degree} onChange={e=>update(["education", i, "degree"], e.target.value)} placeholder="Degree / Years" />
                        <Text value={ed.details||""} onChange={e=>update(["education", i, "details"], e.target.value)} placeholder="CGPA / Notes" />
                        <div className="md:col-span-3"><button onClick={()=>removeItem("education", i)} className="px-3 py-2 rounded-lg border border-slate-300"><Trash2 className="w-4 h-4" /></button></div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

              </div>
            </div>

            {/* Right: Preview */}
            <div className={activeTab === "preview" ? "block" : "hidden xl:block"}>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <div className="text-sm text-slate-600">Live Preview</div>
                  <div className="flex gap-2">
                    <button onClick={() => setActiveTab("preview")} className={`px-3 py-1.5 rounded-lg text-xs ${accentClasses.bg} text-white`}>Refresh</button>
                  </div>
                </div>
                <iframe title="preview" srcDoc={liveHTML} className="w-full h-[70vh] rounded-b-2xl" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 text-center text-sm text-slate-500">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border">
            <span>Pro tip:</span>
            <span>Click <strong>Export HTML</strong>, drop it into Vercel/Netlify — you have a site in ~2 minutes.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TwoMinutePortfolioGenerator />
  </React.StrictMode>
);
