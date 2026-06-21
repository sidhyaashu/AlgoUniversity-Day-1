"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "@/components/ImageUploader";
import { analyzeProduct } from "@/lib/api";

export default function HomePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelected = useCallback((f: File) => {
    setFile(f);
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    try {
      const result = await analyzeProduct(file);
      // Store result in sessionStorage to pass to results page
      sessionStorage.setItem("analysisResult", JSON.stringify(result));
      // Store image preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        sessionStorage.setItem("productImageUrl", e.target?.result as string);
        router.push("/results");
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Is the backend running?");
      setLoading(false);
    }
  };

  return (
    <main style={{ position: "relative", minHeight: "100vh", zIndex: 1 }}>
      {/* Animated background orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div style={{
        maxWidth: "720px",
        margin: "0 auto",
        padding: "60px 24px",
        position: "relative",
        zIndex: 1
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: "999px",
            fontSize: "13px",
            color: "#c4b5fd",
            marginBottom: "24px"
          }}>
            <span className="pulse-dot" style={{ width: "6px", height: "6px", background: "#a78bfa", borderRadius: "50%", display: "inline-block" }} />
            Powered by CLIP + BLIP · AI Product Intelligence
          </div>

          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            margin: "0 0 16px",
            letterSpacing: "-0.03em"
          }}>
            <span className="gradient-text">AI Product</span>
            <br />
            Intelligence Engine
          </h1>

          <p style={{
            fontSize: "18px",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            maxWidth: "520px",
            margin: "0 auto"
          }}>
            Upload any product image and instantly get{" "}
            <strong style={{ color: "var(--text-primary)" }}>category</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>description</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>keywords</strong>, and{" "}
            <strong style={{ color: "var(--text-primary)" }}>similar products</strong>.
          </p>
        </div>

        {/* Feature pills */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "40px"
        }}>
          {[
            { icon: "🏷️", label: "Auto Category" },
            { icon: "📝", label: "AI Description" },
            { icon: "🔍", label: "Smart Keywords" },
            { icon: "🔗", label: "Similar Products" },
          ].map(({ icon, label }) => (
            <div key={label} className="glass-card" style={{
              padding: "8px 16px",
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}>
              {icon} {label}
            </div>
          ))}
        </div>

        {/* Upload card */}
        <div className="glass-card" style={{ padding: "24px", marginBottom: "20px" }}>
          <ImageUploader onFileSelected={handleFileSelected} disabled={loading} />
        </div>

        {/* Error message */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: "12px",
            padding: "14px 18px",
            marginBottom: "16px",
            color: "#fca5a5",
            fontSize: "14px"
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Analyze button */}
        <button
          className="btn-gradient"
          onClick={handleAnalyze}
          disabled={!file || loading}
          style={{
            width: "100%",
            padding: "16px",
            fontSize: "17px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px"
          }}
        >
          {loading ? (
            <>
              <div className="spinner" />
              Analyzing with AI...
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              Analyze Product
            </>
          )}
        </button>

        {/* Footer note */}
        <p style={{
          textAlign: "center",
          marginTop: "24px",
          fontSize: "13px",
          color: "var(--text-secondary)"
        }}>
          First analysis may take ~10s while AI models warm up
        </p>
      </div>
    </main>
  );
}
