// src/app/api/assess-risk/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { assessLoanRisk, LoanApplication } from '@/lib/riskEngine'

export async function POST(request: NextRequest) {
    console.log('API Key exists:', !!process.env.GROQ_API_KEY)
    console.log(
      'API Key starts with:',
      process.env.GROQ_API_KEY?.substring(0, 10),
    )
  try {
    const application: LoanApplication = await request.json()

    // Basic validation
    if (
      !application.applicantId ||
      !application.monthlyIncome ||
      !application.requestedAmount
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      )
    }

    const assessment = await assessLoanRisk(application)

    return NextResponse.json(assessment)
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to assess risk' },
      { status: 500 },
    )
  }
}
