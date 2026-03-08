import { useState, useRef, useCallback } from "react";

const NICHES = ["Healthcare / Clinic","SaaS / Tech","Gym / Fitness","Restaurant / Food","Online Coaching","Ecommerce / Store","Law Firm","Real Estate","Education / Courses","Digital Agency","Dental Clinic","Yoga / Wellness"];

const ALL_SECTIONS = ["header","hero","strip","features","team","offer","pricing","social","footer"];

const SECTION_LABELS = { header:"🏷 Header", hero:"🦸 Hero", strip:"📢 Strip", features:"⚡ Features", team:"👥 Team", offer:"🔥 Offer", pricing:"💰 Pricing", social:"📱 Social", footer:"📞 Footer" };

const defaultData = {
  brand_name:"YourBrand", tagline:"Your Tagline Here", badge:"NEW ANNOUNCEMENT",
  headline:"Enter a niche to generate your perfect email",
  subtext:"Click Generate and watch your email come to life with AI-powered copy tailored to your industry.",
  cta_text:"Get Started Today", strip_msg:"Special offer available for a limited time", expiry:"Dec 31, 2025",
  features:[
    {icon:"⚡",title:"Feature One",desc:"Describe your first key benefit or service here."},
    {icon:"🎯",title:"Feature Two",desc:"Describe your second key benefit or service here."},
    {icon:"💎",title:"Feature Three",desc:"Describe your third key benefit or service here."},
  ],
  team:[
    {name:"Team Member 1",role:"Role / Title",initial:"T"},
    {name:"Team Member 2",role:"Role / Title",initial:"M"},
    {name:"Team Member 3",role:"Role / Title",initial:"M"},
  ],
  offer_headline:"Limited Time Offer Headline",
  offer_desc:"Describe your special promotion or deal here. Make it compelling and time-sensitive.",
  offer_cta:"Claim Your Offer",
  pricing:[
    {name:"Starter",price:"$29",billing:"mo",features:"✓ Feature 1\n✓ Feature 2\n✓ Feature 3"},
    {name:"Pro",price:"$79",billing:"mo",features:"✓ Feature 1\n✓ Feature 2\n✓ Feature 3\n✓ Feature 4"},
    {name:"Enterprise",price:"$149",billing:"mo",features:"✓ Everything\n✓ Priority Support\n✓ Custom Setup"},
  ],
  address:"123 Business St, Your City, Country", phone:"+1 (555) 000-0000", email:"hello@yourbrand.com",
};

const THEMES = {
  dark:    {id:"dark",   label:"🌑 Dark",    hdrBg:"#0a0f1e", heroBg:"linear-gradient(135deg,#0a0f1e 0%,#1a2744 55%,ACC 130%)", featBg:"#fff",    fCardBg:"#f8fafc",fCardBd:"#e2e8f0",teamBg:"#f8fafc",tCardBg:"#fff",   offerBg:"linear-gradient(135deg,#0a0f1e,#1a2744)",  priceBg:"#fff",   socialBg:"#0a0f1e",ftrBg:"#020617", heroTxt:"#fff",   heroSub:"#94a3b8",bodyTxt:"#0f172a",muteTxt:"#64748b",cardBd:"#e2e8f0",hdrTxt:"#fff"},
  light:   {id:"light",  label:"☀️ Light",   hdrBg:"#ffffff", heroBg:"linear-gradient(135deg,#e0f2fe 0%,#bae6fd 55%,ACC 130%)", featBg:"#f8fafc", fCardBg:"#fff",   fCardBd:"#e2e8f0",teamBg:"#fff",  tCardBg:"#f8fafc",offerBg:"linear-gradient(135deg,#1e3a5f,#0f172a)",  priceBg:"#f8fafc",socialBg:"#1e293b",ftrBg:"#0f172a", heroTxt:"#0f172a",heroSub:"#475569",bodyTxt:"#0f172a",muteTxt:"#64748b",cardBd:"#e2e8f0",hdrTxt:"#0f172a"},
  bold:    {id:"bold",   label:"⚡ Bold",    hdrBg:"ACC",     heroBg:"linear-gradient(135deg,ACC 0%,#0f172a 100%)",              featBg:"#0f172a", fCardBg:"#1e293b",fCardBd:"#334155",teamBg:"#1e293b",tCardBg:"#0f172a",offerBg:"linear-gradient(135deg,ACC,#7c3aed)",        priceBg:"#0f172a",socialBg:"#1e293b",ftrBg:"#020617", heroTxt:"#fff",   heroSub:"rgba(255,255,255,.75)",bodyTxt:"#f1f5f9",muteTxt:"#94a3b8",cardBd:"#334155",hdrTxt:"#fff"},
  minimal: {id:"minimal",label:"🤍 Minimal", hdrBg:"#ffffff", heroBg:"#ffffff",                                                  featBg:"#ffffff", fCardBg:"#f9fafb",fCardBd:"#f3f4f6",teamBg:"#f9fafb",tCardBg:"#fff",   offerBg:"#f9fafb",                                    priceBg:"#ffffff",socialBg:"#f3f4f6",ftrBg:"#f3f4f6", heroTxt:"#111827",heroSub:"#6b7280",bodyTxt:"#111827",muteTxt:"#6b7280",cardBd:"#f3f4f6",hdrTxt:"#111827"},
  neon:    {id:"neon",   label:"🟢 Neon",    hdrBg:"#020617", heroBg:"linear-gradient(135deg,#020617 0%,#0f172a 60%,ACC 140%)", featBg:"#020617", fCardBg:"#0a0f1e",fCardBd:"ACC",    teamBg:"#0a0f1e",tCardBg:"#020617",offerBg:"linear-gradient(135deg,#020617,#0f172a)",    priceBg:"#020617",socialBg:"#0a0f1e",ftrBg:"#000",    heroTxt:"#fff",   heroSub:"#94a3b8",bodyTxt:"#e2e8f0",muteTxt:"#64748b",cardBd:"ACC",   hdrTxt:"#fff"},
  warm:    {id:"warm",   label:"🔥 Warm",    hdrBg:"#1c0a00", heroBg:"linear-gradient(135deg,#1c0a00 0%,#7c2d12 55%,ACC 130%)", featBg:"#fff7ed", fCardBg:"#fff",   fCardBd:"#fed7aa",teamBg:"#fff7ed",tCardBg:"#fff",   offerBg:"linear-gradient(135deg,#1c0a00,#7c2d12)",   priceBg:"#fff7ed",socialBg:"#1c0a00",ftrBg:"#0c0500", heroTxt:"#fff",   heroSub:"#fde8d0",bodyTxt:"#1c0a00",muteTxt:"#92400e",cardBd:"#fed7aa",hdrTxt:"#fff"},
};
const FONTS = {
  modern:{id:"modern",label:"Modern",css:"'Segoe UI',system-ui,sans-serif"},
  elegant:{id:"elegant",label:"Serif",css:"Georgia,'Times New Roman',serif"},
  mono:{id:"mono",label:"Mono",css:"'Courier New',Courier,monospace"},
  rounded:{id:"rounded",label:"Rounded",css:"'Trebuchet MS',sans-serif"},
  sharp:{id:"sharp",label:"Sharp",css:"Impact,'Arial Narrow',sans-serif"},
};
const BTN_SHAPES = {pill:{id:"pill",label:"Pill",r:"100px"},rounded:{id:"rounded",label:"Rounded",r:"10px"},square:{id:"square",label:"Square",r:"4px"},sharp:{id:"sharp",label:"Sharp",r:"0px"}};
const CARD_STYLES = {soft:{id:"soft",label:"Soft",r:"14px",sh:"none"},card:{id:"card",label:"Card",r:"8px",sh:"0 4px 16px rgba(0,0,0,0.08)"},flat:{id:"flat",label:"Flat",r:"0px",sh:"none"},float:{id:"float",label:"Float",r:"16px",sh:"0 8px 32px rgba(0,0,0,0.15)"}};

