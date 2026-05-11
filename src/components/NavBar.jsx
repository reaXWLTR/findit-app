import FinditLogo from "./FinditLogo";
import { C } from "../constants";

/**
 * NavBar — sticky top bar shared across all screens.
 *
 * Props:
 *   showBack  boolean   — render ← Back button
 *   onBack    () => void
 *   title     string    — compact mode (create/claim screens)
 *                         omit for full brand mode (home/results/detail)
 */
const NavBar = ({ onBack, showBack = false, title }) => (
  <div style={{
    background: C.navy2,
    borderBottom: `1px solid ${C.border}`,
    padding: "14px 18px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexShrink: 0,
    position: "sticky",
    top: 0,
    zIndex: 30,
  }}>
    {showBack && (
      <button
        type="button"
        className="btn-ghost"
        onClick={onBack}
        style={{ padding: "7px 13px", fontSize: 13, flexShrink: 0 }}
      >
        ← Back
      </button>
    )}

    {title ? (
      /* Compact mode — used on create / claim screens */
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
        <FinditLogo size={30} />
        <div>
          <div style={{
            fontFamily: "'DM Sans',sans-serif",
            fontWeight: 700, fontSize: 15, color: "#fff",
          }}>
            {title}
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,.3)" }}>
            Developed by DevCore
          </div>
        </div>
      </div>
    ) : (
      /* Full brand mode — home / results / detail */
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        flex: showBack ? 1 : undefined,
      }}>
        <FinditLogo size={36} />
        <div>
          <div style={{
            fontFamily: "'Fraunces',serif",
            fontWeight: 900, fontSize: 16, color: "#fff",
            letterSpacing: "-.3px", lineHeight: 1,
          }}>
            <span style={{ color: "#fff" }}>Find</span>
            <span style={{ color: C.amber }}>it</span>
            {" "}
            <span style={{ fontWeight: 700, fontSize: 14 }}>Lost & Found</span>
          </div>
          <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.35)", marginTop: 1 }}>
            Developed by DevCore
          </div>
        </div>
      </div>
    )}

    {/* Hamburger placeholder */}
    <div style={{
      marginLeft: "auto",
      display: "flex", flexDirection: "column",
      gap: 4, padding: 6, cursor: "pointer", opacity: .5,
    }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 18, height: 2, background: "#fff", borderRadius: 2 }} />
      ))}
    </div>
  </div>
);

export default NavBar;