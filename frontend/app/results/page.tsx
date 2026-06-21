"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/types";
import SimilarProductCard from "@/components/SimilarProductCard";

const CATEGORY_ICONS: Record<string, string> = {
  "Sports Shoes": "👟",
  "Running Shoes": "🏃",
  "Casual Shoes": "👞",
  Laptop: "💻",
  Smartphone: "📱",
  "Mobile Phone": "📱",
  "T-Shirt": "👕",
  Dress: "👗",
  Jacket: "🧥",
  Headphones: "🎧",
  Earbuds: "🎵",
  Smartwatch: "⌚",
  Backpack: "🎒",
  Sunglasses: "🕶️",
  Tablet: "📱",
  Camera: "📷",
};

function SectionHeader({ icon, title, delay }: { icon: string; title: string; delay: number }) {
  return (
    <div
      className={`reveal reveal-delay-${delay}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "14px",
      }}
    >
      <span style={{ fontSize: "20px" }}>{icon}</span>
      <h2 style={{
        margin: 0,
        fontSize: "15px",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        color: "var(--text-secondary)",
      }}>
        {title}
      </h2>
    </div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisResult");
    const img = sessionStorage.getItem("productImageUrl");
    if (!stored) {
      router.push("/");
      return;
    }
    setResult(JSON.parse(stored));
    setImageUrl(img);
  }, [router]);

  if (!result) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <div className="spinner" />
      </div>
    );
  }

  const icon = CATEGORY_ICONS[result.category] || "📦";
  const confidencePct = Math.round(result.confidence * 100);

  return (
    <main style={{ position: "relative", minHeight: "100vh", zIndex: 1 }}>
      {/* Background orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px 24px 80px",
        position: "relative",
        zIndex: 1
      }}>
        {/* Top nav */}
        <div className="reveal" style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "8px 16px",
              color: "var(--text-secondary)",
              cursor: "pointer",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.borderColor = "var(--border-bright)")}
            onMouseOut={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            ← Analyze Another
          </button>

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: "999px",
            fontSize: "13px",
            color: "#c4b5fd",
          }}>
            ✅ Analysis Complete
          </div>
        </div>

        {/* Two-column layout: image + category */}
        <div className="reveal reveal-delay-1" style={{
          display: "grid",
          gridTemplateColumns: imageUrl ? "280px 1fr" : "1fr",
          gap: "20px",
          marginBottom: "20px",
        }}>
          {/* Product image */}
          {imageUrl && (
            <div className="glass-card" style={{
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Analyzed product"
                style={{
                  maxWidth: "100%",
                  maxHeight: "240px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}

          {/* Category card */}
          <div className="glass-card" style={{ padding: "28px" }}>
            <SectionHeader icon="🏷️" title="Product Category" delay={1} />
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <span style={{ fontSize: "48px" }}>{icon}</span>
              <div>
                <h3 className="gradient-text" style={{
                  margin: 0,
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}>
                  {result.category}
                </h3>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "var(--text-secondary)" }}>
                  AI Confidence: <strong style={{ color: "var(--text-primary)" }}>{result.confidence_pct}</strong>
                </p>
              </div>
            </div>

            {/* Confidence bar */}
            <div className="confidence-bar-track">
              <div
                className="confidence-bar-fill"
                style={{ width: `${confidencePct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="glass-card reveal reveal-delay-2" style={{ padding: "28px", marginBottom: "20px" }}>
          <SectionHeader icon="📝" title="Product Description" delay={2} />
          <p style={{
            fontSize: "17px",
            lineHeight: 1.7,
            color: "var(--text-primary)",
            margin: 0,
          }}>
            {result.description}
          </p>
        </div>

        {/* Keywords */}
        <div className="glass-card reveal reveal-delay-3" style={{ padding: "28px", marginBottom: "20px" }}>
          <SectionHeader icon="🔍" title="Search Keywords" delay={3} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {result.keywords.map((kw) => (
              <span key={kw} className="keyword-chip">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Similar Products */}
        <div className="glass-card reveal reveal-delay-4" style={{ padding: "28px" }}>
          <SectionHeader icon="🔗" title="Similar Products" delay={4} />

          {result.similar_products.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "32px",
              color: "var(--text-secondary)",
              fontSize: "15px",
            }}>
              <p style={{ fontSize: "32px", margin: "0 0 12px" }}>📭</p>
              No similar products yet — upload more images to build the catalog!
              <br />
              <span style={{ fontSize: "13px", opacity: 0.7 }}>
                Each uploaded image is stored and compared against future uploads.
              </span>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {result.similar_products.map((p, i) => (
                <SimilarProductCard key={p.id} product={p} rank={i + 1} />
              ))}
            </div>
          )}
        </div>

        {/* Product ID footer */}
        <p style={{
          textAlign: "center",
          marginTop: "28px",
          fontSize: "12px",
          color: "var(--text-secondary)",
          opacity: 0.5,
        }}>
          Product ID: {result.product_id}
        </p>
      </div>
    </main>
  );
}
