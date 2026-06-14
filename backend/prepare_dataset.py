import pandas as pd

# Load Dataset
df = pd.read_csv(
    "../dataset/arXiv_scientific_dataset.csv"
)

print(df.columns)
print("Original Shape:", df.shape)

# Select required columns
df = df[
    [
        "title",
        "summary",
        "category"
    ]
]

# Remove missing values
df = df.dropna()

# Remove very short summaries
df = df[df["summary"].str.len() > 100]

# Top 10 categories
top_categories = (
    df["category"]
    .value_counts()
    .head(10)
    .index
)

df = df[df["category"].isin(top_categories)]

print("Clean Shape:", df.shape)

# Save cleaned dataset
df.to_csv(
    "../dataset/clean_papers.csv",
    index=False
)

print("Dataset Saved Successfully!")
print(df.head())