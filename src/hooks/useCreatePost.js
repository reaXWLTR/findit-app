import { useState, useCallback } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { CATEGORY_EMOJIS, CATEGORY_COLORS } from "../constants";

const IMGBB_API_KEY = "581387ddfedeeef50fb1dd1c3755c6e7";

async function uploadToImgBB(file) {
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });

  const form = new FormData();
  form.append("key",   IMGBB_API_KEY);
  form.append("image", base64);
  form.append("name",  `findit_${Date.now()}`);

  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body:   form,
  });

  if (!res.ok) throw new Error(`ImgBB upload failed (${res.status})`);
  const json = await res.json();
  if (!json.success) throw new Error(json.error?.message || "ImgBB upload failed");
  return json.data.url;
}

export function useCreatePost() {
  const [uploading,  setUploading]  = useState(false);
  const [progress,   setProgress]   = useState(0);
  const [submitStep, setSubmitStep] = useState("");
  const [postError,  setPostError]  = useState(null);

  const reset = useCallback(() => {
    setUploading(false);
    setProgress(0);
    setSubmitStep("");
    setPostError(null);
  }, []);

  /**
   * formData shape:
   *   type, title, description, category, location,
   *   date, reportedBy, imageFile
   */
  const createPost = useCallback(async (formData) => {
    setUploading(true);
    setPostError(null);
    setProgress(0);

    try {
      let imageURL = null;

      // ── 1. Upload image to ImgBB ──────────────────────────────
      if (formData.imageFile) {
        setSubmitStep("uploading");
        setProgress(30);
        imageURL = await uploadToImgBB(formData.imageFile);
        setProgress(100);
      }

      // ── 2. Write to Firestore "items" collection ──────────────
      setSubmitStep("saving");

      await addDoc(collection(db, "items"), {
        type:        formData.type,
        title:       formData.title.trim(),
        description: formData.description.trim(),
        category:    formData.category,
        location:    formData.location.trim(),
        date:        formData.date,
        reportedBy:  formData.reportedBy.trim(),   // ← real name, never "Anonymous"
        time:        new Date().toLocaleTimeString("en-US", {
                       hour: "2-digit", minute: "2-digit",
                     }),
        imageURL:    imageURL || null,
        emoji:       CATEGORY_EMOJIS[formData.category] || "📦",
        imgColor:    CATEGORY_COLORS[formData.category] ||
                       "linear-gradient(145deg,#1a2236,#2a3448,#1e2a3e)",
        claimed:     false,
        createdAt:   serverTimestamp(),
      });

      setSubmitStep("done");
      return true;

    } catch (err) {
      console.error("[createPost]", err);
      setPostError(err.message || "Something went wrong. Please try again.");
      setSubmitStep("");
      return false;

    } finally {
      setUploading(false);
    }
  }, []);

  return { createPost, uploading, progress, submitStep, postError, reset };
}