"use client";

import { useCallback, useState, useRef } from "react";
import Image from "next/image";

interface Props {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

export default function ImageUploader({ onFileSelected, disabled }: Props) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file (JPEG, PNG, WEBP, etc.)");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert("Image must be smaller than 10 MB");
        return;
      }

      const url = URL.createObjectURL(file);
      setPreview(url);
      setFileName(file.name);
      onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  return (
    <div
      className={`upload-zone ${isDragOver ? "drag-over" : ""} ${disabled ? "opacity-50" : ""}`}
      style={{ minHeight: "280px", display: "flex", alignItems: "center", justifyContent: "center" }}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleChange}
        disabled={disabled}
      />

      {preview ? (
        <div style={{ width: "100%", textAlign: "center", padding: "16px" }}>
          <div style={{
            position: "relative",
            display: "inline-block",
            borderRadius: "12px",
            overflow: "hidden",
            maxHeight: "220px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.4)"
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Product preview"
              style={{ maxHeight: "220px", maxWidth: "100%", display: "block", objectFit: "contain" }}
            />
          </div>
          <p style={{ marginTop: "12px", fontSize: "13px", color: "var(--text-secondary)" }}>
            📎 {fileName} &nbsp;·&nbsp;
            <span style={{ color: "var(--accent-purple)", cursor: "pointer" }}>
              Click to change
            </span>
          </p>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 24px" }}>
          <div style={{
            width: "72px", height: "72px", margin: "0 auto 20px",
            background: "rgba(124,58,237,0.15)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1px solid rgba(124,58,237,0.3)"
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5">
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
          </div>
          <p style={{ fontSize: "18px", fontWeight: 600, marginBottom: "8px", color: "var(--text-primary)" }}>
            Drop your product image here
          </p>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "20px" }}>
            or click to browse · JPEG, PNG, WEBP · max 10 MB
          </p>
          <div style={{
            display: "inline-flex", gap: "24px",
            padding: "12px 24px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "10px",
            border: "1px solid var(--border)"
          }}>
            {["👟 Shoes", "💻 Laptop", "📱 Phone", "👕 Clothing"].map(item => (
              <span key={item} style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{item}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