const tc = (th, k, a) => { const v=th[k]; return typeof v==="string"?v.replace(/ACC/g,a):v; };
const mx = (a,op) => a+Math.round(op*255).toString(16).padStart(2,"0");

// ─── SECTION RENDERERS ────────────────────────────────────────────────────────
function SectionRenderer({ id, data, accent, design }) {
  const a=accent, th=THEMES[design.theme]||THEMES.dark;
  const ff=FONTS[design.font]?.css||FONTS.modern.css;
  const br=BTN_SHAPES[design.btnShape]?.r||"100px";
  const cr=CARD_STYLES[design.cardStyle]?.r||"14px";
  const cs=CARD_STYLES[design.cardStyle]?.sh||"none";
  const sp=design.layout==="spacious"?"52px 40px":design.layout==="compact"?"26px 22px":"40px 32px";
  const T=(k)=>tc(th,k,a), M=(op)=>mx(a,op);
  const heroLight=design.theme==="minimal"||design.theme==="light";

  if (id==="header") return (
    <div style={{background:T("hdrBg"),padding:design.layout==="compact"?"13px 22px":"18px 32px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:design.theme==="minimal"?`2px solid ${a}`:"none"}}>
      <div>
        <div style={{color:T("hdrTxt"),fontWeight:800,fontSize:18,letterSpacing:-0.5,fontFamily:ff}}>{data.brand_name}</div>
        <div style={{color:design.theme==="minimal"?"#9ca3af":"#475569",fontSize:10,marginTop:1}}>{data.tagline}</div>
      </div>
      <div style={{background:design.theme==="minimal"?a:design.theme==="light"?M(0.15):"#1e293b",borderRadius:cr==="0px"?"4px":"8px",width:42,height:42,display:"flex",alignItems:"center",justifyContent:"center",color:design.theme==="minimal"?"#fff":a,fontSize:19,fontWeight:800}}>
        {data.brand_name?.charAt(0)||"B"}
      </div>
    </div>
  );

  if (id==="hero") return (
    <div style={{background:T("heroBg"),padding:design.layout==="compact"?"34px 26px 28px":"52px 36px 44px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      {design.heroStyle!=="minimal"&&<>
        <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,background:M(0.1),borderRadius:"50%",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:-30,left:-30,width:130,height:130,background:M(0.07),pointerEvents:"none",borderRadius:"50%"}}/>
      </>}
      <div style={{display:"inline-block",background:M(0.18),border:`1px solid ${M(0.38)}`,color:a,fontSize:10,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",padding:"5px 16px",borderRadius:br,marginBottom:18}}>🚀 {data.badge}</div>
      <div style={{color:heroLight?T("heroTxt"):"#fff",fontSize:design.layout==="compact"?22:28,fontWeight:900,lineHeight:1.2,letterSpacing:-0.8,marginBottom:14,fontFamily:ff}}>{data.headline}</div>
      <div style={{color:heroLight?T("heroSub"):"#94a3b8",fontSize:14,lineHeight:1.65,maxWidth:460,margin:"0 auto 28px"}}>{data.subtext}</div>
      <a href="#" style={{display:"inline-block",background:a,color:"#fff",textDecoration:"none",fontSize:14,fontWeight:800,padding:"14px 34px",borderRadius:br}}>{data.cta_text} →</a>
    </div>
  );

  if (id==="strip") return (
    <div style={{background:design.theme==="minimal"?"#fff":"#f0fdf4",borderLeft:"4px solid #22c55e",padding:"12px 26px",display:"flex",alignItems:"center",gap:10}}>
      <span>✅</span>
      <span style={{color:"#166534",fontSize:12,fontWeight:600}}>{data.strip_msg} — Valid until {data.expiry}</span>
    </div>
  );

  if (id==="features") return (
    <div style={{padding:sp,background:T("featBg")}}>
      <div style={{fontSize:10,fontWeight:800,letterSpacing:3,textTransform:"uppercase",color:a,marginBottom:6}}>Why Choose Us</div>
      <div style={{fontSize:22,fontWeight:900,color:T("bodyTxt"),letterSpacing:-0.5,marginBottom:22,fontFamily:ff}}>What Makes Us Different</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {(data.features||[]).map((f,i)=>(
          <div key={i} style={{background:T("fCardBg"),border:`1px solid ${T("fCardBd")}`,borderRadius:cr,padding:"18px 14px",boxShadow:cs}}>
            <div style={{width:38,height:38,background:M(0.14),borderRadius:cr==="0px"?"4px":"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,marginBottom:10}}>{f.icon}</div>
            <div style={{fontSize:13,fontWeight:700,color:T("bodyTxt"),marginBottom:4}}>{f.title}</div>
            <div style={{fontSize:11,color:T("muteTxt"),lineHeight:1.6}}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );

  if (id==="team") return (
    <div style={{padding:sp,background:T("teamBg")}}>
      <div style={{fontSize:10,fontWeight:800,letterSpacing:3,textTransform:"uppercase",color:a,marginBottom:6}}>Our Team</div>
      <div style={{fontSize:22,fontWeight:900,color:T("bodyTxt"),marginBottom:22,letterSpacing:-0.5,fontFamily:ff}}>Meet the Experts</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {(data.team||[]).map((m,i)=>(
          <div key={i} style={{background:T("tCardBg"),borderRadius:cr,padding:"18px 12px",textAlign:"center",border:`1px solid ${T("cardBd")}`,boxShadow:cs}}>
            <div style={{width:60,height:60,borderRadius:design.avatarShape==="square"?cr:"50%",background:`linear-gradient(135deg,${a},#0f172a)`,margin:"0 auto 10px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:20,fontWeight:800}}>{m.initial||m.name?.charAt(0)||"?"}</div>
            <div style={{fontSize:13,fontWeight:700,color:T("bodyTxt")}}>{m.name}</div>
            <div style={{fontSize:11,color:a,fontWeight:600,marginTop:3}}>{m.role}</div>
          </div>
        ))}
      </div>
    </div>
  );

  if (id==="offer") return (
    <div style={{background:T("offerBg"),padding:sp,textAlign:"center"}}>
      <div style={{display:"inline-block",background:"#fef08a",color:"#713f12",fontSize:10,fontWeight:800,letterSpacing:2,textTransform:"uppercase",padding:"5px 14px",borderRadius:br,marginBottom:14}}>🔥 Limited Time</div>
      <div style={{color:design.theme==="minimal"?T("bodyTxt"):"#fff",fontSize:26,fontWeight:900,letterSpacing:-0.8,marginBottom:10,fontFamily:ff}}>{data.offer_headline}</div>
      <div style={{color:design.theme==="minimal"?T("muteTxt"):"#94a3b8",fontSize:14,lineHeight:1.6,marginBottom:22,maxWidth:440,margin:"0 auto 22px"}}>{data.offer_desc}</div>
      <a href="#" style={{display:"inline-block",background:design.offerBtnColor||"#fbbf24",color:"#0f172a",textDecoration:"none",fontSize:14,fontWeight:900,padding:"14px 34px",borderRadius:br}}>{data.offer_cta}</a>
    </div>
  );

  if (id==="pricing") return (
    <div style={{padding:sp,background:T("priceBg")}}>
      <div style={{fontSize:10,fontWeight:800,letterSpacing:3,textTransform:"uppercase",color:a,marginBottom:6}}>Pricing</div>
      <div style={{fontSize:22,fontWeight:900,color:T("bodyTxt"),letterSpacing:-0.5,marginBottom:22,fontFamily:ff}}>Simple, Transparent Pricing</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {(data.pricing||[]).map((p,i)=>(
          <div key={i} style={{border:`2px solid ${i===1?a:T("cardBd")}`,borderRadius:cr,padding:"20px 12px",textAlign:"center",background:i===1?M(0.08):T("fCardBg"),position:"relative",boxShadow:i===1?cs:"none"}}>
            {i===1&&<div style={{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:a,color:"#fff",fontSize:9,fontWeight:800,padding:"3px 10px",borderRadius:br,whiteSpace:"nowrap"}}>⭐ POPULAR</div>}
            <div style={{fontSize:11,fontWeight:700,color:T("muteTxt"),textTransform:"uppercase",letterSpacing:1,marginBottom:7}}>{p.name}</div>
            <div style={{fontSize:28,fontWeight:900,color:T("bodyTxt"),letterSpacing:-1}}>{p.price}<span style={{fontSize:11,fontWeight:500,color:T("muteTxt")}}>/{p.billing}</span></div>
            <div style={{fontSize:11,color:T("muteTxt"),lineHeight:2,margin:"12px 0 14px",textAlign:"left",whiteSpace:"pre-line"}}>{p.features}</div>
            <div style={{background:i===1?a:["dark","neon","bold","warm"].includes(design.theme)?"#334155":"#0f172a",color:"#fff",fontSize:12,fontWeight:700,padding:"9px",borderRadius:br}}>Get Started</div>
          </div>
        ))}
      </div>
    </div>
  );

  if (id==="social") return (
    <div style={{background:T("socialBg"),padding:design.layout==="compact"?"22px":"30px",textAlign:"center"}}>
      <div style={{color:design.theme==="minimal"?"#9ca3af":"#64748b",fontSize:12,marginBottom:14}}>Follow us for updates & exclusive content</div>
      <div style={{display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
        {["📸 Instagram","👍 Facebook","▶️ YouTube","🐦 Twitter/X"].map((s,i)=>(
          <div key={i} style={{background:design.theme==="minimal"?"#f3f4f6":"#1e293b",border:`1px solid ${design.theme==="minimal"?"#e5e7eb":"#334155"}`,color:design.theme==="minimal"?"#374151":"#94a3b8",fontSize:11,fontWeight:600,padding:"7px 14px",borderRadius:br}}>{s}</div>
        ))}
      </div>
    </div>
  );

  if (id==="footer") return (
    <div style={{background:T("ftrBg"),padding:design.layout==="compact"?"18px 22px":"26px 30px",textAlign:"center"}}>
      <div style={{color:"#475569",fontSize:11,lineHeight:2}}>
        <div style={{fontWeight:700,color:"#64748b"}}>{data.brand_name}</div>
        <div>{data.address}</div>
        <div>📞 {data.phone} · ✉️ <span style={{color:a}}>{data.email}</span></div>
        <div style={{marginTop:8}}><span style={{color:a}}>Unsubscribe</span> · <span style={{color:a}}>Privacy</span> · <span style={{color:a}}>Website</span></div>
        <div style={{marginTop:6,color:"#334155"}}>© 2025 {data.brand_name}. All rights reserved.</div>
      </div>
    </div>
  );
  return null;
}

// ─── DRAGGABLE EMAIL PREVIEW ─────────────────────────────────────────────────
function DraggableEmailPreview({ data, accent, design, sectionOrder, setSectionOrder }) {
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const dragStartIdx = useRef(null);
  const itemRefs = useRef([]);
  const containerRef = useRef(null);

  const visibleSections = sectionOrder.filter(s => design.sections?.[s] !== false);

  const getIndexFromY = useCallback((clientY) => {
    const rects = itemRefs.current.map(r => r?.getBoundingClientRect());
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (!r) continue;
      const mid = r.top + r.height / 2;
      if (clientY < mid) return i;
    }
    return rects.length - 1;
  }, []);

  const onPointerDown = useCallback((e, idx) => {
    // Only start drag from the handle
    if (!e.target.closest("[data-drag-handle]")) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartIdx.current = idx;
    dragStartY.current = e.clientY;
    setDragIdx(idx);
    setOverIdx(idx);
    setIsDragging(true);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    const newOver = getIndexFromY(e.clientY);
    setOverIdx(newOver);
  }, [isDragging, getIndexFromY]);

  const onPointerUp = useCallback((e) => {
    if (!isDragging) return;
    const fromIdx = dragIdx;
    const toIdx = overIdx;
    if (fromIdx !== null && toIdx !== null && fromIdx !== toIdx) {
      setSectionOrder(prev => {
        const vis = prev.filter(s => design.sections?.[s] !== false);
        const hidden = prev.filter(s => design.sections?.[s] === false);
        const next = [...vis];
        const [moved] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, moved);
        // Merge hidden back in original relative positions
        return [...next, ...hidden];
      });
    }
    setDragIdx(null);
    setOverIdx(null);
    setIsDragging(false);
    dragStartIdx.current = null;
  }, [isDragging, dragIdx, overIdx, setSectionOrder, design.sections]);

  return (
    <div ref={containerRef} style={{ fontFamily: FONTS[design.font]?.css||FONTS.modern.css, background:"#fff", borderRadius:design.emailRadius||16, overflow:"hidden", maxWidth:640, margin:"0 auto", boxShadow:"0 20px 60px rgba(0,0,0,0.3)", userSelect:"none" }}>
      {visibleSections.map((id, idx) => {
        const isDraggingThis = isDragging && dragIdx === idx;
        const isDropTarget = isDragging && overIdx === idx && dragIdx !== idx;
        return (
          <div
            key={id}
            ref={el => itemRefs.current[idx] = el}
            onPointerDown={e => onPointerDown(e, idx)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{
              position: "relative",
              opacity: isDraggingThis ? 0.4 : 1,
              transition: isDragging ? "none" : "opacity .2s",
              outline: isDropTarget ? `2px solid ${accent}` : isDraggingThis ? `2px dashed ${accent}` : "none",
              outlineOffset: -2,
            }}
          >
            {/* Drop indicator line */}
            {isDropTarget && dragIdx > idx && (
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:accent, zIndex:10, borderRadius:2 }} />
            )}

            {/* Drag handle overlay */}
            <div
              data-drag-handle="true"
              style={{
                position:"absolute", top:0, right:0, zIndex:20,
                background: isDraggingThis ? accent : "rgba(0,0,0,0.55)",
                padding:"4px 8px",
                display:"flex", alignItems:"center", gap:4,
                cursor: isDragging ? "grabbing" : "grab",
                borderBottomLeftRadius:6,
                opacity: isDragging && !isDraggingThis ? 0 : 1,
                transition:"opacity .15s, background .15s",
                touchAction:"none",
              }}
            >
              <span style={{ color:"#fff", fontSize:9, fontWeight:700, letterSpacing:0.5, pointerEvents:"none" }}>{SECTION_LABELS[id]}</span>
              <span style={{ color:"rgba(255,255,255,0.7)", fontSize:13, lineHeight:1, pointerEvents:"none" }}>⠿</span>
            </div>

            {isDropTarget && dragIdx < idx && (
              <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:accent, zIndex:10, borderRadius:2 }} />
            )}

            <SectionRenderer id={id} data={data} accent={accent} design={design} />
          </div>
        );
      })}
    </div>
  );
}

// ─── SIDEBAR HELPERS ─────────────────────────────────────────────────────────
function Accordion({ title, emoji, children, open:def=false }) {
  const [open,setOpen]=useState(def);
  return (
    <div style={{border:"1px solid #1e293b",borderRadius:9,overflow:"hidden",marginBottom:1}}>
      <button onClick={()=>setOpen(!open)} style={{width:"100%",background:open?"#101827":"#080e1a",border:"none",color:"#cbd5e1",padding:"10px 13px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:700}}>
        <span>{emoji} {title}</span><span style={{color:"#334155",fontSize:9}}>{open?"▲":"▼"}</span>
      </button>
      {open&&<div style={{padding:"12px 13px",background:"#080e1a",display:"flex",flexDirection:"column",gap:9}}>{children}</div>}
    </div>
  );
}

function Pills({ opts, val, onChange, cols=4 }) {
  return (
    <div style={{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:5}}>
      {opts.map(o=>(
        <button key={o.id} onClick={()=>onChange(o.id)} style={{background:val===o.id?"#0ea5e9":"#0f172a",border:`1px solid ${val===o.id?"#0ea5e9":"#1e293b"}`,color:val===o.id?"#fff":"#64748b",padding:"7px 3px",borderRadius:7,cursor:"pointer",fontFamily:"inherit",fontSize:10,fontWeight:700,transition:"all .12s"}}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [niche,setNiche]=useState("");
  const [brandName,setBrandName]=useState("");
  const [accent,setAccent]=useState("#0ea5e9");
  const [emailType,setEmailType]=useState("promotional");
  const [data,setData]=useState(defaultData);
  const [loading,setLoading]=useState(false);
  const [status,setStatus]=useState("");
  const [copied,setCopied]=useState(false);
  const [view,setView]=useState("preview");
  const [tab,setTab]=useState("generate");
  const [sectionOrder,setSectionOrder]=useState([...ALL_SECTIONS]);
  const [design,setDesign]=useState({
    theme:"dark",font:"modern",heroStyle:"gradient",btnShape:"pill",
    cardStyle:"soft",layout:"standard",avatarShape:"circle",emailRadius:16,
    offerBtnColor:"#fbbf24",
    sections:Object.fromEntries(ALL_SECTIONS.map(s=>[s,true]))
  });

  const ACCENT_LIST=["#0ea5e9","#10b981","#f59e0b","#ef4444","#8b5cf6","#ec4899","#f97316","#14b8a6","#6366f1","#84cc16","#06b6d4","#a855f7"];
  const setD=(k,v)=>setDesign(p=>({...p,[k]:v}));
  const toggleSec=(s)=>setDesign(p=>({...p,sections:{...p.sections,[s]:!p.sections[s]}}));
  const upd=(k,v)=>setData(p=>({...p,[k]:v}));
  const updF=(i,k,v)=>{const u=[...data.features];u[i]={...u[i],[k]:v};setData(p=>({...p,features:u}));};
  const updT=(i,k,v)=>{const u=[...data.team];u[i]={...u[i],[k]:v,initial:k==="name"?v.charAt(0):u[i].initial};setData(p=>({...p,team:u}));};
  const updP=(i,k,v)=>{const u=[...data.pricing];u[i]={...u[i],[k]:v};setData(p=>({...p,pricing:u}));};

  // Reorder in sidebar too
  const moveSec=(from,to)=>{
    setSectionOrder(prev=>{
      const next=[...prev];
      const [m]=next.splice(from,1);
      next.splice(to,0,m);
      return next;
    });
  };

  async function generate() {
    if(!niche.trim()){setStatus("⚠️ Enter a niche first!");setTimeout(()=>setStatus(""),3000);return;}
    setLoading(true);setStatus("🤖 AI crafting your template...");
    const prompt=`Elite email copywriter. Generate for "${niche}" business, type "${emailType}", brand "${brandName||niche+" Co"}".
Return ONLY JSON no markdown:
{"brand_name":"catchy name","tagline":"tagline max 6 words","badge":"2-4 words","headline":"headline max 12 words","subtext":"1-2 sentences","cta_text":"3-5 word CTA","strip_msg":"urgency max 10 words","expiry":"Month DD YYYY","features":[{"icon":"emoji","title":"name","desc":"2 sentences"},{"icon":"emoji","title":"name","desc":"2 sentences"},{"icon":"emoji","title":"name","desc":"2 sentences"}],"team":[{"name":"Full Name","role":"Title","initial":"X"},{"name":"Full Name","role":"Title","initial":"X"},{"name":"Full Name","role":"Title","initial":"X"}],"offer_headline":"offer max 10 words","offer_desc":"2 sentence urgency","offer_cta":"3-5 word CTA","pricing":[{"name":"plan","price":"$XX","billing":"mo","features":"✓ f1\n✓ f2\n✓ f3"},{"name":"plan","price":"$XX","billing":"mo","features":"✓ f1\n✓ f2\n✓ f3\n✓ f4"},{"name":"plan","price":"$XX","billing":"mo","features":"✓ f1\n✓ f2\n✓ f3\n✓ f4\n✓ f5"}],"address":"123 Street, City, Country","phone":"+1 (555) 000-0000","email":"hello@brand.com"}`;
    try {
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})});
      const j=await r.json();
      const parsed=JSON.parse((j.content?.[0]?.text||"").match(/\{[\s\S]*\}/)[0]);
      setData(parsed);
      setStatus("✅ Done! Template ready.");setTimeout(()=>setStatus(""),3000);
    } catch {setStatus("❌ Failed. Try again.");setTimeout(()=>setStatus(""),4000);}
    setLoading(false);
  }

  function buildFullHTML() {
    const a = accent;
    const th = THEMES[design.theme] || THEMES.dark;
    const ff = FONTS[design.font]?.css || FONTS.modern.css;
    const br = BTN_SHAPES[design.btnShape]?.r || "100px";
    const cr = CARD_STYLES[design.cardStyle]?.r || "14px";
    const T = (k) => tc(th, k, a);
    const M = (op) => mx(a, op);
    const sp = design.layout==="spacious"?"52px 40px":design.layout==="compact"?"26px 22px":"40px 32px";
    const vis = sectionOrder.filter(s => design.sections?.[s] !== false);

    const sectionHTML = {
      header: `
  <!-- HEADER -->
  <div style="background:${T("hdrBg")};padding:18px 32px;display:flex;justify-content:space-between;align-items:center">
    <div>
      <div style="color:${T("hdrTxt")};font-weight:800;font-size:18px;font-family:${ff}">${data.brand_name}</div>
      <div style="color:#475569;font-size:10px;margin-top:1px">${data.tagline}</div>
    </div>
    <div style="background:#1e293b;border-radius:8px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:${a};font-size:19px;font-weight:800">${data.brand_name?.charAt(0)||"B"}</div>
  </div>`,

      hero: `
  <!-- HERO -->
  <div style="background:${T("heroBg")};padding:52px 36px 44px;text-align:center;position:relative;overflow:hidden">
    <div style="display:inline-block;background:${M(0.18)};border:1px solid ${M(0.38)};color:${a};font-size:10px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;padding:5px 16px;border-radius:${br};margin-bottom:18px">🚀 ${data.badge}</div>
    <h1 style="color:#fff;font-size:28px;font-weight:900;line-height:1.2;letter-spacing:-0.8px;margin:0 0 14px;font-family:${ff}">${data.headline}</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.65;max-width:460px;margin:0 auto 28px">${data.subtext}</p>
    <a href="{{cta_link}}" style="display:inline-block;background:${a};color:#fff;text-decoration:none;font-size:14px;font-weight:800;padding:14px 34px;border-radius:${br}">${data.cta_text} →</a>
  </div>`,

      strip: `
  <!-- ANNOUNCEMENT STRIP -->
  <div style="background:#f0fdf4;border-left:4px solid #22c55e;padding:12px 26px;display:flex;align-items:center;gap:10px">
    <span>✅</span>
    <span style="color:#166534;font-size:12px;font-weight:600">${data.strip_msg} — Valid until ${data.expiry}</span>
  </div>`,

      features: `
  <!-- FEATURES -->
  <div style="padding:${sp};background:${T("featBg")}">
    <div style="font-size:10px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${a};margin-bottom:6px">Why Choose Us</div>
    <h2 style="font-size:22px;font-weight:900;color:${T("bodyTxt")};letter-spacing:-0.5px;margin:0 0 22px;font-family:${ff}">What Makes Us Different</h2>
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
    ${(data.features||[]).map(f=>`<td width="33%" style="vertical-align:top;padding:0 6px">
      <div style="background:${T("fCardBg")};border:1px solid ${T("fCardBd")};border-radius:${cr};padding:18px 14px">
        <div style="font-size:24px;margin-bottom:10px">${f.icon}</div>
        <div style="font-size:13px;font-weight:700;color:${T("bodyTxt")};margin-bottom:4px">${f.title}</div>
        <div style="font-size:11px;color:${T("muteTxt")};line-height:1.6">${f.desc}</div>
      </div></td>`).join("")}
    </tr></table>
  </div>`,

      team: `
  <!-- TEAM -->
  <div style="padding:${sp};background:${T("teamBg")}">
    <div style="font-size:10px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${a};margin-bottom:6px">Our Team</div>
    <h2 style="font-size:22px;font-weight:900;color:${T("bodyTxt")};margin:0 0 22px;font-family:${ff}">Meet the Experts</h2>
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
    ${(data.team||[]).map(m=>`<td width="33%" style="vertical-align:top;padding:0 6px">
      <div style="background:${T("tCardBg")};border-radius:${cr};padding:18px 12px;text-align:center;border:1px solid ${T("cardBd")}">
        <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,${a},#0f172a);margin:0 auto 10px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px;font-weight:800">${m.initial||m.name?.charAt(0)||"?"}</div>
        <div style="font-size:13px;font-weight:700;color:${T("bodyTxt")}">${m.name}</div>
        <div style="font-size:11px;color:${a};font-weight:600;margin-top:3px">${m.role}</div>
      </div></td>`).join("")}
    </tr></table>
  </div>`,

      offer: `
  <!-- OFFER -->
  <div style="background:${T("offerBg")};padding:${sp};text-align:center">
    <div style="display:inline-block;background:#fef08a;color:#713f12;font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;padding:5px 14px;border-radius:${br};margin-bottom:14px">🔥 Limited Time</div>
    <h2 style="color:#fff;font-size:26px;font-weight:900;letter-spacing:-0.8px;margin:0 0 10px;font-family:${ff}">${data.offer_headline}</h2>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 auto 22px;max-width:440px">${data.offer_desc}</p>
    <a href="{{offer_link}}" style="display:inline-block;background:${design.offerBtnColor||"#fbbf24"};color:#0f172a;text-decoration:none;font-size:14px;font-weight:900;padding:14px 34px;border-radius:${br}">${data.offer_cta}</a>
  </div>`,

      pricing: `
  <!-- PRICING -->
  <div style="padding:${sp};background:${T("priceBg")}">
    <div style="font-size:10px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${a};margin-bottom:6px">Pricing</div>
    <h2 style="font-size:22px;font-weight:900;color:${T("bodyTxt")};margin:0 0 22px;font-family:${ff}">Simple, Transparent Pricing</h2>
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
    ${(data.pricing||[]).map((p,i)=>`<td width="33%" style="vertical-align:top;padding:0 6px">
      <div style="border:2px solid ${i===1?a:T("cardBd")};border-radius:${cr};padding:20px 12px;text-align:center;background:${i===1?M(0.08):T("fCardBg")};position:relative">
        ${i===1?`<div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:${a};color:#fff;font-size:9px;font-weight:800;padding:3px 10px;border-radius:${br};white-space:nowrap">⭐ POPULAR</div>`:""}
        <div style="font-size:11px;font-weight:700;color:${T("muteTxt")};text-transform:uppercase;margin-bottom:7px">${p.name}</div>
        <div style="font-size:28px;font-weight:900;color:${T("bodyTxt")}">${p.price}<span style="font-size:11px;color:${T("muteTxt")};font-weight:500">/${p.billing}</span></div>
        <div style="font-size:11px;color:${T("muteTxt")};line-height:2;margin:12px 0 14px;text-align:left;white-space:pre-line">${p.features}</div>
        <a href="{{pricing_link}}" style="display:block;background:${i===1?a:"#0f172a"};color:#fff;text-decoration:none;font-size:12px;font-weight:700;padding:9px;border-radius:${br};text-align:center">Get Started</a>
      </div></td>`).join("")}
    </tr></table>
  </div>`,

      social: `
  <!-- SOCIAL -->
  <div style="background:${T("socialBg")};padding:30px;text-align:center">
    <p style="color:#64748b;font-size:12px;margin:0 0 14px">Follow us for updates &amp; exclusive content</p>
    <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
      <a href="{{instagram}}" style="background:#1e293b;border:1px solid #334155;color:#94a3b8;font-size:11px;font-weight:600;padding:7px 14px;border-radius:${br};text-decoration:none">📸 Instagram</a>
      <a href="{{facebook}}" style="background:#1e293b;border:1px solid #334155;color:#94a3b8;font-size:11px;font-weight:600;padding:7px 14px;border-radius:${br};text-decoration:none">👍 Facebook</a>
      <a href="{{youtube}}" style="background:#1e293b;border:1px solid #334155;color:#94a3b8;font-size:11px;font-weight:600;padding:7px 14px;border-radius:${br};text-decoration:none">▶️ YouTube</a>
      <a href="{{twitter}}" style="background:#1e293b;border:1px solid #334155;color:#94a3b8;font-size:11px;font-weight:600;padding:7px 14px;border-radius:${br};text-decoration:none">🐦 Twitter/X</a>
    </div>
  </div>`,

      footer: `
  <!-- FOOTER -->
  <div style="background:${T("ftrBg")};padding:26px 30px;text-align:center">
    <p style="color:#475569;font-size:11px;line-height:2;margin:0">
      <strong style="color:#64748b">${data.brand_name}</strong><br>
      ${data.address}<br>
      📞 ${data.phone} · ✉️ <a href="mailto:${data.email}" style="color:${a}">${data.email}</a><br>
      <a href="{{unsubscribe}}" style="color:${a}">Unsubscribe</a> ·
      <a href="{{privacy}}" style="color:${a}">Privacy Policy</a> ·
      <a href="{{website}}" style="color:${a}">Visit Website</a><br>
      <span style="color:#334155">© 2025 ${data.brand_name}. All rights reserved.</span>
    </p>
  </div>`,
    };

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${data.brand_name} — Email</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { background:#f0f2f5; font-family:${ff}; -webkit-font-smoothing:antialiased; }
    .email-wrap { max-width:640px; margin:0 auto; background:#fff; border-radius:${design.emailRadius||16}px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.08); }
    a { text-decoration:none; }
    @media (max-width:600px) {
      .email-wrap { border-radius:0 !important; }
      table td { display:block !important; width:100% !important; padding:6px 0 !important; }
    }
  </style>
</head>
<body>
<div style="padding:24px 16px">
<div class="email-wrap">
${vis.map(s => sectionHTML[s] || "").join("\n")}
</div>
</div>
</body>
</html>`;
  }

  function downloadHTML() {
    const html = buildFullHTML();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.brand_name||"email-template").toLowerCase().replace(/\s+/g,"-")}-email.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const TabBtn=({id,label,icon})=>(
    <button onClick={()=>setTab(id)} style={{flex:1,background:tab===id?"#0ea5e9":"#0d1526",border:`1px solid ${tab===id?"#0ea5e9":"#1e293b"}`,color:tab===id?"#fff":"#475569",padding:"9px 2px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,transition:"all .15s"}}>
      {icon} {label}
    </button>
  );
  const Lbl=({c})=><span style={{fontSize:10,fontWeight:700,color:"#475569",letterSpacing:1,textTransform:"uppercase",marginBottom:5,display:"block"}}>{c}</span>;
  const Inp=({value,onChange,placeholder,style={}})=>(
    <input style={{background:"#0f172a",border:"1px solid #1e293b",color:"#e2e8f0",fontSize:12,padding:"8px 10px",borderRadius:7,width:"100%",fontFamily:"inherit",outline:"none",...style}} value={value} onChange={onChange} placeholder={placeholder}/>
  );
  const Txta=({value,onChange,placeholder,rows=3})=>(
    <textarea style={{background:"#0f172a",border:"1px solid #1e293b",color:"#e2e8f0",fontSize:11,padding:"8px 10px",borderRadius:7,width:"100%",fontFamily:"inherit",outline:"none",resize:"vertical",minHeight:rows*20}} value={value} onChange={onChange} placeholder={placeholder}/>
  );

  return (
    <div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",background:"#070d1a",minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pop{0%{transform:scale(1)}50%{transform:scale(1.06)}100%{transform:scale(1)}}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:#070d1a}::-webkit-scrollbar-thumb{background:#1e293b;border-radius:2px}
        input:focus,textarea:focus{border-color:#0ea5e9!important;outline:none}
        input::placeholder,textarea::placeholder{color:#2d3f55}
        select{background:#0f172a;border:1px solid #1e293b;color:#e2e8f0;font-size:12px;padding:8px 10px;border-radius:7px;width:100%;font-family:inherit;outline:none;appearance:none}
        .hbtn{background:none;border:1px solid #1e293b;color:#64748b;font-size:12px;font-weight:600;padding:7px 14px;border-radius:7px;cursor:pointer;font-family:inherit;transition:all .15s}
        .hbtn.on{background:#0ea5e9;border-color:#0ea5e9;color:#fff}
        .drag-row:hover .drag-row-btns{opacity:1!important}
      `}</style>

      {/* TOP BAR */}
      <div style={{background:"#060c18",borderBottom:"1px solid #111d30",padding:"11px 18px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <span style={{fontSize:17,fontWeight:900,color:"#fff"}}>⚡ <span style={{color:accent}}>AI</span>MailForge</span>
        <span style={{fontSize:9,color:"#334155",background:"#0f172a",border:"1px solid #1e293b",padding:"3px 9px",borderRadius:100}}>Claude AI</span>
        <div style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8,padding:"4px 10px",display:"flex",alignItems:"center",gap:6}}>
          <span style={{fontSize:10,color:"#64748b"}}>👆 Drag the</span>
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:13,lineHeight:1}}>⠿</span>
          <span style={{fontSize:10,color:"#64748b"}}>handle in preview to reorder</span>
        </div>
        <div style={{marginLeft:"auto",display:"flex",gap:6}}>
          <button className={`hbtn${view==="preview"?" on":""}`} onClick={()=>setView("preview")}>👁 Preview</button>
          <button className={`hbtn${view==="html"?" on":""}`} onClick={()=>setView("html")}>{"</>"} HTML</button>
        </div>
      </div>

      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        {/* SIDEBAR */}
        <div style={{width:284,minWidth:284,background:"#060c18",borderRight:"1px solid #111d30",display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{padding:"10px 10px 8px",display:"flex",gap:5,borderBottom:"1px solid #111d30",flexShrink:0}}>
            <TabBtn id="generate" label="Generate" icon="✨"/>
            <TabBtn id="design"   label="Design"   icon="🎨"/>
            <TabBtn id="edit"     label="Edit"      icon="✏️"/>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"10px",display:"flex",flexDirection:"column",gap:8}}>

            {/* ── GENERATE ── */}
            {tab==="generate"&&<>
              <div>
                <Lbl c="🎯 Business Niche"/>
                <Inp value={niche} onChange={e=>setNiche(e.target.value)} placeholder="e.g. Dental Clinic, SaaS, Gym..." style={{fontSize:13,padding:"10px 12px"}}/>
                <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:7}}>
                  {NICHES.slice(0,8).map((n,i)=><button key={i} onClick={()=>setNiche(n)} style={{background:"#0f172a",border:"1px solid #1e293b",color:"#64748b",fontSize:9,fontWeight:600,padding:"4px 9px",borderRadius:100,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>{n.split(" / ")[0]}</button>)}
                </div>
              </div>
              <div><Lbl c="🏷 Brand Name (optional)"/><Inp value={brandName} onChange={e=>setBrandName(e.target.value)} placeholder="Auto-generated if blank"/></div>
              <div><Lbl c="📧 Email Type"/>
                <select value={emailType} onChange={e=>setEmailType(e.target.value)}>
                  {["promotional","newsletter","booking","announcement","welcome"].map(t=><option key={t} value={t}>{t[0].toUpperCase()+t.slice(1)}</option>)}
                </select>
              </div>
              <button onClick={generate} disabled={loading} style={{background:"linear-gradient(135deg,#0ea5e9,#0284c7)",border:"none",color:"#fff",fontSize:14,fontWeight:800,padding:"12px",borderRadius:9,cursor:loading?"not-allowed":"pointer",opacity:loading?0.7:1,fontFamily:"inherit"}}>
                {loading?<span style={{display:"flex",alignItems:"center",justifyContent:"center",gap:7}}><span style={{width:13,height:13,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite"}}/>Generating...</span>:"✨ Generate Template"}
              </button>
              {status&&<div style={{background:status.includes("✅")?"#0a2016":status.includes("❌")?"#200a0a":"#0a1626",border:`1px solid ${status.includes("✅")?"#22c55e":status.includes("❌")?"#ef4444":"#0ea5e9"}`,borderRadius:7,padding:"9px 11px",fontSize:11,color:status.includes("✅")?"#22c55e":status.includes("❌")?"#ef4444":"#38bdf8",fontWeight:600,textAlign:"center"}}>{status}</div>}
              <div style={{display:"flex",gap:6}}>
                <button onClick={()=>{navigator.clipboard.writeText(buildFullHTML());setCopied(true);setTimeout(()=>setCopied(false),2500);}} style={{flex:1,background:"#1e293b",border:"1px solid #334155",color:"#e2e8f0",fontSize:11,fontWeight:700,padding:"10px 4px",borderRadius:8,cursor:"pointer",fontFamily:"inherit"}}>
                  {copied?"✅ Copied!":"📋 Copy HTML"}
                </button>
                <button onClick={downloadHTML} style={{flex:1,background:"linear-gradient(135deg,#22c55e,#16a34a)",border:"none",color:"#fff",fontSize:11,fontWeight:800,padding:"10px 4px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>
                  ⬇️ Download .html
                </button>
              </div>
              {/* Section order list in sidebar */}
              <div style={{background:"#0a0f1e",border:"1px solid #1e293b",borderRadius:9,padding:12}}>
                <div style={{fontSize:10,fontWeight:700,color:"#475569",textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>📋 Section Order</div>
                <div style={{fontSize:9,color:"#334155",marginBottom:8}}>Use ↑↓ arrows or drag ⠿ in preview</div>
                {sectionOrder.map((s,i)=>(
                  <div key={s} className="drag-row" style={{display:"flex",alignItems:"center",gap:7,padding:"5px 0",borderBottom:"1px solid #111d30"}}>
                    <div style={{width:18,height:18,borderRadius:4,background:design.sections[s]!==false?"#22c55e20":"#1e293b",border:`1px solid ${design.sections[s]!==false?"#22c55e":"#334155"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:design.sections[s]!==false?"#22c55e":"#475569",cursor:"pointer",flexShrink:0}} onClick={()=>toggleSec(s)}>
                      {design.sections[s]!==false?"✓":""}
                    </div>
                    <span style={{flex:1,fontSize:11,color:"#94a3b8",fontWeight:600}}>{SECTION_LABELS[s]}</span>
                    <div className="drag-row-btns" style={{display:"flex",gap:3,opacity:0,transition:"opacity .15s"}}>
                      <button onClick={()=>i>0&&moveSec(i,i-1)} disabled={i===0} style={{background:"#1e293b",border:"1px solid #334155",color:i===0?"#334155":"#94a3b8",width:20,height:20,borderRadius:4,cursor:i===0?"default":"pointer",fontFamily:"inherit",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",padding:0}}>↑</button>
                      <button onClick={()=>i<sectionOrder.length-1&&moveSec(i,i+1)} disabled={i===sectionOrder.length-1} style={{background:"#1e293b",border:"1px solid #334155",color:i===sectionOrder.length-1?"#334155":"#94a3b8",width:20,height:20,borderRadius:4,cursor:i===sectionOrder.length-1?"default":"pointer",fontFamily:"inherit",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",padding:0}}>↓</button>
                    </div>
                  </div>
                ))}
                <button onClick={()=>setSectionOrder([...ALL_SECTIONS])} style={{marginTop:8,width:"100%",background:"#1e293b",border:"1px solid #334155",color:"#64748b",fontSize:10,fontWeight:600,padding:"6px",borderRadius:6,cursor:"pointer",fontFamily:"inherit"}}>↩ Reset Order</button>
              </div>

              <div style={{background:"#0a0f1e",border:"1px solid #1e293b",borderRadius:8,padding:11}}>
                <div style={{fontSize:9,fontWeight:700,color:"#475569",textTransform:"uppercase",letterSpacing:1,marginBottom:7}}>✅ Compatible With</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {["Mailchimp","ConvertKit","Stripo","Klaviyo","HubSpot","Brevo"].map(t=><span key={t} style={{background:"#1e293b",color:"#22c55e",fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:100}}>{t}</span>)}
                </div>
              </div>
            </>}

            {/* ── DESIGN ── */}
            {tab==="design"&&<>
              <Accordion title="Theme" emoji="🌓" open>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                  {Object.values(THEMES).map(t=>(
                    <button key={t.id} onClick={()=>setD("theme",t.id)} style={{background:design.theme===t.id?"#0ea5e915":"#0f172a",border:`2px solid ${design.theme===t.id?accent:"#1e293b"}`,color:design.theme===t.id?accent:"#64748b",padding:"9px 4px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700}}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </Accordion>
              <Accordion title="Brand Color" emoji="🎨" open>
                <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:5}}>
                  {ACCENT_LIST.map(c=>(
                    <div key={c} onClick={()=>setAccent(c)} style={{width:"100%",aspectRatio:"1",borderRadius:"50%",background:c,border:`3px solid ${accent===c?"#fff":"transparent"}`,cursor:"pointer",transform:accent===c?"scale(1.2)":"scale(1)",transition:"all .15s"}}/>
                  ))}
                </div>
                <input type="color" value={accent} onChange={e=>setAccent(e.target.value)} style={{width:"100%",height:34,border:"1px solid #1e293b",borderRadius:7,cursor:"pointer",background:"none",padding:3}}/>
              </Accordion>
              <Accordion title="Font Style" emoji="🔤">
                <Pills opts={Object.values(FONTS)} val={design.font} onChange={v=>setD("font",v)} cols={3}/>
                <div style={{background:"#0f172a",borderRadius:6,padding:"8px 10px",fontSize:13,color:"#94a3b8",fontFamily:FONTS[design.font]?.css}}>The quick brown fox jumps.</div>
              </Accordion>
              <Accordion title="Hero Style" emoji="🦸">
                <Pills opts={[{id:"gradient",label:"Gradient"},{id:"solid",label:"Solid"},{id:"split",label:"Split"},{id:"minimal",label:"Minimal"}]} val={design.heroStyle} onChange={v=>setD("heroStyle",v)} cols={2}/>
              </Accordion>
              <Accordion title="Button Shape" emoji="🔲">
                <Pills opts={Object.values(BTN_SHAPES)} val={design.btnShape} onChange={v=>setD("btnShape",v)} cols={4}/>
                <div style={{textAlign:"center"}}><span style={{display:"inline-block",background:accent,color:"#fff",fontSize:12,fontWeight:700,padding:"10px 22px",borderRadius:BTN_SHAPES[design.btnShape]?.r}}>Preview</span></div>
              </Accordion>
              <Accordion title="Card Style" emoji="🃏">
                <Pills opts={Object.values(CARD_STYLES)} val={design.cardStyle} onChange={v=>setD("cardStyle",v)} cols={4}/>
              </Accordion>
              <Accordion title="Layout Spacing" emoji="📐">
                <Pills opts={[{id:"compact",label:"Compact"},{id:"standard",label:"Standard"},{id:"spacious",label:"Spacious"}]} val={design.layout} onChange={v=>setD("layout",v)} cols={3}/>
              </Accordion>
              <Accordion title="Avatar Shape" emoji="👤">
                <Pills opts={[{id:"circle",label:"⭕ Circle"},{id:"square",label:"🔲 Square"}]} val={design.avatarShape} onChange={v=>setD("avatarShape",v)} cols={2}/>
              </Accordion>
              <Accordion title="Email Corner Radius" emoji="📧">
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <input type="range" min={0} max={24} value={design.emailRadius} onChange={e=>setD("emailRadius",+e.target.value)} style={{flex:1,accentColor:accent}}/>
                  <span style={{color:"#94a3b8",fontSize:12,minWidth:30}}>{design.emailRadius}px</span>
                </div>
              </Accordion>
              <Accordion title="Offer Button Color" emoji="🟡">
                <input type="color" value={design.offerBtnColor||"#fbbf24"} onChange={e=>setD("offerBtnColor",e.target.value)} style={{width:"100%",height:34,border:"1px solid #1e293b",borderRadius:7,cursor:"pointer",background:"none",padding:3}}/>
              </Accordion>
            </>}

            {/* ── EDIT ── */}
            {tab==="edit"&&<>
              <Accordion title="Basic Info" emoji="🏷" open>
                <Lbl c="Brand Name"/><Inp value={data.brand_name} onChange={e=>upd("brand_name",e.target.value)}/>
                <Lbl c="Tagline"/><Inp value={data.tagline} onChange={e=>upd("tagline",e.target.value)}/>
                <Lbl c="Badge Label"/><Inp value={data.badge} onChange={e=>upd("badge",e.target.value)}/>
              </Accordion>
              <Accordion title="Hero Section" emoji="🦸" open>
                <Lbl c="Headline"/><Inp value={data.headline} onChange={e=>upd("headline",e.target.value)}/>
                <Lbl c="Subtext"/><Txta value={data.subtext} onChange={e=>upd("subtext",e.target.value)}/>
                <Lbl c="CTA Text"/><Inp value={data.cta_text} onChange={e=>upd("cta_text",e.target.value)}/>
                <Lbl c="Strip Message"/><Inp value={data.strip_msg} onChange={e=>upd("strip_msg",e.target.value)}/>
                <Lbl c="Expiry Date"/><Inp value={data.expiry} onChange={e=>upd("expiry",e.target.value)}/>
              </Accordion>
              <Accordion title="Feature Cards" emoji="⚡">
                {(data.features||[]).map((f,i)=>(
                  <div key={i} style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8,padding:9,marginBottom:3}}>
                    <div style={{display:"flex",gap:5,marginBottom:5}}>
                      <Inp value={f.icon} onChange={e=>updF(i,"icon",e.target.value)} style={{width:40,textAlign:"center",fontSize:16,padding:"5px"}}/>
                      <Inp value={f.title} onChange={e=>updF(i,"title",e.target.value)} placeholder="Feature title"/>
                    </div>
                    <Txta value={f.desc} onChange={e=>updF(i,"desc",e.target.value)} placeholder="Description..." rows={2}/>
                  </div>
                ))}
              </Accordion>
              <Accordion title="Team Members" emoji="👥">
                {(data.team||[]).map((m,i)=>(
                  <div key={i} style={{display:"flex",gap:7,alignItems:"center",marginBottom:6}}>
                    <div style={{width:28,height:28,borderRadius:"50%",background:`linear-gradient(135deg,${accent},#0f172a)`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:800,flexShrink:0}}>{m.name?.charAt(0)||"?"}</div>
                    <div style={{flex:1,display:"flex",flexDirection:"column",gap:4}}>
                      <Inp value={m.name} onChange={e=>updT(i,"name",e.target.value)} placeholder="Full name"/>
                      <Inp value={m.role} onChange={e=>updT(i,"role",e.target.value)} placeholder="Role / Title"/>
                    </div>
                  </div>
                ))}
              </Accordion>
              <Accordion title="Offer Section" emoji="🔥">
                <Lbl c="Offer Headline"/><Inp value={data.offer_headline} onChange={e=>upd("offer_headline",e.target.value)}/>
                <Lbl c="Offer Description"/><Txta value={data.offer_desc} onChange={e=>upd("offer_desc",e.target.value)}/>
                <Lbl c="Offer CTA Text"/><Inp value={data.offer_cta} onChange={e=>upd("offer_cta",e.target.value)}/>
              </Accordion>
              <Accordion title="Pricing Plans" emoji="💰">
                {(data.pricing||[]).map((p,i)=>(
                  <div key={i} style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8,padding:9,marginBottom:3}}>
                    <div style={{display:"flex",gap:5,marginBottom:5}}>
                      <Inp value={p.name} onChange={e=>updP(i,"name",e.target.value)} placeholder="Plan"/>
                      <Inp value={p.price} onChange={e=>updP(i,"price",e.target.value)} placeholder="$XX" style={{width:55,flexShrink:0}}/>
                    </div>
                    <Txta value={p.features} onChange={e=>updP(i,"features",e.target.value)} placeholder={"✓ Feature 1\n✓ Feature 2"} rows={3}/>
                  </div>
                ))}
              </Accordion>
              <Accordion title="Contact Info" emoji="📞">
                <Lbl c="Address"/><Inp value={data.address} onChange={e=>upd("address",e.target.value)}/>
                <Lbl c="Phone"/><Inp value={data.phone} onChange={e=>upd("phone",e.target.value)}/>
                <Lbl c="Email"/><Inp value={data.email} onChange={e=>upd("email",e.target.value)}/>
              </Accordion>
            </>}
          </div>
        </div>

        {/* MAIN AREA */}
        <div style={{flex:1,overflowY:"auto",padding:"18px",background:"#0b1120"}}>
          {view==="preview"?(
            <div style={{animation:"fadeIn .4s ease"}}>
              <DraggableEmailPreview
                data={data} accent={accent} design={design}
                sectionOrder={sectionOrder} setSectionOrder={setSectionOrder}
              />
            </div>
          ):(
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <span style={{color:"#e2e8f0",fontWeight:700,fontSize:13}}>📄 Export-Ready HTML</span>
                <button onClick={()=>{setCopied(true);setTimeout(()=>setCopied(false),2500);}} style={{background:"#1e293b",border:"1px solid #334155",color:"#e2e8f0",fontSize:11,fontWeight:700,padding:"7px 16px",borderRadius:7,cursor:"pointer",fontFamily:"inherit"}}>
                  {copied?"✅ Copied!":"📋 Copy HTML"}
                </button>
              </div>
              <div style={{background:"#070d1a",border:"1px solid #1e293b",borderRadius:10,padding:14,fontFamily:"monospace",fontSize:10,color:"#64748b",overflowX:"auto",maxHeight:"calc(100vh - 130px)",lineHeight:1.65,whiteSpace:"pre"}}>
{`<!-- AIMailForge — Mailchimp · Stripo · ConvertKit · Klaviyo · HubSpot · Brevo -->
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${data.brand_name}</title>
</head>
<body style="background:#f0f2f5;margin:0;padding:20px 0;font-family:${FONTS[design.font]?.css}">
<div style="max-width:640px;margin:0 auto;border-radius:${design.emailRadius}px;overflow:hidden;background:#fff">
  <!-- Section order: ${sectionOrder.filter(s=>design.sections[s]!==false).join(" → ")} -->
  <!-- Replace {{placeholders}} with your real URLs -->
  <a href="{{cta_link}}">CTA Link</a>
  <a href="{{offer_link}}">Offer Link</a>
  <a href="{{unsubscribe}}">Unsubscribe</a>
</div>
</body>
</html>`}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
