// src/lib/riskEngine.ts
import Groq from 'groq-sdk'
import { z } from 'zod'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

// REMOVED processingTimeMs from here, because the AI doesn't generate it.
// The server will calculate it after the AI responds.
const RiskAssessmentSchema = z.object({
  riskScore: z.number().min(0).max(100),
  decision: z.enum(['APPROVE', 'REVIEW', 'REJECT']),
  reason: z.string(),
  factors: z.array(z.string()),
  recommendations: z.array(z.string()),
})

export type RiskAssessment = z.infer<typeof RiskAssessmentSchema> & {
  processingTimeMs: number
}

export interface LoanApplication {
  applicantId: string
  applicantName: string
  monthlyIncome: number
  existingDebts: Array<{
    provider: string
    amount: number
    monthlyPayment: number
  }>
  requestedAmount: number
  creditHistoryMonths: number
  missedPayments: number
}

export async function assessLoanRisk(
  application: LoanApplication,
): Promise<RiskAssessment> {
  const startTime = Date.now()

  const systemPrompt = `You are an expert credit risk assessment AI for a Buy Now Pay Later (BNPL) platform. 
Analyze loan applications and provide structured risk assessments.

You MUST respond with valid JSON matching this exact schema:
{
  "riskScore": number (0-100, where 100 is lowest risk),
  "decision": "APPROVE" | "REVIEW" | "REJECT",
  "reason": string (1-2 sentences explaining the decision),
  "factors": string[] (3-5 key factors that influenced the decision),
  "recommendations": string[] (2-3 actionable recommendations)
}

Risk Assessment Guidelines:
- APPROVE (riskScore 70-100): Low debt-to-income ratio (<30%), good payment history, reasonable loan amount
- REVIEW (riskScore 40-69): Moderate debt-to-income ratio (30-50%), some risk factors present
- REJECT (riskScore 0-39): High debt-to-income ratio (>50%), poor payment history, debt-stacking detected

Debt-stacking: If the applicant has 3+ active BNPL plans or total debt exceeds 60% of income, flag as high risk.`

  const userPrompt = `Assess this loan application:

Applicant: ${application.applicantName} (ID: ${application.applicantId})
Monthly Income: $${application.monthlyIncome.toLocaleString()}
Credit History: ${application.creditHistoryMonths} months
Missed Payments: ${application.missedPayments}

Existing Debts:
${application.existingDebts.map((d) => `- ${d.provider}: $${d.amount} total, $${d.monthlyPayment}/month`).join('\n')}

Total Monthly Debt Payments: $${application.existingDebts.reduce((sum, d) => sum + d.monthlyPayment, 0).toLocaleString()}
Total Outstanding Debt: $${application.existingDebts.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}

Requested Loan Amount: $${application.requestedAmount.toLocaleString()}

Provide your risk assessment as JSON.`

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      model: 'openai/gpt-oss-20b',
      temperature: 0.3,
      max_tokens: 1024,
      response_format: { type: 'json_object' },
    })

    const responseText = completion.choices[0]?.message?.content || '{}'
    const parsedResponse = JSON.parse(responseText)

    // Validate ONLY what the AI generated
    const validatedResponse = RiskAssessmentSchema.parse(parsedResponse)

    // Calculate processing time on the SERVER and attach it
    const processingTimeMs = Date.now() - startTime

    return {
      ...validatedResponse,
      processingTimeMs,
    }
  } catch (error) {
    console.error('Risk assessment error:', error)

    // Fallback response if AI fails
    const processingTimeMs = Date.now() - startTime
    return {
      riskScore: 50,
      decision: 'REVIEW',
      reason: 'Unable to complete AI assessment. Manual review required.',
      factors: ['AI service unavailable', 'Fallback to manual review'],
      recommendations: [
        'Verify applicant information manually',
        'Check credit bureau directly',
      ],
      processingTimeMs,
    }
  }
}
