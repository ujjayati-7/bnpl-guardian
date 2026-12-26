# BNPL Guardian 🛡️

**Real-time credit assessment and debt-stacking prevention for the flash-sale economy.**

🔗 **Live Demo:** [Insert your Vercel link here]  
📹 **Demo Video:** [Optional: Insert a 60-second Loom link showing the Flash Sale simulator and "What If" tool]

## 🚀 Overview
Buy Now, Pay Later (BNPL) services are booming, but they often lead to "debt-stacking," where consumers take on multiple loans across different platforms, exceeding their repayment capacity. BNPL Guardian solves this by providing a dual-sided platform:
1. **For Lenders:** A real-time risk assessment engine that instantly evaluates loan applications during high-traffic flash sales, flagging high-risk debt-stackers.
2. **For Consumers:** A "Financial Wellness Hub" with a "What If?" AI simulator that predicts how a new loan will impact their financial health *before* they borrow.

## ✨ Key Features
- ⚡ **Sub-second AI Risk Scoring:** Uses Groq API (Llama/GPT-OSS) to analyze income, existing debts, and payment history in real-time.
- 🛡️ **Debt-Stacking Detection:** Automatically flags applicants with >3 active BNPL plans or >50% debt-to-income ratios.
- 🔮 **"What If?" Simulator:** An interactive consumer tool that simulates new loan impacts on financial health scores.
- 🎨 **Premium Fintech UI:** Built with Next.js, Tailwind CSS, and Framer Motion, featuring glassmorphism, dark mode, and 60fps animations.
- 🔒 **Enterprise-Grade Security:** All AI processing happens securely on the server via Next.js API routes, with strict Zod schema validation.

## 🛠️ Tech Stack
- **Frontend:** Next.js 15, React, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Next.js API Routes, Groq SDK, Zod (Data Validation)
- **Deployment:** Vercel

## 🏃 How to Run Locally
1. Clone the repository: `git clone https://github.com/your-username/bnpl-guardian.git`
2. Install dependencies: `npm install`
3. Create a `.env.local` file in the root directory and add your Groq API key:  
   `GROQ_API_KEY=your_groq_api_key_here`
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 💡 Lessons Learned
- **Prompt Engineering for Structured Data:** Learned how to force the LLM to output strict, predictable JSON using system prompts and Zod validation, which is critical for production fintech applications.
- **Handling Hydration Mismatches:** Resolved Next.js SSR/CSR mismatches by moving client-side random generation (like animated background dots) into `useEffect` hooks.
- **API Model Agility:** Adapted quickly to Groq's free-tier model changes, ensuring the app remains cost-effective and highly performant.