import { useState, useEffect } from "react";
import { collection, query, orderBy, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * useItems — subscribes to unclaimed posts only.
 * Firestore filters claimed:true documents server-side so they
 * never appear in the home feed or search results.
 */
export function useItems() {
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    setLoading(true);

    // Only fetch posts where claimed is not true.
    // This covers both claimed:false AND documents that don't have
    // the claimed field yet (legacy posts before the field existed).
    const q = query(
      collection(db, "items"),
      where("claimed", "!=", true),
      orderBy("claimed"),          // required when using != with orderBy
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        setItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("[useItems]", err);

        // Fallback: if the composite index doesn't exist yet, fetch
        // everything and filter client-side so the app still works.
        if (err.code === "failed-precondition") {
          const fallback = query(
            collection(db, "items"),
            orderBy("createdAt", "desc")
          );
          return onSnapshot(fallback, (snap) => {
            setItems(
              snap.docs
                .map(d => ({ id: d.id, ...d.data() }))
                .filter(it => it.claimed !== true)
            );
            setLoading(false);
            setError(null);
          });
        }

        setError(err.message);
        setLoading(false);
      }
    );

    return unsub;
  }, []);

  return { items, loading, error };
}