import { TypeBadge } from "./atoms";
import { C } from "../constants";

// ── ItemCard — grid layout, used on HomeScreen ────────────────────
export const ItemCard = ({ item, delay = 0, onClick }) => (
  <div
    className="item-card fade-up"
    style={{ animationDelay: `${delay}ms` }}
    onClick={onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onClick()}
  >
    {/* Thumbnail */}
    <div style={{
      height: 116,
      background: item.imgColor || C.navy3,
      position: "relative",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {item.imageURL ? (
        <img
          src={item.imageURL}
          alt={item.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <span style={{ fontSize: 42, filter: "drop-shadow(0 3px 8px rgba(0,0,0,.5))" }}>
          {item.emoji || "📦"}
        </span>
      )}
      <div style={{ position: "absolute", top: 8, left: 8 }}>
        <TypeBadge type={item.type} small />
      </div>
    </div>

    {/* Meta */}
    <div style={{ padding: "10px 12px 13px" }}>
      <div style={{
        fontFamily: "'Fraunces',serif", fontWeight: 700, fontSize: 13.5,
        color: "#fff", letterSpacing: "-.2px", lineHeight: 1.2,
        marginBottom: 5, whiteSpace: "nowrap",
        overflow: "hidden", textOverflow: "ellipsis",
      }}>
        {item.title}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
          stroke="rgba(255,255,255,.38)" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span style={{
          fontSize: 11, color: "rgba(255,255,255,.42)", fontWeight: 500,
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>
          {item.location}
        </span>
      </div>
      <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.28)" }}>{item.date}</div>
    </div>
  </div>
);

// ── ResultRow — list layout, used on ResultsScreen ────────────────
export const ResultRow = ({ item, delay = 0, onClick }) => (
  <div
    className="result-row fade-up"
    style={{ animationDelay: `${delay}ms` }}
    onClick={onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onClick()}
  >
    {/* Thumbnail */}
    <div style={{
      width: 82, minWidth: 82, height: 82,
      background: item.imgColor || C.navy3,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 32, flexShrink: 0, overflow: "hidden",
    }}>
      {item.imageURL ? (
        <img
          src={item.imageURL}
          alt={item.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <span>{item.emoji || "📦"}</span>
      )}
    </div>

    {/* Meta */}
    <div style={{
      flex: 1, padding: "10px 12px",
      display: "flex", flexDirection: "column",
      justifyContent: "center", minWidth: 0,
    }}>
      <div style={{ marginBottom: 4 }}><TypeBadge type={item.type} small /></div>
      <div style={{
        fontFamily: "'Fraunces',serif", fontWeight: 700, fontSize: 14.5,
        color: "#fff", letterSpacing: "-.2px", lineHeight: 1.2,
        marginBottom: 4, whiteSpace: "nowrap",
        overflow: "hidden", textOverflow: "ellipsis",
      }}>
        {item.title}
      </div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,.42)" }}>{item.location}</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,.28)", marginTop: 2 }}>{item.date}</div>
    </div>

    {/* Chevron */}
    <div style={{ display: "flex", alignItems: "center", paddingRight: 14, color: "rgba(255,255,255,.22)" }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </div>
  </div>
);