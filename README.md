# BizTranslate AI | IT to Strategic Business Communication

**BizTranslate AI** is a modern Next.js web application designed to bridge the communication gap between IT/Technical teams and business executives/management. It transforms complex technical logs, system metrics, A/B testing details, Machine Learning (ML) performance, and Technical SEO issues into clean, professional strategic reports, executive summaries, and actionable business recommendations.

---

## 🌟 Key Features

- **Multi-Category Log Translation:**
  - **A/B Testing & Product Metrics:** Convert conversion rates and statistical test results into product growth opportunities and revenue impacts.
  - **System Alerts & Infrastructure:** Translate error logs, server latency, and crash rates into financial impact and user retention risks.
  - **Technical SEO Reports:** Transform Core Web Vitals, crawling failures, and sitemap structures into brand visibility impact and potential lead losses.
  - **Machine Learning & Data Metrics:** Translate model accuracy, precision, recall, and F1-score into business decisions and operational insights.

- **Executive Output Customization:**
  - **Target Audience:** Tailor the presentation specifically for the *Board of Directors (BoD)*, *Finance/CFO*, *Marketing/CMO*, or *Product Management*.
  - **Format Styles:** Choose output formats ranging from an *Executive Summary (Single Paragraph)*, structured *Business Recommendations*, to a *Slide Deck Pitch Outline*.
  - **Tone Adjustment:** Fine-tune the voice and urgency of the summary, with choices like Formal/Conservative, Persuasive, Urgent, or Optimistic/Visionary.

- **Interactive Follow-up Chat:**
  - Includes an integrated AI chat assistant to discuss the translated report, answer follow-up questions, and help build stakeholder communications.

- **Robust Error & Quota Handling:**
  - Gracefully handles and displays API rate limits (*RESOURCE_EXHAUSTED* / 429 errors) with user-friendly messages, preventing app breakage when free-tier quotas are exceeded.

---

## 🎨 Design Philosophy & Aesthetic

This application is crafted with a premium, focused user interface designed for maximum readability and visual appeal:
- **Lightning Theme / Cosmic Slate**: A polished color palette featuring electric blue (#2563eb) and dark indigo/slate accents (#3730a3) for a modern, executive feel.
- **Harmonious Typography**: Clean sans-serif fonts for structural UI combined with "JetBrains Mono" for code blocks and raw logs.
- **Micro-Animations**: Fluid transitions powered by `motion/react` (Framer Motion) on interactive panels, buttons, and alert states.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
- **Language**: TypeScript (Type Safe)
- **Styling**: Tailwind CSS & @tailwindcss/postcss
- **Animations**: Framer Motion (`motion/react`)
- **AI Integration**: Official `@google/genai` SDK (Gemini AI API)
- **Icons**: Lucide Icons & Custom Dynamic SVG Assets

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js 18+ and npm installed on your machine.

### Setup & Configuration

1. **Clone the repository:**
   ```bash
   git clone https://github.com/victoryantonio/IT-to-Business-Translator.git
   cd IT-to-Business-Translator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   # Gemini API Key (Required on server-side)
   GEMINI_API_KEY="your_gemini_api_key_here"
   
   # App URL (Optional self-reference)
   APP_URL="http://localhost:3000"
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the app locally.

---

## 📄 License

This project is privately owned by **Antonio Victory Sembiring**. All rights reserved.
