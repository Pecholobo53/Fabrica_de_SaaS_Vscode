'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/shared/lib/supabase'

export default function Home() {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'error'>('checking')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    checkSupabaseConnection()
  }, [])

  const checkSupabaseConnection = async () => {
    try {
      // Intenta hacer una query simple para verificar la conexión
      const { error } = await supabase.from('_test_connection').select('*').limit(1)

      // Si el error es que la tabla no existe, la conexión funciona
      if (error && error.message.includes('does not exist')) {
        setConnectionStatus('connected')
      } else if (error) {
        throw error
      } else {
        setConnectionStatus('connected')
      }
    } catch (err: any) {
      setConnectionStatus('error')
      setError(err.message)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            🎉 ¡Proyecto Next.js + Supabase!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tu aplicación está lista para desarrollar
          </p>
        </div>

        {/* Estado de conexión a Supabase */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Estado de Supabase</h2>

          {connectionStatus === 'checking' && (
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
              <span>Verificando conexión...</span>
            </div>
          )}

          {connectionStatus === 'connected' && (
            <div className="flex items-center space-x-3 text-green-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">✅ Conectado a Supabase</span>
            </div>
          )}

          {connectionStatus === 'error' && (
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-red-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="font-medium">❌ Error de conexión</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {error}
              </p>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Project ID:</strong> lofnpajitnsqglgboalv
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              <strong>URL:</strong> https://lofnpajitnsqglgboalv.supabase.co
            </p>
          </div>
        </div>

        {/* Información del proyecto */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Próximos pasos</h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">1.</span>
              <span>Crea tablas en Supabase Dashboard</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">2.</span>
              <span>Crea tu primera feature en <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">src/features/</code></span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">3.</span>
              <span>Usa Claude Code para generar código automáticamente</span>
            </li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⚡</span>
              <span>Next.js 15</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🔷</span>
              <span>TypeScript</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎨</span>
              <span>Tailwind CSS</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🗄️</span>
              <span>Supabase</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
