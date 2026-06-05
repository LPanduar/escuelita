'use client'

import { useState } from 'react'
import { PDFUpload } from '@/components/pdf-upload'
import { BookOpen, Share2, Zap, Upload } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const [uploadedPDF, setUploadedPDF] = useState<{
    pdfId: string
    fileName: string
  } | null>(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b border-white/20 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Escuelita</h1>
          </div>
          <p className="text-sm text-gray-600">
            Plataforma Colaborativa de Estudio
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Estudia Más Inteligentemente con tu Clase
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Carga tus materiales de estudio, haz preguntas con un asistente IA y comparte con tus compañeros al instante.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600">
              <Upload className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Subir PDFs</h3>
              <p className="text-sm text-gray-600">
                Carga cualquier documento PDF de tu curso
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600">
              <Zap className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Tutor IA
              </h3>
              <p className="text-sm text-gray-600">
                Haz preguntas y obtén explicaciones instantáneas
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600">
              <Share2 className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Compartir</h3>
              <p className="text-sm text-gray-600">
                Comparte materiales con tus compañeros fácilmente
              </p>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            {uploadedPDF ? '✓ ¡PDF Cargado Exitosamente!' : 'Carga tu Material de Estudio'}
          </h3>
          
          {!uploadedPDF ? (
            <PDFUpload
              onSuccess={(data) => {
                setUploadedPDF(data)
              }}
            />
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-700 font-medium mb-2">
                  {uploadedPDF.fileName}
                </p>
                <p className="text-sm text-green-600">
                  ¡Listo para estudiar! Haz clic abajo para comenzar a aprender.
                </p>
              </div>
              <div className="flex gap-4">
                <Link
                  href={`/study/${uploadedPDF.pdfId}`}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
                >
                  Comenzar a Estudiar
                </Link>
                <button
                  onClick={() => setUploadedPDF(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cargar Otro PDF
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Cómo Funciona
            </h3>
            <ol className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">1</span>
                <span>Carga tu material de estudio en PDF</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">2</span>
                <span>Haz preguntas en lenguaje natural</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">3</span>
                <span>Obtén explicaciones basadas en IA instantáneamente</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">4</span>
                <span>Comparte el enlace de estudio con compañeros</span>
              </li>
            </ol>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Perfecto Para
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>📚 Apuntes de clase y presentaciones</li>
              <li>📖 Capítulos de libros de texto y extractos</li>
              <li>✏️ Guías de estudio y preparación para exámenes</li>
              <li>🎓 Artículos de investigación</li>
              <li>📑 Cualquier material educativo en PDF</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
