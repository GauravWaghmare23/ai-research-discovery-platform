from fastapi import FastAPI
from pydantic import BaseModel

import joblib
import pandas as pd

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

from fastapi.middleware.cors import CORSMiddleware


# ====================================
# FASTAPI APP
# ====================================

app = FastAPI(
    title="AI Scientific Literature Discovery Platform"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ====================================
# LOAD ML MODELS
# ====================================

model = joblib.load(
    "D:/engineering-coding/research-discovery-platform/models/paper_classifier.pkl"
)

vectorizer = joblib.load(
    "D:/engineering-coding/research-discovery-platform/models/vectorizer.pkl"
)


# ====================================
# LOAD DATASET
# ====================================

papers_df = pd.read_csv(
    "D:/engineering-coding/research-discovery-platform/dataset/clean_papers.csv"
)

papers_df = papers_df.head(5000)

papers_df["text"] = (
    papers_df["title"].fillna("")
    + " "
    + papers_df["summary"].fillna("")
)


# ====================================
# LOAD EMBEDDINGS
# ====================================

embeddings = joblib.load(
    "D:/engineering-coding/research-discovery-platform/models/paper_embeddings.pkl"
)


# ====================================
# LOAD SENTENCE TRANSFORMER
# ====================================

embedding_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


# ====================================
# REQUEST SCHEMAS
# ====================================

class PaperRequest(BaseModel):
    text: str


class SearchRequest(BaseModel):
    query: str


# ====================================
# HOME
# ====================================

@app.get("/")
def home():
    return {
        "message": "AI Scientific Literature Discovery Platform",
        "status": "running"
    }


# ====================================
# STATS API
# ====================================

@app.get("/stats")
def stats():

    full_df = pd.read_csv(
        "D:/engineering-coding/research-discovery-platform/dataset/clean_papers.csv"
    )

    return {
        "total_papers": len(full_df),
        "research_domains": full_df["category"].nunique(),
        "model_accuracy": 72.94,
        "embeddings": 5000
    }


# ====================================
# DASHBOARD API
# ====================================

@app.get("/dashboard")
def dashboard():

    top_categories = (
        pd.read_csv(
            "D:/engineering-coding/research-discovery-platform/dataset/clean_papers.csv"
        )["category"]
        .value_counts()
        .head(10)
        .to_dict()
    )

    return top_categories

# ====================================
# CATEGORY PREDICTION
# ====================================

@app.post("/predict")
def predict(req: PaperRequest):

    vector = vectorizer.transform(
        [req.text]
    )

    prediction = model.predict(
        vector
    )[0]

    return {
        "predicted_category": prediction
    }


# ====================================
# SEMANTIC SEARCH
# ====================================

@app.post("/search")
def search(req: SearchRequest):

    query_embedding = embedding_model.encode(
        [req.query]
    )

    similarities = cosine_similarity(
        query_embedding,
        embeddings
    )[0]

    indices = similarities.argsort()[-5:][::-1]

    results = []

    for idx in indices:

        row = papers_df.iloc[idx]

        results.append(
            {
                "title": row["title"],
                "category": row["category"],
                "summary": str(row["summary"])[:400],
                "score": round(
                    float(similarities[idx]),
                    4
                )
            }
        )

    return results


# ====================================
# PAPER RECOMMENDATION
# ====================================

@app.post("/recommend")
def recommend(req: SearchRequest):

    query_embedding = embedding_model.encode(
        [req.query]
    )

    similarities = cosine_similarity(
        query_embedding,
        embeddings
    )[0]

    indices = similarities.argsort()[-5:][::-1]

    recommendations = []

    for idx in indices:

        row = papers_df.iloc[idx]

        recommendations.append(
            {
                "title": row["title"],
                "category": row["category"],
                "summary": str(row["summary"])[:400],
                "score": round(
                    float(similarities[idx]),
                    4
                )
            }
        )

    return recommendations