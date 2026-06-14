from sentence_transformers import SentenceTransformer

print("Import Success")

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

print("Model Loaded")