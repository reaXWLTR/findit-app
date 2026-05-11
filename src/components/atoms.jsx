// ─────────────────────────────────────────────────────────────────────
// Shared UI atoms — all small enough to live in one file
// ─────────────────────────────────────────────────────────────────────
import { C } from "../constants";

// ── TypeBadge ──────────────────────────────────────────────────────
export const TypeBadge = ({ type, small }) => (
  <span
    className={`badge-${type}`}
    style={{
      fontFamily: "'DM Sans',sans-serif",
      fontSize: small ? 10 : 11,
      fontWeight: 700,
      padding: small ? "2px 8px" : "3px 11px",
      borderRadius: 6,
      textTransform: "capitalize",
      display: "inline-block",
      letterSpacing: ".02em",
    }}
  >
    {type === "lost" ? "Lost" : "Found"}
  </span>
);

// ── FormField ──────────────────────────────────────────────────────
export const FormField = ({ label, required, error: fieldError, children }) => (
  <div>
    <label style={{
      display: "block", fontSize: 13, fontWeight: 700,
      color: fieldError ? "#f07070" : "rgba(255,255,255,.75)",
      marginBottom: 7,
    }}>
      {label}
      {required && <span style={{ color: C.lost, marginLeft: 3 }}>*</span>}
      {fieldError && (
        <span style={{ fontWeight: 400, marginLeft: 8, fontSize: 12 }}>
          — {fieldError}
        </span>
      )}
    </label>
    {children}
  </div>
);

// ── Spinner ────────────────────────────────────────────────────────
export const Spinner = ({ size = 18, color = C.navy }) => (
  <span style={{
    width: size, height: size,
    border: `2.5px solid ${color}44`,
    borderTopColor: color,
    borderRadius: "50%",
    display: "inline-block",
    animation: "spin .7s linear infinite",
    flexShrink: 0,
  }} />
);

// ── SkeletonCard ───────────────────────────────────────────────────
export const SkeletonCard = () => (
  <div style={{
    background: C.navy3, borderRadius: 14, overflow: "hidden",
    border: `1px solid ${C.border}`,
  }}>
    <div style={{ height: 110 }} className="shimmer" />
    <div style={{ padding: "11px 13px 13px" }}>
      <div className="shimmer" style={{ height: 14, width: "70%", marginBottom: 8 }} />
      <div className="shimmer" style={{ height: 11, width: "50%", marginBottom: 5 }} />
      <div className="shimmer" style={{ height: 10, width: "35%" }} />
    </div>
  </div>
);

// ── EmptyState ─────────────────────────────────────────────────────
export const EmptyState = ({ onCreatePost }) => (
  <div style={{ textAlign: "center", padding: "60px 24px" }}>
    <div style={{ fontSize: 52, marginBottom: 16 }}>📭</div>
    <div style={{
      fontFamily: "'Fraunces',serif", fontWeight: 700, fontSize: 20,
      color: "#fff", marginBottom: 8,
    }}>
      No items yet
    </div>
    <p style={{
      fontSize: 13.5, color: C.sub, lineHeight: 1.65,
      marginBottom: 22, maxWidth: 240, margin: "0 auto 22px",
    }}>
      Be the first to report a lost or found item on campus.
    </p>
    <button
      type="button"
      className="btn-primary"
      onClick={onCreatePost}
      style={{ padding: "12px 24px", borderRadius: 12, margin: "0 auto" }}
    >
      + Report an Item
    </button>
  </div>
);

// ── SuccessModal ───────────────────────────────────────────────────
export const SuccessModal = ({ title, message, onClose }) => (
  <div className="success-overlay" onClick={onClose}>
    <div className="success-card" onClick={(e) => e.stopPropagation()}>
      <div className="check-circle">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
          stroke="#3fa96d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>
      <div>
        <div style={{
          fontFamily: "'Fraunces',serif", fontWeight: 900, fontSize: 22,
          color: "#fff", letterSpacing: "-.5px", marginBottom: 8,
        }}>
          {title}
        </div>
        <p style={{ fontSize: 14, color: C.sub, lineHeight: 1.65 }}>{message}</p>
      </div>
      <button
        type="button"
        className="btn-primary"
        onClick={onClose}
        style={{ width: "100%", padding: "13px", borderRadius: 12, marginTop: 4 }}
      >
        Done
      </button>
    </div>
  </div>
);