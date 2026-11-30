# 📘 Chanakya AI

**AI-Powered Answer Sheet Evaluation System**

Chanakya AI is an innovative platform designed to automate and enhance the process of answer sheet evaluation using Artificial Intelligence. It empowers educational institutions, universities, and coaching centers with faster, unbiased, and consistent exam checking.

---

## 🚨 Problem Statement

Traditional answer sheet evaluation is:

* Time-consuming (weeks to check lakhs of copies).
* Costly (large workforce of evaluators required).
* Inconsistent (human bias, fatigue, errors).
* Provides limited feedback to students.

---

## 💡 Solution – Chanakya AI

Chanakya AI uses **Natural Language Processing (NLP), Knowledge Base integration, and Machine Learning** to evaluate student answers. It compares answers against reference material (syllabus, textbooks, websites, question papers) and assigns marks based on accuracy, relevance, and depth.

With adjustable strictness levels, institutions can decide how lenient or strict evaluations should be.

---

## ✨ Features

* 📂 **Knowledge Base Uploads**: Syllabus, reference documents, question papers.
* 📑 **Answer Sheet Uploads**: Bulk PDF/image uploads for evaluation.
* ⚖️ **Customizable Strictness**: Easy, Medium, Hard, Very Strict modes.
* ⏱️ **Faster Evaluation**: Reduces checking time from weeks to minutes.
* 🧑‍⚖️ **Unbiased & Consistent**: No human fatigue or subjectivity.
* 📊 **Analytics Dashboard**: Performance insights, question-wise reports.
* 📚 **Explainability**: Shows how marks are awarded (step-by-step justification).

---

## 🛠️ Workflow

1. **Landing Page** → Overview, Documentation, and "Get Started" button.
2. **Phase 1 (Knowledge Base Setup)** → Upload syllabus, past papers, reference links, choose marking strictness.
3. **Phase 2 (Answer Sheet Upload)** → Institutions upload scanned copies or PDFs.
4. **Phase 3 (AI Evaluation)** → Model evaluates answers against KB and provides marks + feedback.
5. **Phase 4 (Results & Analytics)** → Downloadable results, student performance trends, and detailed feedback.

---

## 🎯 Outcomes & Benefits

### For Organisations

* Save **70–80% of time** in evaluation.
* Reduce manpower costs.
* Ensure unbiased, consistent results.
* Provide detailed insights to improve teaching quality.

### For Students

* Faster results.
* Transparent and fair evaluation.
* Personalized feedback for improvement.

### For Society & Education System

* Improved efficiency and trust in evaluation.
* Supports large-scale exams (schools, universities, govt. exams).
* Encourages adoption of AI in education.

---

## 📈 Market Opportunity

* **Global AI in Education Market:** $30B+ by 2030 (CAGR ~40%).
* **Target Customers:** Universities, schools, coaching institutes, competitive exam boards.
* **Revenue Model:** Subscription-based SaaS + per-sheet evaluation pricing.

---

## 🚀 Tech Stack

* **Frontend:** React.js (Landing page + Dashboard).
* **Backend:** Node.js + FastAPI.
* **AI Models:** Open-source LLMs (LLaMA) + fine-tuning.
* **Database:** MongoDB + PostgreSQL.
* **Cloud & Deployment:** AWS

---

## 🔮 Future Enhancements

* Integration of **RAG (Retrieval Augmented Generation)** for more accurate evaluation.
* Plagiarism detection.
* Adaptive learning feedback for students.
* Multilingual answer evaluation (Hindi, regional languages).

---

## 📌 How to Run (Prototype)

1. Clone this repo

   ```bash
   git clone https://github.com/your-repo/chanakya_ai.git
   cd chanakya_ai
   ```
2. Install dependencies

   ```bash
   npm install   # For frontend
   pip install -r requirements.txt   # For backend
   ```
3. Start frontend

   ```bash
   npm run dev
   ```
4. Start backend

   ```bash
   python app.py
   ```
5. Open browser at `http://localhost:3000`

---

## 🏆 Vision

Chanakya AI aims to become the **“default AI examiner”** for schools, colleges, and competitive exams worldwide — revolutionizing assessment just like Duolingo transformed language learning.

---

## Supabase setup

Authentication uses Supabase (email + password only).

1. Create a project at [supabase.com](https://supabase.com).
2. In **Authentication > Providers**, make sure **Email** is enabled.
3. In **Authentication > URL Configuration**, set **Site URL** to `http://localhost:5173` and add `http://localhost:5173/auth` to **Redirect URLs**.
4. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from **Project Settings > API**.
5. Restart the dev server.
