'use client'

import { useEffect, useState } from 'react'
import { RAGChat } from '@/components/rag-chat'
import { Share2, Copy, Check } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function StudyPage() {
  const params = useParams()
  const pdfId = params.id as string
  const [sessionToken, setSessionToken] = useState<string>('')
  const [shareCode, setShareCode] = useState<string>('')
  const [isCopied, setIsCopied] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const createSession = async () => {
      try {
        const response = await fetch('/api/share', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pdfId }),
        })

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Error al crear la sesión')
        }

        const data = await response.json()
        setSessionToken(data.sessionToken)
        setShareCode(data.shareCode)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al inicializar')
      } finally {
        setIsLoading(false)
      }
    }

    createSession()
  }, [pdfId])

  const copyShareLink = () => {
    const shareUrl = `${window.location.origin}/study/${shareCode}`
    navigator.clipboard.writeText(shareUrl)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Preparando tu sesión de estudio...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-lg shadow p-6 max-w-md text-center">
          <p className="text-red-600 font-medium mb-4">{error}</p>
          <a
            href="/"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Volver al Inicio
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sesión de Estudio</h1>
              <p className="text-sm text-gray-600">Haz preguntas sobre tu material</p>
            </div>

            {/* Share Section */}
            <div className="flex items-center gap-2">
              <button
                onClick={copyShareLink}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4" />
                    ¡Copiado!
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    Compartir Enlace
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            {sessionToken && (
              <RAGChat pdfId={pdfId} sessionToken={sessionToken} />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Share Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Share2 className="h-5 w-5 text-blue-600" />
                Compartir Este Estudio
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Comparte este material con tus compañeros. Ellos también pueden estudiar y hacer preguntas.
              </p>
              <div className="space-y-2">
                <p className="text-xs text-gray-500">Código de Compartición:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareCode}
                    readOnly
                    className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm font-mono"
                  />
                  <button
                    onClick={copyShareLink}
                    className="px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-4">
                Study Tips
              </h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>💡 Ask specific questions for better answers</li>
                <li>📝 Take notes from the explanations</li>
                <li>🤝 Share with classmates for group study</li>
                <li>🔄 Rephrase questions if needed</li>
              </ul>
            </div>

            {/* Back Button */}
            <a
              href="/"
              className="block w-full px-4 py-3 text-center border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
