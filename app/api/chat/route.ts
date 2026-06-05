import { NextRequest, NextResponse } from 'next/server'
import { getPDFById, saveRAGMessage } from '@/lib/supabase-service'
import { generateRAGResponse } from '@/lib/rag-service'

export async function POST(request: NextRequest) {
  try {
    const { pdfId, sessionToken, query } = await request.json()

    if (!pdfId || !sessionToken || !query) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    console.log('[v0] Chat request:', { pdfId, query })

    // Get PDF content
    const pdf = await getPDFById(pdfId)
    if (!pdf) {
      return NextResponse.json(
        { error: 'PDF not found' },
        { status: 404 }
      )
    }

    // Generate RAG response
    const response = await generateRAGResponse({
      pdfText: pdf.raw_text,
      query,
    })

    console.log('[v0] Response generated, length:', response.length)

    // Save user message
    await saveRAGMessage(sessionToken, 'user', query)

    // Save assistant response
    await saveRAGMessage(sessionToken, 'assistant', response)

    return NextResponse.json({
      success: true,
      response,
    })
  } catch (error) {
    console.error('[v0] Chat Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Chat failed' },
      { status: 500 }
    )
  }
}
