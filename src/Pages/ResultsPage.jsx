import { useState, useMemo } from "react";
import NavBar           from "../components/NavBar";
import { ResultRow }    from "../components/cards";
import { useItems }     from "../hooks/useItems";
import { CATEGORIES, CATEGORY_EMOJIS, C } from "../constants";

export default function ResultsPage({ searchQuery, filter, onBack, onItemClick, onCreatePost }) {
  const { items, loading, error } = useItems();
  const [typeFilter, setType] = useState(filter?.type     || "all");
  const [catFilter,  setCat]  = useState(filter?.category || "all");
  const [q,          setQ]    = useState(searchQuery || "");

  const results = useMemo(() => {
    const term = q.toLowerCase().trim();
    return items.filter(it => {
      const matchType = typeFilter === "all" || it.type === typeFilter;
      const matchCat  = catFilter  === "all" || it.category === catFilter;
      const matchQ    = !term
        || it.title?.toLowerCase().includes(term)
        || it.description?.toLowerCase().includes(term)
        || it.location?.toLowerCase().includes(term)
        || it.category?.toLowerCase().includes(term);
      return matchType && matchCat && matchQ;
    });
  }, [items, typeFilter, catFilter, q]);

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, background:"#080c17" }}>
      <NavBar showBack onBack={onBack}/>

      {/* Header */}
      <div style={{ padding:"20px 18px 0", borderBottom:"1px solid rgba(255,255,255,.06)", paddingBottom:16 }}>
        <div style={{ fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:22, color:"#fff", letterSpacing:"-.4px", marginBottom:4 }}>
          {q ? `Results for "${q}"` : "All Reports"}
        </div>
        {!loading && (
          <div style={{ fontSize:13, color:C.muted }}>{results.length} item{results.length!==1?"s":""} found</div>
        )}
        <div style={{ position:"relative", marginTop:14 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="rgba(255,255,255,.35)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input className="search-input" type="text" placeholder="Refine search…"
            value={q} onChange={e => setQ(e.target.value)}/>
        </div>
      </div>

      {/* Type chips */}
      <div style={{ display:"flex", gap:8, padding:"14px 18px 0", overflowX:"auto", scrollbarWidth:"none" }}>
        {[
          { id:"all",   label:"All",      cls:"chip-all",   act:"active-all"   },
          { id:"lost",  label:"🔴 Lost",  cls:"chip-lost",  act:"active-lost"  },
          { id:"found", label:"🟢 Found", cls:"chip-found", act:"active-found" },
        ].map(({ id, label, cls, act }) => (
          <button key={id} type="button"
            className={`chip ${cls} ${typeFilter===id ? act : ""}`}
            onClick={() => setType(id)}>{label}</button>
        ))}
      </div>

      {/* Category chips */}
      <div style={{ overflowX:"auto", display:"flex", gap:8, padding:"10px 18px 14px", scrollbarWidth:"none" }}>
        <button type="button" className={`chip chip-cat ${catFilter==="all"?"active-cat":""}`} onClick={() => setCat("all")}>All</button>
        {CATEGORIES.map(cat => (
          <button key={cat} type="button"
            className={`chip chip-cat ${catFilter===cat?"active-cat":""}`}
            onClick={() => setCat(cat)}>
            {CATEGORY_EMOJIS[cat]} {cat}
          </button>
        ))}
      </div>

      {error && (
        <div style={{ margin:"0 18px 14px", background:"rgba(232,85,85,.1)", border:"1px solid rgba(232,85,85,.25)", borderRadius:12, padding:"12px 14px", fontSize:13, color:"#f07070" }}>
          ⚠️ {error}
        </div>
      )}

      {/* List */}
      <div style={{ display:"flex", flexDirection:"column", gap:10, padding:"0 18px 80px" }}>
        {loading
          ? Array.from({length:5}).map((_,i) => (
            <div key={i} style={{ background:C.navy3, borderRadius:14, overflow:"hidden", border:`1px solid ${C.border}`, display:"flex", height:82 }}>
              <div style={{ width:82, minWidth:82 }} className="shimmer"/>
              <div style={{ flex:1, padding:"12px 14px", display:"flex", flexDirection:"column", gap:8 }}>
                <div className="shimmer" style={{ height:12, width:"60%" }}/>
                <div className="shimmer" style={{ height:10, width:"40%" }}/>
                <div className="shimmer" style={{ height:9,  width:"30%" }}/>
              </div>
            </div>
          ))
          : results.length === 0
            ? (
              <div style={{ textAlign:"center", padding:"60px 24px" }}>
                <div style={{ fontSize:48, marginBottom:14 }}>🔍</div>
                <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700, fontSize:20, color:"#fff", marginBottom:8 }}>No matches found</div>
                <p style={{ fontSize:13.5, color:C.sub, lineHeight:1.65, marginBottom:22 }}>Try a different search term or clear the filters.</p>
                <button type="button" className="btn-primary" onClick={onCreatePost}
                  style={{ padding:"12px 22px", borderRadius:12, margin:"0 auto" }}>
                  + Report This Item
                </button>
              </div>
            )
            : results.map((item,i) => (
              <ResultRow key={item.id} item={item} delay={i*35} onClick={() => onItemClick(item)}/>
            ))
        }
      </div>
    </div>
  );
}