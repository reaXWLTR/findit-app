import { useState, useCallback } from "react";
import GlobalStyles       from "./styles/GlobalStyles";
import HomePage           from "./pages/HomePage";
import ResultsPage        from "./pages/ResultsPage";
import DetailPage         from "./pages/DetailPage";
import ClaimPage          from "./pages/ClaimPage";
import CreatePostPage     from "./pages/CreatePostPage";

const INITIAL = {
  screen:      "home",
  item:        null,
  searchQuery: "",
  filter:      { type: "all", category: "all" },
};

export default function App() {
  const [nav, setNav] = useState(INITIAL);

  const go = useCallback((screen, extras = {}) => {
    setNav((prev) => ({ ...prev, screen, ...extras }));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goHome = useCallback(() => {
    setNav(INITIAL);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goBack = useCallback(() => {
    setNav((prev) => {
      const map = { detail: "results", claim: "detail", results: "home", create: "home" };
      return { ...prev, screen: map[prev.screen] || "home" };
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goResults = useCallback((q, f) => go("results", { searchQuery: q, filter: f }), [go]);
  const goDetail  = useCallback((item) => go("detail",  { item }),  [go]);
  const goClaim   = useCallback((item) => go("claim",   { item }),  [go]);
  const goCreate  = useCallback(()     => go("create"),             [go]);

  return (
    <>
      <GlobalStyles />
      <div style={{
        minHeight:     "100dvh",
        background:    "#080c17",
        display:       "flex",
        flexDirection: "column",
        maxWidth:      480,
        margin:        "0 auto",
        position:      "relative",
        overflowX:     "hidden",
      }}>
        {nav.screen === "home"    && <HomePage     onSearch={goResults} onItemClick={goDetail} onCreatePost={goCreate} />}
        {nav.screen === "results" && <ResultsPage  searchQuery={nav.searchQuery} filter={nav.filter} onBack={goBack} onItemClick={goDetail} onCreatePost={goCreate} />}
        {nav.screen === "detail"  && <DetailPage   item={nav.item} onBack={goBack} onClaim={goClaim} onHome={goHome} />}
        {nav.screen === "claim"   && <ClaimPage    item={nav.item} onBack={goBack} onHome={goHome} />}
        {nav.screen === "create"  && <CreatePostPage onBack={goBack} onHome={goHome} />}
      </div>
    </>
  );
}