import { SimilarProduct } from "@/types";

interface Props {
  product: SimilarProduct;
  rank: number;
}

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

function getIcon(category: string): string {
  return CATEGORY_ICONS[category] || "📦";
}

export default function SimilarProductCard({ product, rank }: Props) {
  const pct = Math.round(product.similarity * 100);
  const barColor =
    pct >= 80
      ? "linear-gradient(90deg, #7c3aed, #3b82f6)"
      : pct >= 60
      ? "linear-gradient(90deg, #3b82f6, #06b6d4)"
      : "linear-gradient(90deg, #6366f1, #8b5cf6)";

  return (
    <div
      className="glass-card"
      style={{
        padding: "16px",
        display: "flex",
        gap: "14px",
        alignItems: "flex-start",
      }}
    >
      {/* Rank badge */}
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: "rgba(124,58,237,0.2)",
          border: "1px solid rgba(124,58,237,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "13px",
          fontWeight: 700,
          color: "#a78bfa",
          flexShrink: 0,
        }}
      >
        {rank}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
          <div>
            <p style={{ fontWeight: 600, fontSize: "14px", margin: 0, color: "var(--text-primary)" }}>
              {getIcon(product.category)} {product.name}
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: "2px 0 0" }}>
              {product.category}
            </p>
          </div>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: pct >= 80 ? "#a78bfa" : "#7dd3fc",
              flexShrink: 0,
              marginLeft: "8px",
            }}
          >
            {pct}%
          </span>
        </div>

        {/* Similarity bar */}
        <div className="confidence-bar-track">
          <div
            className="confidence-bar-fill"
            style={{ width: `${pct}%`, background: barColor }}
          />
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
          Visual similarity
        </p>
      </div>
    </div>
  );
}
