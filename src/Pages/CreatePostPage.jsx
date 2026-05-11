import { useState, useRef, useCallback, useEffect } from "react";
import NavBar            from "../components/NavBar";
import { FormField, Spinner } from "../components/atoms";
import { useCreatePost } from "../hooks/useCreatePost";
import { CATEGORIES, CATEGORY_EMOJIS, LOCATIONS, C } from "../constants";

const todayStr = () => new Date().toISOString().split("T")[0];

// ── Upload zone ───────────────────────────────────────────────────
const UploadZone = ({ imageFile, onFileSelect, onClear, disabled }) => {
  const inputRef   = useRef(null);
  const previewUrl = imageFile ? URL.createObjectURL(imageFile) : null;
  const handleChange = e => {
    const f = e.target.files?.[0];
    if (f) onFileSelect(f);
    e.target.value = "";
  };

  return (
    <div>
      <input ref={inputRef} type="file" accept="image/*" capture="environment"
        onChange={handleChange} style={{ display:"none" }} aria-label="Upload image"/>
      {previewUrl ? (
        <div className="upload-zone has-image"
          style={{ position:"relative", borderRadius:12, overflow:"hidden", height:180 }}>
          <img src={previewUrl} alt="Preview"
            style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
          <div style={{ position:"absolute", inset:0,
            background:"linear-gradient(to top,rgba(0,0,0,.6) 0%,transparent 50%)" }}/>
          <div style={{ position:"absolute", bottom:10, left:12, right:12,
            display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:12, color:"rgba(255,255,255,.7)" }}>
              {imageFile.name.length > 28
                ? imageFile.name.slice(0,28)+"…"
                : imageFile.name}
            </span>
            <button type="button" className="btn-danger"
              onClick={e => { e.stopPropagation(); onClear(); }}
              disabled={disabled}
              style={{ padding:"5px 12px", fontSize:12 }}>
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="upload-zone" onClick={() => !disabled && inputRef.current?.click()}
          style={{
            padding:"28px 20px", display:"flex", flexDirection:"column",
            alignItems:"center", justifyContent:"center", gap:10,
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? .5 : 1,
          }}>
          <div style={{ width:52, height:52, borderRadius:14,
            background:"rgba(245,166,35,.1)", display:"flex",
            alignItems:"center", justifyContent:"center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={C.amber} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontWeight:700, fontSize:14, color:"#fff", marginBottom:4 }}>
              Add a Photo
            </div>
            <div style={{ fontSize:12.5, color:C.muted, lineHeight:1.5 }}>
              Tap to use camera or choose from gallery
            </div>
          </div>
          <div style={{ fontSize:11.5, color:"rgba(255,255,255,.22)",
            background:"rgba(255,255,255,.04)", borderRadius:6, padding:"4px 12px" }}>
            Optional — up to 5 MB
          </div>
        </div>
      )}
    </div>
  );
};

// ── Progress bar ──────────────────────────────────────────────────
const ProgressBar = ({ step, progress }) => {
  const label = step === "uploading" ? `Uploading image… ${progress}%`
              : step === "saving"    ? "Saving to database…"
              : "";
  const width = step === "saving" ? "90%" : `${progress}%`;

  return (
    <div style={{ background:C.navy3, border:`1px solid ${C.border}`,
      borderRadius:12, padding:"14px 16px" }}>
      <div style={{ fontSize:13, color:C.sub, marginBottom:10 }}>{label}</div>
      <div style={{ height:6, background:"rgba(255,255,255,.08)",
        borderRadius:99, overflow:"hidden" }}>
        <div className="progress-bar-fill" style={{ width }}/>
      </div>
    </div>
  );
};

// ── Inline success screen ─────────────────────────────────────────
const SuccessScreen = ({ type, onHome }) => {
  const [countdown, setCountdown] = useState(2);

  useEffect(() => {
    const t = setInterval(() =>
      setCountdown(n => (n <= 1 ? (clearInterval(t), 0) : n - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  // Auto-redirect after 2.2 s
  useEffect(() => {
    const t = setTimeout(onHome, 2200);
    return () => clearTimeout(t);
  }, [onHome]);

  return (
    <div style={{
      flex:1, display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      padding:"40px 28px", gap:0,
      animation:"fadeUp .4s cubic-bezier(.22,1,.36,1) both",
    }}>
      {/* Animated check */}
      <div style={{
        width:88, height:88, borderRadius:"50%",
        background:"rgba(63,169,109,.12)",
        border:"2px solid rgba(63,169,109,.35)",
        display:"flex", alignItems:"center", justifyContent:"center",
        marginBottom:28,
        animation:"checkPop .55s cubic-bezier(.22,1,.36,1) .05s both",
      }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
          stroke="#3fa96d" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
      </div>

      <div style={{
        fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:26,
        color:"#fff", letterSpacing:"-.5px", textAlign:"center",
        lineHeight:1.2, marginBottom:12,
        animation:"fadeUp .45s cubic-bezier(.22,1,.36,1) .15s both",
      }}>
        Report Published<br/>
        <span style={{ color:C.amber }}>Successfully</span>
      </div>

      <p style={{
        fontSize:14, color:C.sub, textAlign:"center",
        lineHeight:1.65, maxWidth:260, marginBottom:28,
        animation:"fadeUp .45s cubic-bezier(.22,1,.36,1) .22s both",
      }}>
        Your {type === "lost" ? "lost item report" : "found item report"} is
        now live and visible to the entire campus community.
      </p>

      <div style={{
        background: type === "lost" ? "rgba(232,85,85,.1)" : "rgba(63,169,109,.1)",
        border: `1px solid ${type === "lost" ? "rgba(232,85,85,.25)" : "rgba(63,169,109,.25)"}`,
        borderRadius:12, padding:"10px 22px",
        fontSize:13.5, fontWeight:700,
        color: type === "lost" ? "#f07070" : "#5dba8a",
        marginBottom:32,
        animation:"fadeUp .45s cubic-bezier(.22,1,.36,1) .28s both",
      }}>
        {type === "lost" ? "🔴 Lost Item Report" : "🟢 Found Item Report"} · Live
      </div>

      <div style={{
        display:"flex", alignItems:"center", gap:8,
        background:"rgba(255,255,255,.05)",
        border:"1px solid rgba(255,255,255,.1)",
        borderRadius:99, padding:"9px 18px",
        animation:"fadeUp .45s cubic-bezier(.22,1,.36,1) .35s both",
      }}>
        <Spinner size={13} color="rgba(255,255,255,.4)"/>
        <span style={{ fontSize:12.5, color:C.muted }}>
          Returning to feed in {countdown}s…
        </span>
      </div>
    </div>
  );
};

// ── Main page ─────────────────────────────────────────────────────
export default function CreatePostPage({ onBack, onHome }) {
  const { createPost, uploading, progress, submitStep, postError, reset } = useCreatePost();

  const [type,      setType]      = useState("lost");
  const [imageFile, setImage]     = useState(null);
  const [form, setForm] = useState({
    reportedBy:  "",
    title:       "",
    category:    "",
    location:    "",
    date:        todayStr(),
    description: "",
  });
  const [errors,    setErrors]    = useState({});
  const [success,   setSuccess]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Auto-navigate handled inside SuccessScreen; nothing needed here
  // except guarding against re-render after unmount.

  const set = field => e => {
    setForm(p => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors(p => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.reportedBy.trim())           e.reportedBy  = "Required";
    if (form.reportedBy.trim().length > 60) e.reportedBy = "Max 60 characters";
    if (!form.title.trim())                e.title       = "Required";
    if (form.title.trim().length > 80)     e.title       = "Max 80 characters";
    if (!form.category)                    e.category    = "Required";
    if (!form.location.trim())             e.location    = "Required";
    if (!form.date)                        e.date        = "Required";
    if (!form.description.trim())          e.description = "Required";
    return e;
  };

  const handleSubmit = useCallback(async () => {
    if (submitted || uploading) return;

    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      // Scroll to top so user sees the first error
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitted(true);
    const ok = await createPost({ ...form, type, imageFile });

    if (ok) {
      setSuccess(true);
    } else {
      setSubmitted(false); // allow retry on failure
    }
  }, [form, type, imageFile, createPost, submitted, uploading]);

  // ── Success screen ───────────────────────────────────────────────
  if (success) {
    return (
      <div style={{ display:"flex", flexDirection:"column", flex:1, background:"#080c17" }}>
        <NavBar title="Report an Item" showBack onBack={onHome}/>
        <SuccessScreen type={type} onHome={onHome}/>
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────────────────────
  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, background:"#080c17" }}>
      <NavBar title="Report an Item" showBack onBack={onBack}/>

      <div style={{ padding:"22px 18px 110px", display:"flex", flexDirection:"column", gap:20 }}>

        {/* Type toggle */}
        <div>
          <div style={{ fontSize:13, fontWeight:700,
            color:"rgba(255,255,255,.7)", marginBottom:10 }}>
            Report Type *
          </div>
          <div style={{ display:"flex", gap:10 }}>
            {[
              { id:"lost",  label:"🔴 I Lost Something",  inact:"lost-inactive",  act:"lost-active"  },
              { id:"found", label:"🟢 I Found Something", inact:"found-inactive", act:"found-active" },
            ].map(({ id, label, inact, act }) => (
              <button key={id} type="button"
                className={`type-toggle-btn ${type===id ? act : inact}`}
                onClick={() => setType(id)}
                disabled={uploading}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Reporter name ── */}
        <FormField label="Your Name" required error={errors.reportedBy}>
          <input
            className={`form-input${errors.reportedBy ? " error" : ""}`}
            type="text"
            placeholder="Enter your full name"
            value={form.reportedBy}
            onChange={set("reportedBy")}
            maxLength={60}
            disabled={uploading}
            autoComplete="name"
          />
        </FormField>

        {/* Image upload */}
        <div>
          <div style={{ fontSize:13, fontWeight:700,
            color:"rgba(255,255,255,.7)", marginBottom:10 }}>Photo</div>
          <UploadZone
            imageFile={imageFile}
            onFileSelect={setImage}
            onClear={() => { setImage(null); reset(); }}
            disabled={uploading}
          />
        </div>

        {/* Item title */}
        <FormField label="Item Title" required error={errors.title}>
          <input
            className={`form-input${errors.title ? " error" : ""}`}
            type="text"
            placeholder={type === "lost"
              ? "e.g. Blue North Face backpack"
              : "e.g. iPhone 15 Pro in black case"}
            value={form.title}
            onChange={set("title")}
            maxLength={80}
            disabled={uploading}
          />
          <div style={{ fontSize:11.5, color:C.muted, marginTop:5, textAlign:"right" }}>
            {form.title.length}/80
          </div>
        </FormField>

        {/* Category */}
        <FormField label="Category" required error={errors.category}>
          <select
            className={`form-input${errors.category ? " error" : ""}`}
            value={form.category}
            onChange={set("category")}
            disabled={uploading}>
            <option value="">Select a category…</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{CATEGORY_EMOJIS[cat]} {cat}</option>
            ))}
          </select>
        </FormField>

        {/* Location */}
        <FormField label="Location" required error={errors.location}>
          <select
            className={`form-input${errors.location ? " error" : ""}`}
            value={form.location}
            onChange={set("location")}
            disabled={uploading}>
            <option value="">Select a campus location…</option>
            {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </FormField>

        {/* Date */}
        <FormField label="Date" required error={errors.date}>
          <input
            className={`form-input${errors.date ? " error" : ""}`}
            type="date"
            value={form.date}
            max={todayStr()}
            onChange={set("date")}
            style={{ colorScheme:"dark" }}
            disabled={uploading}
          />
        </FormField>

        {/* Description */}
        <FormField label="Description" required error={errors.description}>
          <textarea
            className={`form-input${errors.description ? " error" : ""}`}
            placeholder={type === "lost"
              ? "Describe the item — colour, brand, distinguishing marks…"
              : "Where exactly did you find it? What condition is it in?"}
            rows={5}
            value={form.description}
            onChange={set("description")}
            disabled={uploading}
          />
        </FormField>

        {/* Progress */}
        {uploading && submitStep && (
          <ProgressBar step={submitStep} progress={progress}/>
        )}

        {/* Error */}
        {postError && (
          <div style={{
            background:"rgba(232,85,85,.1)",
            border:"1px solid rgba(232,85,85,.25)",
            borderRadius:12, padding:"14px 16px",
            fontSize:13, color:"#f07070", lineHeight:1.65,
            display:"flex", gap:10, alignItems:"flex-start",
          }}>
            <span style={{ fontSize:18, flexShrink:0 }}>⚠️</span>
            <div>
              <div style={{ fontWeight:700, marginBottom:4 }}>Publish failed</div>
              {postError}
              <div style={{ marginTop:10 }}>
                <button type="button" className="btn-danger"
                  onClick={() => { reset(); setSubmitted(false); }}
                  style={{ padding:"7px 16px", fontSize:13 }}>
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        <p style={{ fontSize:12, color:C.muted, textAlign:"center", lineHeight:1.65 }}>
          By submitting you confirm this report is accurate.
          Findit is a campus community service only.
        </p>
      </div>

      {/* Sticky submit */}
      <div style={{
        position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
        width:"100%", maxWidth:480,
        padding:"16px 18px 28px",
        background:"linear-gradient(to top,#080c17 65%,transparent)",
      }}>
        <button type="button" className="btn-primary"
          onClick={handleSubmit}
          disabled={uploading || submitted}
          style={{ width:"100%", padding:"15px", borderRadius:14, fontSize:16 }}>
          {uploading
            ? <>
                <Spinner size={18} color={C.navy}/>
                {submitStep === "uploading"
                  ? `Uploading… ${progress}%`
                  : "Publishing…"}
              </>
            : `Publish ${type === "lost" ? "Lost" : "Found"} Report`
          }
        </button>
      </div>
    </div>
  );
}