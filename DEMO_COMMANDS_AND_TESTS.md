# AI Scientific Literature Discovery Platform

## Demo Commands, Test Queries & Showcase Guide

---

# Project Startup Commands

## Backend Setup

Navigate to backend project folder:

```bash
cd research-discovery-platform
```

Create virtual environment (first time only):

```bash
python -m venv venv
```

Activate virtual environment:

### Windows

```bash
venv\Scripts\activate
```

### Linux / WSL

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run FastAPI backend:

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

Open new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

---

# Daily Quick Start

## Terminal 1

```bash
cd research-discovery-platform

venv\Scripts\activate

uvicorn main:app --reload
```

## Terminal 2

```bash
cd frontend

npm run dev
```

---

# API Endpoints

## Home

```http
GET /
```

Returns:

```json
{
  "message": "AI Scientific Literature Discovery Platform",
  "status": "running"
}
```

---

## Statistics

```http
GET /stats
```

Returns:

```json
{
  "total_papers": 136179,
  "research_domains": 138,
  "model_accuracy": 72.94,
  "embeddings": 5000
}
```

---

## Dashboard

```http
GET /dashboard
```

Returns category distribution data.

---

## Predict Category

```http
POST /predict
```

Request:

```json
{
  "text": "This paper proposes a transformer architecture."
}
```

---

## Semantic Search

```http
POST /search
```

Request:

```json
{
  "query": "transformer language models"
}
```

---

## Recommendation Engine

```http
POST /recommend
```

Request:

```json
{
  "query": "large language models"
}
```

---

# Category Prediction Test Inputs

## Natural Language Processing

```text
This paper proposes a transformer-based architecture for machine translation and language understanding tasks using self-attention mechanisms.
```

Expected Category:

```text
Computation and Language (Natural Language Processing)
```

---

## Computer Vision

```text
We introduce a convolutional neural network architecture for object detection and image classification. Experimental results demonstrate superior performance on ImageNet and COCO datasets.
```

Expected Category:

```text
Computer Vision and Pattern Recognition
```

---

## Machine Learning

```text
We compare Random Forest, XGBoost and Gradient Boosting models for large-scale predictive analytics.
```

Expected Category:

```text
Machine Learning
```

---

## Robotics

```text
This work presents an autonomous navigation framework for mobile robots using reinforcement learning and sensor fusion.
```

Expected Category:

```text
Robotics
```

---

## Statistics

```text
A Bayesian inference framework is proposed for estimating parameters in hierarchical probabilistic models.
```

Expected Category:

```text
Machine Learning (Statistics)
```

---

## Information Retrieval

```text
We propose a semantic ranking algorithm that improves document retrieval using relevance feedback and embedding-based similarity.
```

Expected Category:

```text
Information Retrieval
```

---

# Semantic Search Queries

Use these in Semantic Search.

```text
transformer language models
```

```text
large language models
```

```text
attention mechanism
```

```text
natural language processing
```

```text
machine translation
```

```text
computer vision
```

```text
image classification
```

```text
object detection
```

```text
image segmentation
```

```text
deep learning
```

```text
machine learning
```

```text
reinforcement learning
```

```text
robotics
```

```text
autonomous systems
```

```text
recommendation systems
```

```text
semantic search
```

```text
knowledge graphs
```

```text
graph neural networks
```

```text
federated learning
```

```text
multimodal learning
```

```text
neural networks
```

```text
distributed computing
```

```text
cryptography
```

```text
software engineering
```

```text
information retrieval
```

---

# Recommendation Engine Queries

Use these for recommendation engine demos.

```text
large language models
```

```text
chatgpt
```

```text
transformers
```

```text
generative ai
```

```text
computer vision
```

```text
image classification
```

```text
object detection
```

```text
robotics
```

```text
autonomous vehicles
```

```text
machine learning
```

```text
deep learning
```

```text
semantic retrieval
```

```text
recommendation engine
```

```text
graph neural networks
```

```text
knowledge representation
```

```text
search ranking
```

```text
natural language processing
```

```text
federated learning
```

```text
neural architecture search
```

```text
reinforcement learning
```

---

# Screenshots for LinkedIn

Take screenshots of:

### 1. Landing Page

* Hero section
* Statistics cards

---

### 2. Semantic Search

Search:

```text
transformer language models
```

Capture:

* Search box
* Top 5 results
* Similarity scores

---

### 3. Recommendation Engine

Search:

```text
large language models
```

Capture:

* Recommendation cards
* Match percentages

---

### 4. Category Prediction

Input:

```text
We introduce a convolutional neural network architecture for object detection and image classification.
```

Capture:

* Predicted category result

---

### 5. Swagger API Documentation

Capture:

* All endpoints visible

---

### 6. Dataset Analytics

Capture:

* Top Research Categories chart

---

### 7. Model Performance Visualization

Capture:

* Accuracy chart
* F1-score chart

---

### 8. Full Application Screenshot

Capture:

* Entire application workflow

---

# Demo Flow for Recruiters

Step 1

Show dashboard statistics.

Step 2

Run semantic search using:

```text
transformer language models
```

Step 3

Show retrieved research papers.

Step 4

Run recommendation engine using:

```text
large language models
```

Step 5

Show similarity-ranked recommendations.

Step 6

Paste computer vision abstract.

Step 7

Predict category.

Step 8

Open Swagger docs.

Step 9

Show analytics visualizations.

Step 10

Open GitHub repository and explain architecture.

---

# Key Technical Highlights

* Dataset Size: 136,179 Research Papers
* Research Domains: 138
* Embeddings Generated: 5,000
* Classification Accuracy: 72.94%
* Semantic Search using Sentence Transformers
* Recommendation Engine using Embeddings
* TF-IDF + Logistic Regression Classifier
* FastAPI Backend
* Next.js Frontend
* Tailwind CSS UI
* Interactive Analytics Dashboard
* REST API Architecture
* End-to-End Machine Learning Pipeline

---

# Elevator Pitch

AI Scientific Literature Discovery Platform is an end-to-end machine learning application that enables intelligent research paper discovery through semantic search, paper recommendation, and automatic research domain classification. The platform processes over 136,000 scientific papers and combines NLP, Sentence Transformers, TF-IDF, Logistic Regression, FastAPI, and Next.js to deliver a modern research exploration experience.
