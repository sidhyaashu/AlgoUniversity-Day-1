# 🤖 AI Product Intelligence Engine

> Automatically categorize products, generate descriptions, find similar items — all from a single image upload.

[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![CLIP](https://img.shields.io/badge/Model-CLIP-blue)](https://huggingface.co/openai/clip-vit-base-patch32)
[![BLIP](https://img.shields.io/badge/Model-BLIP-orange)](https://huggingface.co/Salesforce/blip-image-captioning-base)

---

## ✨ Features

| Feature | Technology |
|---|---|
| Product Category Classification | CLIP (zero-shot) |
| Natural Language Description | BLIP (conditional captioning) |
| Search Keywords | CLIP label scoring |
| Similar Product Search | CLIP embeddings + cosine similarity |

---

## 🏗️ Architecture

```mermaid
flowchart TD
    A[User Uploads Image] --> B[Next.js 15 Frontend]
    B --> C[FastAPI Backend]
    C --> D[CLIP Model]
    C --> E[BLIP Model]
    D --> F[Category + Keywords]
    D --> G[Image Embedding]
    G --> H[Similarity Search]
    E --> I[Product Description]
    F & H & I --> J[Unified Response]
    J --> B
```

---

## 🚀 Quick Start (Docker)

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- 6 GB free disk space (for AI model cache)
- 4 GB RAM minimum

### 1. Clone & Configure

```bash
git clone https://github.com/sidhyaashu/AlgoUniversity-Day-1.git
cd AlgoUniversity-Day-1
cp .env.example .env
```

### 2. Run

```bash
docker compose up --build
```

> ⏳ **First run takes ~5-10 minutes** — CLIP (~600MB) and BLIP (~900MB) models are downloaded and cached automatically.

### 3. Open

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

---

## 💻 Local Development (No Docker)

### Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

---

## 📡 API Reference

### `POST /api/analyze`

Upload a product image and receive full AI analysis.

**Request:**
```
Content-Type: multipart/form-data
Body: image (file)
```

**Response:**
```json
{
  "product_id": "uuid",
  "category": "Sports Shoes",
  "confidence": 0.91,
  "confidence_pct": "91.0%",
  "description": "A pair of black Nike running shoes with cushioned sole.",
  "keywords": ["Running Shoes", "Sports Footwear", "Nike Shoes"],
  "similar_products": [
    {
      "id": "uuid",
      "name": "Sports Shoes #1",
      "category": "Sports Shoes",
      "similarity": 0.94,
      "similarity_pct": "94.0%"
    }
  ]
}
```

### `GET /health`
Returns `{"status": "ok", "models": ["clip", "blip"]}`

---

## ☁️ Deploy to AWS EC2

### 1. Launch Instance
- **AMI:** Ubuntu 22.04 LTS
- **Instance type:** `t3.medium` (2 vCPU, 4 GB RAM) — **minimum for both models**
- **Storage:** 20 GB gp3
- **Security group inbound rules:**
  - SSH (22)
  - HTTP (80)
  - Custom TCP (3000)
  - Custom TCP (8000)

### 2. Install Dependencies

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y docker.io docker-compose-plugin git
sudo usermod -aG docker $USER
newgrp docker
```

### 3. Clone & Run

```bash
git clone https://github.com/sidhyaashu/AlgoUniversity-Day-1.git
cd AlgoUniversity-Day-1
cp .env.example .env
# Edit .env if needed
docker compose up -d --build
```

### 4. Set Up Domain (Optional)

```bash
# Point productai.sidhyax.xyz A record to EC2 public IP
sudo apt install -y nginx certbot python3-certbot-nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/productai

# Add:
# server {
#     server_name productai.sidhyax.xyz;
#     location / { proxy_pass http://localhost:3000; }
#     location /api { proxy_pass http://localhost:8000; }
# }

sudo certbot --nginx -d productai.sidhyax.xyz
```

---

## 📊 Evaluation Metrics

| Metric | Method |
|---|---|
| Category Accuracy | CLIP confidence score per prediction |
| Description Quality | Human rating 1-5 (Relevance, Readability, Completeness) |
| Similar Product Relevance | Cosine similarity score (higher = more relevant) |

---

## 🔮 Future Enhancements

- [ ] Price prediction using historical data
- [ ] Duplicate product detection
- [ ] Multilingual description generation
- [ ] Personalized product recommendations
- [ ] Inventory intelligence dashboard

---

## 🧑‍💻 Tech Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS
- **Backend:** FastAPI, Python 3.11
- **AI Models:** CLIP (`openai/clip-vit-base-patch32`), BLIP (`Salesforce/blip-image-captioning-base`)
- **Infrastructure:** Docker, Docker Compose

---

*Built for GEN AI Bootcamp — Day 1 Homework*
