import { NextRequest, NextResponse } from 'next/server'
import { extractTextFromPDF } from '@/lib/pdf-processor'
import { uploadPDFToStorage, savePDFMetadata } from '@/lib/supabase-service'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (!file.type.includes('pdf')) {
      return NextResponse.json(
        { error: 'Only PDF files are allowed' },
        { status: 400 }
      )
    }

    console.log('[v0] Starting PDF processing:', file.name)

    // Extract text from PDF
    const rawText = await extractTextFromPDF(file)
    console.log('[v0] Text extracted, length:', rawText.length)

    // Upload to storage
    const filePath = await uploadPDFToStorage(file, file.name)
    console.log('[v0] File uploaded to:', filePath)

    // Save metadata
    const pdfId = await savePDFMetadata(file.name, file.size, filePath, rawText)
    console.log('[v0] Metadata saved, PDF ID:', pdfId)

    return NextResponse.json({
      success: true,
      pdfId,
      fileName: file.name,
      fileSize: file.size,
    })
  } catch (error) {
    console.error('[v0] Upload Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Upload failed' },
      { status: 500 }
    )
  }
}
