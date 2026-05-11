import { useState, useCallback, useEffect, useRef } from "react";
import { collection, addDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db }        from "../firebase/config";
import NavBar        from "../components/NavBar";
import { TypeBadge, Spinner } from "../components/atoms";
import { C }         from "../constants";

const SUBMIT_TIMEOUT_MS = 10000;

const makeRef = () =>
  "FND-" + Math.random().toString(36).slice(2, 6).toUpperCase() +
  "-"     + Date.now().toString(36).slice(-4).toUpperCase();

// ── QR code via free qrserver API ─────────────────────────────────
const ClaimQR = ({ claimRef, itemTitle }) => {
  const payload = encodeURIComponent(
    `FINDIT-CLAIM\nREF:${claimRef}\nITEM:${itemTitle}\nVERIFIED:${new Date().toISOString()}`
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${payload}&bgcolor=111827&color=ffffff&qzone=2`;

  return (
    <div style={{
      background: C.navy3, border: `1px solid ${C.border}`,
      borderRadius: 16, padding: "20px 16px",
      display: "flex", flexDirection: "column",
      alignItems: "center", gap: 14,
      animation: "fadeUp .4s cubic-bezier(.22,1,.36,1) .3s both",
    }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: ".08em" }}>
        CLAIM VERIFICATION QR
      </div>

      <div style={{
        background: "#111827", borderRadius: 14, padding: 12,
        position: "relative", border: `1px solid ${C.border}`,
      }}>
        <img src={qrUrl} alt="Claim QR" width={160} height={160}
          style={{ display: "block", borderRadius: 8 }}/>
        <div className="scan-line"/>
        {[
          { top: 6,    left: 6,   borderTop: "2px solid #f5a623",    borderLeft:  "2px solid #f5a623",  borderRadius: "5px 0 0 0" },
          { top: 6,    right: 6,  borderTop: "2px solid #f5a623",    borderRight: "2px solid #f5a623",  borderRadius: "0 5px 0 0" },
          { bottom: 6, left: 6,   borderBottom: "2px solid #f5a623", borderLeft:  "2px solid #f5a623",  borderRadius: "0 0 0 5px" },
          { bottom: 6, right: 6,  borderBottom: "2px solid #f5a623", borderRight: "2px solid #f5a623",  borderRadius: "0 0 5px 0" },
        ].map((s, i) => (
          <div key={i} style={{ position: "absolute", width: 16, height: 16, ...s }}/>
        ))}
      </div>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Claim Reference ID</div>
        <div style={{
          fontFamily: "monospace", fontSize: 15, fontWeight: 700,
          color: C.amber, background: "rgba(245,166,35,.08)",
          border: "1px solid rgba(245,166,35,.2)",
          borderRadius: 8, padding: "7px 18px", letterSpacing: ".08em",
        }}>
          {claimRef}
        </div>
      </div>

      <p style={{ fontSize: 12, color: C.muted, textAlign: "center", lineHeight: 1.6, maxWidth: 220 }}>
        Screenshot this QR code. Show it to campus security when collecting your item.
      </p>
    </div>
  );
};

// ── Success screen ────────────────────────────────────────────────
const SuccessScreen = ({ claimRef, item, onHome }) => {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const t = setInterval(() =>
      setCountdown(n => (n <= 1 ? (clearInterval(t), 0) : n - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(onHome, 5500);
    return () => clearTimeout(t);
  }, [onHome]);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column",
      padding: "28px 18px 40px", gap: 20, overflowY: "auto" }}>

      {/* Check + title */}
      <div style={{ display: "flex", flexDirection: "column",
        alignItems: "center", gap: 16, paddingTop: 8 }}>
        <div style={{
          width: 76, height: 76, borderRadius: "50%",
          background: "rgba(63,169,109,.12)",
          border: "2px solid rgba(63,169,109,.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "checkPop .55s cubic-bezier(.22,1,.36,1) both",
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
            stroke="#3fa96d" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>

        <div style={{ textAlign: "center",
          animation: "fadeUp .4s cubic-bezier(.22,1,.36,1) .1s both" }}>
          <div style={{
            fontFamily: "'Fraunces', serif", fontWeight: 900,
            fontSize: 24, color: "#fff", letterSpacing: "-.5px",
            lineHeight: 1.2, marginBottom: 8,
          }}>
            Claim Submitted<br/>
            <span style={{ color: C.amber }}>Successfully</span>
          </div>
          <p style={{ fontSize: 13.5, color: C.sub, lineHeight: 1.65, maxWidth: 260 }}>
            Your claim for <strong style={{ color: "#fff" }}>{item.title}</strong> has
            been recorded. The item has been removed from public listings.
          </p>
        </div>
      </div>

      {/* Item removed notice */}
      <div style={{
        background: "rgba(63,169,109,.07)",
        border: "1px solid rgba(63,169,109,.2)",
        borderRadius: 12, padding: "12px 14px",
        display: "flex", gap: 10, alignItems: "center",
        animation: "fadeUp .4s cubic-bezier(.22,1,.36,1) .2s both",
      }}>
        <span style={{ fontSize: 18, flexShrink: 0 }}>✅</span>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", lineHeight: 1.5 }}>
          <strong style={{ color: "#5dba8a" }}>Item marked as claimed.</strong>{" "}
          It has been removed from the home feed and search results.
        </div>
      </div>

      {/* QR */}
      <ClaimQR claimRef={claimRef} itemTitle={item.title}/>

      {/* Countdown */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        background: "rgba(255,255,255,.04)", border: `1px solid ${C.border}`,
        borderRadius: 99, padding: "9px 18px",
        animation: "fadeUp .4s cubic-bezier(.22,1,.36,1) .45s both",
      }}>
        <Spinner size={12} color="rgba(255,255,255,.35)"/>
        <span style={{ fontSize: 12.5, color: C.muted }}>
          Returning to feed in {countdown}s…
        </span>
      </div>

      {/* Manual home button */}
      <button type="button" className="btn-primary" onClick={onHome}
        style={{ width: "100%", padding: "14px", borderRadius: 13, fontSize: 15,
          animation: "fadeUp .4s cubic-bezier(.22,1,.36,1) .5s both" }}>
        Back to Feed
      </button>
    </div>
  );
};

// ── Main page ─────────────────────────────────────────────────────
export default function ClaimPage({ item, onBack, onHome }) {
  const [form,     setForm]    = useState({ name: "", contact: "", message: "" });
  const [errors,   setErrors]  = useState({});
  const [loading,  setLoading] = useState(false);
  const [claimRef, setRef]     = useState(null);
  const [apiError, setApiErr]  = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const timeoutRef = useRef(null);

  // clear timeout on unmount
  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const set = field => e => {
    setForm(p => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors(p => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Required";
    if (!form.contact.trim()) e.contact = "Required";
    if (form.contact.trim().length < 5) e.contact = "Enter a valid email or phone";
    return e;
  };

  const handleSubmit = useCallback(async () => {
    if (submitted || loading) return;

    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    setLoading(true);
    setApiErr(null);
    setSubmitted(true);

    // ── 10-second timeout protection ───────────────────────────
    timeoutRef.current = setTimeout(() => {
      setLoading(false);
      setSubmitted(false);
      setApiErr("The request timed out after 10 seconds. Please check your connection and try again.");
    }, SUBMIT_TIMEOUT_MS);

    const ref = makeRef();

    try {
      // ── 1. Write claim document ──────────────────────────────
      await addDoc(collection(db, "claims"), {
        itemId:    item.id,
        itemTitle: item.title,
        itemType:  item.type,
        claimRef:  ref,
        name:      form.name.trim(),
        contact:   form.contact.trim(),
        message:   form.message.trim(),
        createdAt: serverTimestamp(),
      });

      // ── 2. Mark item as claimed in Firestore ─────────────────
      await updateDoc(doc(db, "items", item.id), {
        claimed:   true,
        claimedAt: serverTimestamp(),
        claimRef:  ref,
      });

      clearTimeout(timeoutRef.current);
      setRef(ref);              // triggers success screen
    } catch (err) {
      clearTimeout(timeoutRef.current);
      console.error("[claim]", err);
      setApiErr(
        err.code === "permission-denied"
          ? "Permission denied — check your Firestore rules."
          : err.message || "Submission failed. Please try again."
      );
      setSubmitted(false);
    } finally {
      setLoading(false);
    }
  }, [form, item, submitted, loading]);

  // ── Success ──────────────────────────────────────────────────────
  if (claimRef) {
    return (
      <div style={{ display: "flex", flexDirection: "column", flex: 1, background: "#080c17" }}>
        <NavBar showBack onBack={onHome} title="Claim Submitted"/>
        <SuccessScreen claimRef={claimRef} item={item} onHome={onHome}/>
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, background: "#080c17" }}>
      <NavBar showBack onBack={onBack} title="Submit a Claim"/>

      <div style={{ padding: "22px 18px 100px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Item strip */}
        <div style={{ background: C.navy3, border: `1px solid ${C.border}`,
          borderRadius: 14, padding: "13px 15px",
          display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 10, flexShrink: 0,
            background: item.imgColor || C.navy4,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, overflow: "hidden" }}>
            {item.imageURL
              ? <img src={item.imageURL} alt={item.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}/>
              : item.emoji || "📦"}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ marginBottom: 4 }}><TypeBadge type={item.type} small/></div>
            <div style={{ fontFamily: "'Fraunces',serif", fontWeight: 700,
              fontSize: 14.5, color: "#fff", whiteSpace: "nowrap",
              overflow: "hidden", textOverflow: "ellipsis" }}>
              {item.title}
            </div>
            <div style={{ fontSize: 12, color: C.muted }}>{item.location}</div>
          </div>
        </div>

        {/* Info banner */}
        <div style={{ background: "rgba(245,166,35,.07)",
          border: "1px solid rgba(245,166,35,.18)",
          borderRadius: 12, padding: "12px 14px",
          fontSize: 13, color: "rgba(255,255,255,.65)",
          lineHeight: 1.6, display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>ℹ️</span>
          <span>
            {item.type === "lost"
              ? "Fill in your details to let the owner know you may have found their item."
              : "Fill in your details to claim this found item. Campus security will verify your claim."}
          </span>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700,
              color: errors.name ? "#f07070" : "rgba(255,255,255,.75)", marginBottom: 7 }}>
              Your Name <span style={{ color: C.lost }}>*</span>
              {errors.name && <span style={{ fontWeight: 400, marginLeft: 8, fontSize: 12 }}>— {errors.name}</span>}
            </label>
            <input className={`form-input${errors.name ? " error" : ""}`}
              type="text" placeholder="e.g. Alex Johnson"
              value={form.name} onChange={set("name")} disabled={loading}
              onFocus={() => setErrors(p => ({ ...p, name: undefined }))}/>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700,
              color: errors.contact ? "#f07070" : "rgba(255,255,255,.75)", marginBottom: 7 }}>
              Contact (Email or Phone) <span style={{ color: C.lost }}>*</span>
              {errors.contact && <span style={{ fontWeight: 400, marginLeft: 8, fontSize: 12 }}>— {errors.contact}</span>}
            </label>
            <input className={`form-input${errors.contact ? " error" : ""}`}
              type="text" placeholder="e.g. alex@university.edu or +1 555 0100"
              value={form.contact} onChange={set("contact")} disabled={loading}
              onFocus={() => setErrors(p => ({ ...p, contact: undefined }))}/>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700,
              color: "rgba(255,255,255,.75)", marginBottom: 7 }}>
              Additional Message
            </label>
            <textarea className="form-input"
              placeholder="Describe how you know this is your item, or any helpful details…"
              rows={4} value={form.message} onChange={set("message")} disabled={loading}/>
          </div>
        </div>

        {/* Error */}
        {apiError && (
          <div style={{ background: "rgba(232,85,85,.1)",
            border: "1px solid rgba(232,85,85,.25)",
            borderRadius: 12, padding: "14px 16px",
            fontSize: 13, color: "#f07070", lineHeight: 1.65,
            display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Submission failed</div>
              {apiError}
              <div style={{ marginTop: 10 }}>
                <button type="button" className="btn-danger"
                  onClick={() => { setApiErr(null); setSubmitted(false); }}
                  style={{ padding: "7px 16px", fontSize: 13 }}>
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        <p style={{ fontSize: 12, color: C.muted, textAlign: "center", lineHeight: 1.6 }}>
          Your contact information will only be used to facilitate item recovery
          and will not be shared publicly.
        </p>
      </div>

      {/* Sticky submit */}
      <div style={{ position: "fixed", bottom: 0, left: "50%",
        transform: "translateX(-50%)", width: "100%", maxWidth: 480,
        padding: "16px 18px 24px",
        background: "linear-gradient(to top,#080c17 60%,transparent)" }}>
        <button type="button" className="btn-primary"
          onClick={handleSubmit}
          disabled={loading || submitted}
          style={{ width: "100%", padding: "15px", borderRadius: 14, fontSize: 16 }}>
          {loading
            ? <><Spinner size={18} color={C.navy}/> Submitting…</>
            : "Submit Claim"}
        </button>
      </div>
    </div>
  );
}