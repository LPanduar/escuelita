import { NextRequest, NextResponse } from 'next/server'
import { createShareLink, getSharedPDF, createRAGSession } from '@/lib/supabase-service'

export async function POST(request: NextRequest) {
  try {
    const { pdfId } = await request.json()

    if (!pdfId) {
      return NextResponse.json(
        { error: 'PDF ID is required' },
        { status: 400 }
      )
    }

    console.log('[v0] Creating share link for PDF:', pdfId)

    const shareCode = await createShareLink(pdfId)
    const sessionToken = await createRAGSession(pdfId)

    console.log('[v0] Share created:', shareCode)

    return NextResponse.json({
      success: true,
      shareCode,
      sessionToken,
      shareUrl: `${process.env.NEXT_PUBLIC_APP_URL || ''}/study/${shareCode}`,
    })
  } catch (error) {
    console.error('[v0] Share Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Share creation failed' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shareCode = searchParams.get('code')

    if (!shareCode) {
      return NextResponse.json(
        { error: 'Share code is required' },
        { status: 400 }
      )
    }

    console.log('[v0] Fetching shared PDF:', shareCode)

    const pdf = await getSharedPDF(shareCode)
    if (!pdf) {
      return NextResponse.json(
        { error: 'Shared PDF not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      pdf: {
        id: pdf.id,
        fileName: pdf.file_name,
        fileSize: pdf.file_size,
      },
    })
  } catch (error) {
    console.error('[v0] Get Share Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to retrieve shared PDF' },
      { status: 500 }
    )
  }
}
