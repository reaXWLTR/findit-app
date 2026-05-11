import { useState, useMemo } from "react";
import NavBar                from "../components/NavBar";
import { ItemCard }          from "../components/cards";
import { SkeletonCard, EmptyState } from "../components/atoms";
import { useItems }          from "../hooks/useItems";
import { CATEGORIES, CATEGORY_EMOJIS, C } from "../constants";

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="rgba(255,255,255,.38)" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round"
    style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
  </svg>
);

export default function HomePage({ onSearch, onItemClick, onCreatePost }) {
  const { items, loading, error } = useItems();
  const [q,          setQ]    = useState("");
  const [typeFilter, setType] = useState("all");
  const [catFilter,  setCat]  = useState("all");

  const visible = useMemo(() =>
    items
      .filter(it => typeFilter === "all" || it.type === typeFilter)
      .filter(it => catFilter  === "all" || it.category === catFilter)
      .slice(0, 20),
    [items, typeFilter, catFilter]
  );

  const handleSearch = () => onSearch(q.trim(), { type: typeFilter, category: catFilter });
  const handleKey    = (e) => { if (e.key === "Enter") handleSearch(); };

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, background:"#080c17" }}>
      <NavBar />

      {/* Hero */}
      <div style={{
        background: "linear-gradient(160deg,#0d1220 0%,#111827 50%,#0d1220 100%)",
        padding: "28px 20px 24px",
        borderBottom: "1px solid rgba(255,255,255,.06)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position:"absolute", top:-60, right:-60,
          width:220, height:220, borderRadius:"50%",
          background:"radial-gradient(circle,rgba(245,166,35,.07) 0%,transparent 70%)",
          pointerEvents:"none",
        }}/>
        <div style={{ marginBottom:20 }}>
          <h1 style={{
            fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:30,
            color:"#fff", letterSpacing:"-.6px", lineHeight:1.1, marginBottom:6,
          }}>
            Lost something?<br/>
            <span style={{ color:C.amber }}>We'll help you find it.</span>
          </h1>
          <p style={{ fontSize:13.5, color:C.sub, lineHeight:1.6 }}>
            Browse reported lost & found items across campus.
          </p>
        </div>
        <div style={{ position:"relative", marginBottom:12 }}>
          <SearchIcon/>
          <input
            className="search-input"
            type="text"
            placeholder="Search by item name, location…"
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <button type="button" className="btn-primary" onClick={handleSearch}
          style={{ width:"100%", padding:"13px", borderRadius:12, fontSize:15 }}>
          Search Items
        </button>
      </div>

      {/* Type chips */}
      <div style={{ padding:"16px 18px 0", display:"flex", gap:8 }}>
        {[
          { id:"all",   label:"All Items", cls:"chip-all",   act:"active-all"   },
          { id:"lost",  label:"🔴 Lost",   cls:"chip-lost",  act:"active-lost"  },
          { id:"found", label:"🟢 Found",  cls:"chip-found", act:"active-found" },
        ].map(({ id, label, cls, act }) => (
          <button key={id} type="button"
            className={`chip ${cls} ${typeFilter===id ? act : ""}`}
            onClick={() => setType(id)}>
            {label}
          </button>
        ))}
      </div>

      {/* Category chips */}
      <div style={{ overflowX:"auto", display:"flex", gap:8, padding:"12px 18px", scrollbarWidth:"none" }}>
        <button type="button"
          className={`chip chip-cat ${catFilter==="all" ? "active-cat" : ""}`}
          onClick={() => setCat("all")}>
          All Categories
        </button>
        {CATEGORIES.map(cat => (
          <button key={cat} type="button"
            className={`chip chip-cat ${catFilter===cat ? "active-cat" : ""}`}
            onClick={() => setCat(cat)}>
            {CATEGORY_EMOJIS[cat]} {cat}
          </button>
        ))}
      </div>

      {/* Section header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"4px 18px 12px" }}>
        <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:17, color:"#fff", letterSpacing:"-.3px" }}>
          Recent Reports
          {!loading && (
            <span style={{ marginLeft:8, fontSize:12, color:C.muted, fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>
              {visible.length} item{visible.length!==1?"s":""}
            </span>
          )}
        </div>
        <button type="button" onClick={onCreatePost} style={{
          background:"rgba(245,166,35,.12)", color:C.amber,
          border:"1px solid rgba(245,166,35,.25)", borderRadius:9,
          padding:"7px 13px", fontFamily:"'DM Sans',sans-serif",
          fontWeight:700, fontSize:12.5, cursor:"pointer",
        }}>
          + Report
        </button>
      </div>

      {error && (
        <div style={{
          margin:"0 18px 16px", background:"rgba(232,85,85,.1)",
          border:"1px solid rgba(232,85,85,.25)", borderRadius:12,
          padding:"12px 14px", fontSize:13, color:"#f07070",
        }}>⚠️ Could not load items — {error}</div>
      )}

      {/* Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, padding:"0 18px 100px" }}>
        {loading
          ? Array.from({length:6}).map((_,i) => <SkeletonCard key={i}/>)
          : visible.length === 0
            ? <div style={{ gridColumn:"1/-1" }}><EmptyState onCreatePost={onCreatePost}/></div>
            : visible.map((item,i) => (
              <ItemCard key={item.id} item={item} delay={i*40} onClick={() => onItemClick(item)}/>
            ))
        }
      </div>

      {/* FAB */}
      <button type="button" onClick={onCreatePost} aria-label="Report an item" style={{
        position:"fixed", bottom:24, right:"calc(50% - 220px)",
        background:C.amber, color:C.navy, border:"none", borderRadius:"50%",
        width:56, height:56, fontSize:26, cursor:"pointer", zIndex:20,
        boxShadow:"0 6px 24px rgba(245,166,35,.45)",
        display:"flex", alignItems:"center", justifyContent:"center",
      }}>+</button>
    </div>
  );
}