/**
 * GlobalStyles — injects all app-wide CSS as a <style> tag.
 * Keeps the project dependency-free (no styled-components, no CSS modules).
 * Mount once at the top of App.jsx.
 */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900;1,9..144,700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body, #root { height: 100%; }
    body {
      background: #080c17;
      font-family: 'DM Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    ::-webkit-scrollbar { width: 0; height: 0; }

    /* ── Keyframes ── */
    @keyframes fadeUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
    @keyframes slideUp   { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideIn   { from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
    @keyframes popIn     { 0%{transform:scale(.88);opacity:0} 60%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
    @keyframes scanLine  { 0%{top:8px} 100%{top:calc(100% - 8px)} }
    @keyframes spin      { to{transform:rotate(360deg)} }
    @keyframes checkPop  { 0%{transform:scale(0) rotate(-20deg);opacity:0} 60%{transform:scale(1.1) rotate(5deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
    @keyframes overlayIn { from{opacity:0} to{opacity:1} }
    @keyframes shimmerAnim { from{background-position:-400px 0} to{background-position:400px 0} }

    /* ── Animation helpers ── */
    .fade-up  { animation: fadeUp  .42s cubic-bezier(.22,1,.36,1) both; }
    .fade-in  { animation: fadeIn  .3s  ease both; }
    .slide-up { animation: slideUp .4s  cubic-bezier(.22,1,.36,1) both; }
    .slide-in { animation: slideIn .38s cubic-bezier(.22,1,.36,1) both; }
    .pop-in   { animation: popIn   .48s cubic-bezier(.22,1,.36,1) both; }

    /* ── Buttons ── */
    .btn-primary {
      background: #f5a623; color: #0d1220; border: none; border-radius: 12px;
      font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 15px;
      cursor: pointer; display: flex; align-items: center;
      justify-content: center; gap: 8px;
      transition: transform .12s, box-shadow .18s, background .15s, opacity .15s;
      -webkit-tap-highlight-color: transparent; user-select: none;
    }
    .btn-primary:hover:not(:disabled) {
      background: #f7b84a;
      box-shadow: 0 6px 22px rgba(245,166,35,.35);
    }
    .btn-primary:active:not(:disabled) { transform: scale(.97); box-shadow: none; }
    .btn-primary:disabled { opacity: .5; cursor: not-allowed; }

    .btn-ghost {
      background: rgba(255,255,255,.08); color: rgba(255,255,255,.75);
      border: 1px solid rgba(255,255,255,.14); border-radius: 10px;
      font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 13px;
      cursor: pointer; transition: all .15s;
      -webkit-tap-highlight-color: transparent; user-select: none;
    }
    .btn-ghost:hover  { background: rgba(255,255,255,.14); color: #fff; }
    .btn-ghost:active { transform: scale(.97); }

    .btn-danger {
      background: rgba(232,85,85,.12); color: #f07070;
      border: 1px solid rgba(232,85,85,.25); border-radius: 10px;
      font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 13px;
      cursor: pointer; transition: all .15s;
      -webkit-tap-highlight-color: transparent;
    }
    .btn-danger:hover  { background: rgba(232,85,85,.2); }
    .btn-danger:active { transform: scale(.97); }

    /* ── Cards ── */
    .item-card {
      background: #1a2236; border-radius: 14px; overflow: hidden;
      cursor: pointer; border: 1px solid rgba(255,255,255,.07);
      transition: transform .18s, box-shadow .18s;
      -webkit-tap-highlight-color: transparent;
    }
    .item-card:hover  { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,.35); }
    .item-card:active { transform: translateY(-1px) scale(.99); }

    .result-row {
      background: #1a2236; border-radius: 14px; overflow: hidden;
      cursor: pointer; border: 1px solid rgba(255,255,255,.07);
      display: flex;
      transition: transform .15s, box-shadow .15s, border-color .15s;
      -webkit-tap-highlight-color: transparent;
    }
    .result-row:hover  {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0,0,0,.3);
      border-color: rgba(255,255,255,.13);
    }
    .result-row:active { transform: scale(.99); }

    /* ── Inputs ── */
    .search-input {
      width: 100%; background: rgba(255,255,255,.07);
      border: 1.5px solid rgba(255,255,255,.11); border-radius: 12px;
      padding: 12px 16px 12px 42px; color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 14px;
      outline: none; transition: border-color .2s, background .2s;
      caret-color: #f5a623;
    }
    .search-input::placeholder { color: rgba(255,255,255,.3); }
    .search-input:focus { border-color: #f5a623; background: rgba(255,255,255,.10); }

    .form-input {
      width: 100%; background: rgba(255,255,255,.06);
      border: 1.5px solid rgba(255,255,255,.12); border-radius: 10px;
      padding: 13px 14px; color: #fff;
      font-family: 'DM Sans', sans-serif; font-size: 14.5px;
      outline: none; transition: border-color .2s, background .18s;
      caret-color: #f5a623; appearance: none; -webkit-appearance: none;
    }
    .form-input::placeholder { color: rgba(255,255,255,.28); }
    .form-input:focus   { border-color: #f5a623; background: rgba(255,255,255,.09); }
    .form-input.error   { border-color: rgba(232,85,85,.6) !important; }
    textarea.form-input { resize: none; line-height: 1.6; }
    select.form-input   { cursor: pointer; }
    select.form-input option { background: #1a2236; color: #fff; }

    /* ── Filter chips ── */
    .chip {
      padding: 7px 15px; border-radius: 99px;
      font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
      cursor: pointer; white-space: nowrap;
      transition: all .15s; border: 1.5px solid transparent;
      -webkit-tap-highlight-color: transparent;
    }
    .chip-all   { background: rgba(255,255,255,.08);  color: rgba(255,255,255,.65);  border-color: rgba(255,255,255,.12); }
    .chip-lost  { background: rgba(232,85,85,.1);     color: #f07070;                border-color: rgba(232,85,85,.2);   }
    .chip-found { background: rgba(63,169,109,.1);    color: #5dba8a;                border-color: rgba(63,169,109,.2);  }
    .chip-cat   { background: rgba(255,255,255,.06);  color: rgba(255,255,255,.5);   border-color: rgba(255,255,255,.1); }
    .chip.active-all   { background: #fff;     color: #0d1220; border-color: #fff;     font-weight: 700; }
    .chip.active-lost  { background: #e85555;  color: #fff;    border-color: #e85555;  box-shadow: 0 4px 14px rgba(232,85,85,.35); }
    .chip.active-found { background: #3fa96d;  color: #fff;    border-color: #3fa96d;  box-shadow: 0 4px 14px rgba(63,169,109,.35); }
    .chip.active-cat   { background: #f5a623;  color: #0d1220; border-color: #f5a623;  font-weight: 700; }

    /* ── Type badges ── */
    .badge-lost  { background: #e85555; color: #fff; }
    .badge-found { background: #3fa96d; color: #fff; }

    /* ── Type toggle ── */
    .type-toggle-btn {
      flex: 1; padding: 11px 0; border-radius: 10px; border: 2px solid transparent;
      font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 14px;
      cursor: pointer; transition: all .18s;
      -webkit-tap-highlight-color: transparent;
    }
    .type-toggle-btn.lost-inactive  { background: rgba(232,85,85,.08);  color: rgba(232,85,85,.6); }
    .type-toggle-btn.lost-active    { background: #e85555; color: #fff; border-color: #e85555; box-shadow: 0 4px 16px rgba(232,85,85,.3); }
    .type-toggle-btn.found-inactive { background: rgba(63,169,109,.08); color: rgba(63,169,109,.6); }
    .type-toggle-btn.found-active   { background: #3fa96d; color: #fff; border-color: #3fa96d; box-shadow: 0 4px 16px rgba(63,169,109,.3); }

    /* ── QR scan line ── */
    .scan-line {
      position: absolute; left: 10px; right: 10px; height: 2px;
      background: linear-gradient(90deg, transparent, #f5a623, transparent);
      animation: scanLine 1.8s ease-in-out infinite alternate;
      border-radius: 2px; pointer-events: none;
    }

    /* ── Image upload zone ── */
    .upload-zone {
      border: 2px dashed rgba(255,255,255,.18); border-radius: 12px;
      transition: border-color .2s, background .2s; cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .upload-zone:hover    { border-color: rgba(245,166,35,.5); background: rgba(245,166,35,.04); }
    .upload-zone.has-image { border-style: solid; border-color: rgba(245,166,35,.3); }

    /* ── Success overlay ── */
    .success-overlay {
      position: fixed; inset: 0; z-index: 100;
      background: rgba(8,12,23,.85); backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      animation: overlayIn .25s ease both;
    }
    .success-card {
      background: #1a2236; border-radius: 24px; padding: 36px 28px;
      margin: 20px; max-width: 340px; width: 100%;
      border: 1px solid rgba(245,166,35,.2);
      box-shadow: 0 24px 60px rgba(0,0,0,.6);
      animation: slideUp .42s cubic-bezier(.22,1,.36,1) both;
      display: flex; flex-direction: column;
      align-items: center; gap: 16px; text-align: center;
    }
    .check-circle {
      width: 72px; height: 72px; border-radius: 50%;
      background: rgba(63,169,109,.15); border: 2px solid rgba(63,169,109,.4);
      display: flex; align-items: center; justify-content: center;
      animation: checkPop .55s cubic-bezier(.22,1,.36,1) .15s both;
    }

    /* ── Progress bar fill ── */
    .progress-bar-fill {
      height: 100%; border-radius: 99px;
      background: linear-gradient(90deg, #f5a623, #f7c84a);
      transition: width .3s ease;
    }

    /* ── Skeleton shimmer ── */
    .shimmer {
      background: linear-gradient(
        90deg,
        rgba(255,255,255,.04) 25%,
        rgba(255,255,255,.08) 50%,
        rgba(255,255,255,.04) 75%
      );
      background-size: 400px 100%;
      animation: shimmerAnim 1.5s infinite linear;
      border-radius: 8px;
    }
  `}</style>
);

export default GlobalStyles;