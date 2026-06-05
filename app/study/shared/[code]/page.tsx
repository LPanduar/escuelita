'use client'

import { useEffect, useState } from 'react'
import { RAGChat } from '@/components/rag-chat'
import { useParams } from 'next/navigation'
import { BookOpen } from 'lucide-react'

export default function SharedStudyPage() {
  const params = useParams()
  const shareCode = params.code as string
  const [pdfData, setPdfData] = useState<any>(null)
  const [sessionToken, setSessionToken] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSharedPDF = async () => {
      try {
        const response = await fetch(`/api/share?code=${shareCode}`)

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Material compartido no encontrado')
        }

        const data = await response.json()
        setPdfData(data.pdf)

        // Create session for this shared PDF
        const sessionResponse = await fetch('/api/share', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pdfId: data.pdf.id }),
        })

        if (sessionResponse.ok) {
          const sessionData = await sessionResponse.json()
          setSessionToken(sessionData.sessionToken)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar el material compartido')
      } finally {
        setIsLoading(false)
      }
    }

    loadSharedPDF()
  }, [shareCode])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando material compartido...</p>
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
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {pdfData?.fileName}
              </h1>
              <p className="text-sm text-gray-600">Material de Estudio Compartido</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            {sessionToken && pdfData && (
              <RAGChat pdfId={pdfData.id} sessionToken={sessionToken} />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Material Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Acerca de Este Material
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <p className="text-xs text-gray-500 font-medium">Archivo</p>
                  <p className="text-gray-900">{pdfData?.fileName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Tamaño</p>
                  <p className="text-gray-900">
                    {(pdfData?.fileSize / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-green-50 rounded-lg p-6 border border-green-200">
              <h3 className="font-semibold text-green-900 mb-4">
                Consejos de Estudio
              </h3>
              <ul className="space-y-2 text-sm text-green-800">
                <li>💡 Haz preguntas específicas</li>
                <li>📝 Toma notas detalladas</li>
                <li>🔄 Compara respuestas con compañeros</li>
                <li>⏰ Estudia regularmente para mejor retención</li>
              </ul>
            </div>

            {/* Back Button */}
            <a
              href="/"
              className="block w-full px-4 py-3 text-center border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              ← Volver al Inicio
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
