import * as pdfjsLib from 'pdfjs-dist'

// Set the worker source
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    
    let text = ''
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ')
      text += `\n--- Page ${i} ---\n${pageText}`
    }
    
    return text
  } catch (error) {
    console.error('[v0] Error extracting PDF text:', error)
    throw new Error('Failed to extract text from PDF')
  }
}

export function searchInText(text: string, query: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || []
  const lowerQuery = query.toLowerCase()
  
  return sentences
    .filter(sentence => sentence.toLowerCase().includes(lowerQuery))
    .map(s => s.trim())
    .slice(0, 5) // Return top 5 relevant sentences
}
