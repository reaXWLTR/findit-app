import { useState } from "react";
import NavBar        from "../components/NavBar";
import { TypeBadge } from "../components/atoms";
import { C }         from "../constants";

// ── QR section ───────────────────────────────────────────────────
const QRSection = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const payload = encodeURIComponent(
    `FINDIT-ITEM\nID:${item.id}\nTitle:${item.title}\nType:${item.type}\nLocation:${item.location}\nDate:${item.date}`
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${payload}&bgcolor=111827&color=ffffff&qzone=2`;

  return (
    <div style={{ background:C.navy3, border:`1px solid ${C.border}`,
      borderRadius:14, overflow:"hidden" }}>
      <button type="button" onClick={() => setExpanded(p => !p)} style={{
        width:"100%", background:"none", border:"none", padding:"15px 16px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        cursor:"pointer",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9,
            background:"rgba(245,166,35,.12)",
            display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke={C.amber} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
              <rect x="14" y="14" width="3" height="3"/>
              <rect x="19" y="14" width="2" height="2"/>
              <rect x="14" y="19" width="2" height="2"/>
              <rect x="18" y="18" width="3" height="3"/>
            </svg>
          </div>
          <div style={{ textAlign:"left" }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700,
              fontSize:14, color:"#fff" }}>QR Verification</div>
            <div style={{ fontSize:11.5, color:C.muted }}>
              Tap to {expanded ? "hide" : "show"} verification code
            </div>
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="rgba(255,255,255,.3)" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ transform:expanded?"rotate(180deg)":"none", transition:"transform .22s" }}>
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>

      {expanded && (
        <div style={{ borderTop:`1px solid ${C.border}`, padding:"20px 16px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:16,
          animation:"fadeUp .3s ease both" }}>
          <div style={{ background:"#111827", borderRadius:14, padding:14,
            position:"relative", border:`1px solid ${C.border}` }}>
            <img src={qrUrl} alt="Item QR Code" width={180} height={180}
              style={{ display:"block", borderRadius:8 }}/>
            <div className="scan-line"/>
            {[
              { top:6,    left:6,   borderTop:"2px solid #f5a623",    borderLeft:"2px solid #f5a623",   borderRadius:"6px 0 0 0" },
              { top:6,    right:6,  borderTop:"2px solid #f5a623",    borderRight:"2px solid #f5a623",  borderRadius:"0 6px 0 0" },
              { bottom:6, left:6,   borderBottom:"2px solid #f5a623", borderLeft:"2px solid #f5a623",   borderRadius:"0 0 0 6px" },
              { bottom:6, right:6,  borderBottom:"2px solid #f5a623", borderRight:"2px solid #f5a623",  borderRadius:"0 0 6px 0" },
            ].map((s,i) => (
              <div key={i} style={{ position:"absolute", width:18, height:18, ...s }}/>
            ))}
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:11.5, color:C.muted, marginBottom:6 }}>Item Reference ID</div>
            <div style={{ fontFamily:"monospace", fontSize:13, color:C.amber,
              background:"rgba(245,166,35,.08)", border:"1px solid rgba(245,166,35,.2)",
              borderRadius:8, padding:"6px 14px", letterSpacing:".05em" }}>
              {item.id?.slice(0,16).toUpperCase()}
            </div>
          </div>
          <p style={{ fontSize:12, color:C.muted, textAlign:"center",
            lineHeight:1.6, maxWidth:240 }}>
            Show this QR code to campus security or the lost & found desk
            to verify this item.
          </p>
        </div>
      )}
    </div>
  );
};

// ── Detail row ───────────────────────────────────────────────────
const DetailRow = ({ icon, label, value }) => (
  <div style={{ display:"flex", alignItems:"flex-start", gap:12,
    padding:"12px 0", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
    <div style={{ width:34, height:34, borderRadius:9, flexShrink:0,
      background:"rgba(255,255,255,.06)",
      display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
      {icon}
    </div>
    <div style={{ minWidth:0 }}>
      <div style={{ fontSize:11.5, color:C.muted, marginBottom:2 }}>{label}</div>
      <div style={{ fontSize:14, color:"#fff", fontWeight:500,
        lineHeight:1.4, wordBreak:"break-word" }}>
        {value}
      </div>
    </div>
  </div>
);

// ── Main page ────────────────────────────────────────────────────
export default function DetailPage({ item, onBack, onClaim }) {
  if (!item) return (
    <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
      <NavBar showBack onBack={onBack}/>
      <div style={{ textAlign:"center", padding:"80px 24px" }}>
        <div style={{ fontSize:48, marginBottom:16 }}>😕</div>
        <div style={{ fontFamily:"'Fraunces',serif", fontWeight:700,
          fontSize:20, color:"#fff" }}>Item not found</div>
        <button type="button" className="btn-ghost" onClick={onBack}
          style={{ marginTop:20, padding:"10px 20px" }}>Go Back</button>
      </div>
    </div>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, background:"#080c17" }}>
      <NavBar showBack onBack={onBack}/>

      {/* Hero */}
      <div style={{ height:220, background:item.imgColor||C.navy3,
        position:"relative", display:"flex",
        alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
        {item.imageURL
          ? <img src={item.imageURL} alt={item.title}
              style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
          : <span style={{ fontSize:80,
              filter:"drop-shadow(0 6px 18px rgba(0,0,0,.5))" }}>
              {item.emoji || "📦"}
            </span>
        }
        <div style={{ position:"absolute", inset:0,
          background:"linear-gradient(to top,rgba(8,12,23,.85) 0%,transparent 55%)" }}/>
        <div style={{ position:"absolute", top:14, right:14 }}>
          <TypeBadge type={item.type}/>
        </div>
        <div style={{ position:"absolute", bottom:16, left:18, right:18 }}>
          <div style={{ fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:22,
            color:"#fff", letterSpacing:"-.4px", lineHeight:1.2,
            textShadow:"0 2px 12px rgba(0,0,0,.6)" }}>
            {item.title}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex:1, padding:"20px 18px 100px",
        display:"flex", flexDirection:"column", gap:16 }}>

        {/* Meta card */}
        <div style={{ background:C.navy3, border:`1px solid ${C.border}`,
          borderRadius:14, padding:"4px 14px" }}>
          <DetailRow icon="📦" label="Category"    value={item.category}/>
          <DetailRow icon="📍" label="Location"     value={item.location}/>
          <DetailRow icon="📅" label="Date"          value={item.date}/>
          {item.time && (
            <DetailRow icon="🕐" label="Time"        value={item.time}/>
          )}
          {/* Always show real reporter name — never "Anonymous" */}
          {item.reportedBy && (
            <DetailRow icon="👤" label="Reported by" value={item.reportedBy}/>
          )}
        </div>

        {/* Description */}
        {item.description && (
          <div style={{ background:C.navy3, border:`1px solid ${C.border}`,
            borderRadius:14, padding:"14px 16px" }}>
            <div style={{ fontSize:11.5, color:C.muted,
              marginBottom:8, fontWeight:600 }}>DESCRIPTION</div>
            <p style={{ fontSize:14.5, color:"rgba(255,255,255,.8)", lineHeight:1.7 }}>
              {item.description}
            </p>
          </div>
        )}

        {/* QR */}
        <QRSection item={item}/>

        {/* Claim CTA card */}
        <div style={{ background:"rgba(245,166,35,.06)",
          border:"1px solid rgba(245,166,35,.18)",
          borderRadius:14, padding:"14px 16px",
          display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ fontSize:28 }}>
            {item.type === "lost" ? "😟" : "🙌"}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:14, color:"#fff", marginBottom:3 }}>
              {item.type === "lost"
                ? "Is this your item?"
                : "Did you lose this item?"}
            </div>
            <div style={{ fontSize:12.5, color:C.sub, lineHeight:1.5 }}>
              {item.type === "lost"
                ? "If you found this, please submit a claim so the owner can be notified."
                : "This item was found on campus. Submit a claim to arrange collection."}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky claim button */}
      <div style={{ position:"fixed", bottom:0, left:"50%",
        transform:"translateX(-50%)", width:"100%", maxWidth:480,
        padding:"16px 18px 24px",
        background:"linear-gradient(to top,#080c17 60%,transparent)" }}>
        <button type="button" className="btn-primary"
          onClick={() => onClaim(item)}
          style={{ width:"100%", padding:"15px", borderRadius:14, fontSize:16 }}>
          {item.type === "lost"
            ? "🙋 I Found This Item"
            : "📬 Claim This Item"}
        </button>
      </div>
    </div>
  );
}