# 📡 Telecommunications Churn Prediction

> End-to-end ML project: synthetic dataset → feature engineering → 3-model comparison → interactive Next.js dashboard.

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.4-orange?logo=scikit-learn)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

---

## 📊 Live Dashboard

**[→ View Live on Vercel](https://churn-dashboard-sand.vercel.app)**

---

## 🧱 Project Structure

```
telecommunications-churn/          ← Python ML pipeline
├── data/
│   └── telecommunications_churn.csv       # 7,043 synthetic customers
├── src/
│   ├── generate_data.py        # Synthetic dataset generator
│   └── churn_model.py          # Full ML pipeline + export JSON
├── visuals/
│   ├── churn_eda_model.png     # EDA + model charts
│   └── feature_importance.png # Top 15 features
├── model_output/
│   └── results.json            # Exported for Next.js
└── requirements.txt

churn-dashboard/        ← Next.js interactive dashboard
├── app/
│   ├── data/results.json       # Model output (embedded)
│   └── page.tsx                # Dashboard with all charts
└── package.json
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Data Generation | Python, NumPy, Pandas |
| ML Models | scikit-learn (LogReg, RF, GBM) |
| Visualization (Python) | Matplotlib |
| Dashboard | Next.js 15, TypeScript, Recharts |
| Deploy | Vercel |

---

## 🤖 ML Pipeline

### Models Compared (5-fold CV AUC)
| Model | CV AUC |
|---|---|
| Logistic Regression | 0.776 |
| Random Forest | 0.770 |
| **Gradient Boosting** ✅ | **0.754** |

### Best Model Metrics (Test Set)
| Metric | Value |
|---|---|
| AUC-ROC | 0.734 |
| Avg Precision | 0.497 |
| Precision (churn) | 51.8% |
| Recall (churn) | 37.5% |
| F1 Score | 0.435 |

### Top Churn Drivers
1. **Tenure Months** — new customers churn 3x more
2. **Monthly Charges** — higher bill → higher risk
3. **Contract Type** — month-to-month = 42% churn vs 3% two-year
4. **Internet Service** — Fiber optic users churn 2x vs DSL
5. **Total Charges** — proxy for lifetime value

---

## 🚀 Run ML Pipeline Locally

```bash
cd telecommunications-churn
pip install -r requirements.txt
python src/generate_data.py
python src/churn_model.py
```

## ☁️ Deploy Dashboard on Vercel

```bash
cd churn-dashboard
git init && git add . && git commit -m "feat: churn prediction dashboard"
git remote add origin https://github.com/slammista/churn-dashboard.git
git push -u origin main
```

Then: [vercel.com](https://vercel.com) → **Add New Project** → select repo → **Deploy**

Or via CLI:
```bash
npm i -g vercel && vercel --prod
```

---

## 👤 Author

**Matteo Aslam** — Data & Business Analyst | Microsoft PL-300  
Background: Vodafone/NTT Data (ETL Engineering), Toyota (BI & KPI)  
[LinkedIn](https://www.linkedin.com/in/matteo-aslam-1a71871b9) · [GitHub](https://github.com/slammista)

*Dati interamente sintetici, generati per scopi di portfolio.*
