import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export async function uploadPDFToStorage(
  file: File,
  fileName: string
): Promise<string> {
  try {
    const path = `pdfs/${Date.now()}_${fileName}`
    const { error } = await supabase.storage.from('pdfs').upload(path, file)
    
    if (error) throw error
    
    return path
  } catch (error) {
    console.error('[v0] Upload Error:', error)
    throw new Error('Failed to upload PDF')
  }
}

export async function savePDFMetadata(
  fileName: string,
  fileSize: number,
  filePath: string,
  rawText: string
): Promise<string> {
  try {
    const { data, error } = await supabase
      .from('pdfs')
      .insert([
        {
          file_name: fileName,
          file_size: fileSize,
          file_path: filePath,
          raw_text: rawText,
        },
      ])
      .select('id')
      .single()

    if (error) throw error
    return data.id
  } catch (error) {
    console.error('[v0] Save Metadata Error:', error)
    throw new Error('Failed to save PDF metadata')
  }
}

export async function getPDFById(pdfId: string): Promise<any> {
  try {
    const { data, error } = await supabase
      .from('pdfs')
      .select('*')
      .eq('id', pdfId)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Get PDF Error:', error)
    throw new Error('Failed to retrieve PDF')
  }
}

export async function createShareLink(
  pdfId: string,
  expiresAt?: Date
): Promise<string> {
  try {
    const shareCode = Math.random().toString(36).substring(2, 10)
    
    const { data, error } = await supabase
      .from('shares')
      .insert([
        {
          pdf_id: pdfId,
          share_code: shareCode,
          expires_at: expiresAt?.toISOString(),
        },
      ])
      .select('share_code')
      .single()

    if (error) throw error
    return data.share_code
  } catch (error) {
    console.error('[v0] Create Share Link Error:', error)
    throw new Error('Failed to create share link')
  }
}

export async function getSharedPDF(shareCode: string): Promise<any> {
  try {
    const { data, error } = await supabase
      .from('shares')
      .select('pdfs(*)')
      .eq('share_code', shareCode)
      .single()

    if (error) throw error
    return data.pdfs
  } catch (error) {
    console.error('[v0] Get Shared PDF Error:', error)
    throw new Error('Failed to retrieve shared PDF')
  }
}

export async function createRAGSession(pdfId: string): Promise<string> {
  try {
    const sessionToken = Math.random().toString(36).substring(2, 20)
    
    const { data, error } = await supabase
      .from('rag_sessions')
      .insert([
        {
          pdf_id: pdfId,
          session_token: sessionToken,
        },
      ])
      .select('id')
      .single()

    if (error) throw error
    return sessionToken
  } catch (error) {
    console.error('[v0] Create Session Error:', error)
    throw new Error('Failed to create RAG session')
  }
}

export async function saveRAGMessage(
  sessionToken: string,
  role: 'user' | 'assistant',
  content: string
): Promise<void> {
  try {
    const { data: session, error: sessionError } = await supabase
      .from('rag_sessions')
      .select('id')
      .eq('session_token', sessionToken)
      .single()

    if (sessionError) throw sessionError

    const { error } = await supabase
      .from('rag_messages')
      .insert([
        {
          session_id: session.id,
          role,
          content,
        },
      ])

    if (error) throw error
  } catch (error) {
    console.error('[v0] Save Message Error:', error)
    throw new Error('Failed to save message')
  }
}

export async function getRAGHistory(sessionToken: string): Promise<any[]> {
  try {
    const { data: session, error: sessionError } = await supabase
      .from('rag_sessions')
      .select('id')
      .eq('session_token', sessionToken)
      .single()

    if (sessionError) throw sessionError

    const { data, error } = await supabase
      .from('rag_messages')
      .select('*')
      .eq('session_id', session.id)
      .order('created_at', { ascending: true })

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Get History Error:', error)
    throw new Error('Failed to retrieve chat history')
  }
}
