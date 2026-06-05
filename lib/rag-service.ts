import { OpenAI } from 'openai'
import { searchInText } from './pdf-processor'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface RAGContext {
  pdfText: string
  query: string
}

export async function generateRAGResponse(context: RAGContext): Promise<string> {
  try {
    // Search for relevant content in the PDF
    const relevantSnippets = searchInText(context.pdfText, context.query)
    
    const systemPrompt = `You are an educational assistant helping students study. 
Your role is to:
1. Answer questions based on the provided study material
2. Explain concepts clearly
3. Provide examples when helpful
4. Encourage deeper understanding

Important: Only answer based on the provided material. If the question is not covered, say so honestly.`

    const userPrompt = `Study Material Context:
${relevantSnippets.join('\n\n')}

Student Question: ${context.query}

Please answer the question based on the study material provided above.`

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    return response.choices[0].message.content || 'Unable to generate response'
  } catch (error) {
    console.error('[v0] RAG Generation Error:', error)
    throw new Error('Failed to generate RAG response')
  }
}

export async function generateInitialSummary(pdfText: string): Promise<string> {
  try {
    const textPreview = pdfText.slice(0, 3000)
    
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an educational assistant. Provide a brief, helpful summary of the study material.',
        },
        {
          role: 'user',
          content: `Summarize this study material in 2-3 sentences:\n\n${textPreview}`,
        },
      ],
      temperature: 0.5,
      max_tokens: 200,
    })

    return response.choices[0].message.content || 'No summary available'
  } catch (error) {
    console.error('[v0] Summary Generation Error:', error)
    throw new Error('Failed to generate summary')
  }
}
