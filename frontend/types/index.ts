export interface SimilarProduct {
  id: string;
  name: string;
  category: string;
  similarity: number;
  similarity_pct: string;
}

export interface AnalysisResult {
  product_id: string;
  category: string;
  confidence: number;
  confidence_pct: string;
  description: string;
  keywords: string[];
  similar_products: SimilarProduct[];
}

export interface APIError {
  detail: string;
}
