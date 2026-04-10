import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import AppLayout from './components/layout/AppLayout'
import { PageLoader } from './components/ui/PageLoader'
import { ErrorBoundary } from './components/ErrorBoundary'

// Eager load Home (landing page)
import Home from './pages/Home'

// Lazy load all other pages for code splitting
const M0_Preparacion = lazy(() => import('./pages/M0_Preparacion'))
const M1_Fundamentos = lazy(() => import('./pages/M1_Fundamentos'))
const M2_PowerQuery = lazy(() => import('./pages/M2_PowerQuery'))
const M3_DAX = lazy(() => import('./pages/M3_DAX'))
const M3B_LaboratorioDAX = lazy(() => import('./pages/M3B_LaboratorioDAX'))
const M4_VizBasicas = lazy(() => import('./pages/M4_VizBasicas'))
const M4B_ProyectoDemografico = lazy(() => import('./pages/M4B_ProyectoDemografico'))
const M5_Interactividad = lazy(() => import('./pages/M5_Interactividad'))
const M6_Diseno = lazy(() => import('./pages/M6_Diseno'))
const M7_AnalisisAvanzado = lazy(() => import('./pages/M7_AnalisisAvanzado'))
const M8_Publicacion = lazy(() => import('./pages/M8_Publicacion'))
const ProyectoFinal = lazy(() => import('./pages/ProyectoFinal'))
const QuizSENA = lazy(() => import('./pages/QuizSENA'))
const CheatSheets = lazy(() => import('./pages/CheatSheets'))
const Datasets = lazy(() => import('./pages/Datasets'))
const Certificate = lazy(() => import('./pages/Certificate'))
const DAXAssistant = lazy(() => import('./pages/DAXAssistant'))

// Laboratorios Prácticos
const Lab1_ETLComplejo = lazy(() => import('./pages/Lab1_ETLComplejo'))
const Lab2_DAXChallenge = lazy(() => import('./pages/Lab2_DAXChallenge'))
const Lab3_Storytelling = lazy(() => import('./pages/Lab3_Storytelling'))
const Lab4_RRHH = lazy(() => import('./pages/Lab4_RRHH'))
const Lab5_Logistica = lazy(() => import('./pages/Lab5_Logistica'))
const Lab6_Marketing = lazy(() => import('./pages/Lab6_Marketing'))

// Módulos Avanzados
const M9_ServiceAvanzado = lazy(() => import('./pages/M9_ServiceAvanzado'))
const M10_FabricDataArchitecture = lazy(() => import('./pages/M10_FabricDataArchitecture'))

// Gamification
const Gamification = lazy(() => import('./pages/Gamification'))

// Nuevas funcionalidades
const Notes = lazy(() => import('./pages/Notes'))
const Settings = lazy(() => import('./pages/Settings'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Favorites = lazy(() => import('./pages/Favorites'))
const Leaderboard = lazy(() => import('./pages/Leaderboard'))

// Wrapper for lazy components with loading state and error boundary
const LazyWrapper = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>{children}</Suspense>
  </ErrorBoundary>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'modulo/0', element: <LazyWrapper><M0_Preparacion /></LazyWrapper> },
      { path: 'modulo/1', element: <LazyWrapper><M1_Fundamentos /></LazyWrapper> },
      { path: 'modulo/2', element: <LazyWrapper><M2_PowerQuery /></LazyWrapper> },
      { path: 'modulo/3', element: <LazyWrapper><M3_DAX /></LazyWrapper> },
      { path: 'modulo/3b', element: <LazyWrapper><M3B_LaboratorioDAX /></LazyWrapper> },
      { path: 'modulo/4', element: <LazyWrapper><M4_VizBasicas /></LazyWrapper> },
      { path: 'modulo/4b', element: <LazyWrapper><M4B_ProyectoDemografico /></LazyWrapper> },
      { path: 'modulo/5', element: <LazyWrapper><M5_Interactividad /></LazyWrapper> },
      { path: 'modulo/6', element: <LazyWrapper><M6_Diseno /></LazyWrapper> },
      { path: 'modulo/7', element: <LazyWrapper><M7_AnalisisAvanzado /></LazyWrapper> },
      { path: 'modulo/8', element: <LazyWrapper><M8_Publicacion /></LazyWrapper> },
      { path: 'modulo/9', element: <LazyWrapper><M9_ServiceAvanzado /></LazyWrapper> },
      { path: 'modulo/10', element: <LazyWrapper><M10_FabricDataArchitecture /></LazyWrapper> },
      { path: 'proyecto-final', element: <LazyWrapper><ProyectoFinal /></LazyWrapper> },
      { path: 'quiz-sena', element: <LazyWrapper><QuizSENA /></LazyWrapper> },
      { path: 'cheatsheets', element: <LazyWrapper><CheatSheets /></LazyWrapper> },
      { path: 'datasets', element: <LazyWrapper><Datasets /></LazyWrapper> },
      { path: 'certificado', element: <LazyWrapper><Certificate /></LazyWrapper> },
      { path: 'asistente-dax', element: <LazyWrapper><DAXAssistant /></LazyWrapper> },
      // Laboratorios Prácticos
      { path: 'laboratorio/etl', element: <LazyWrapper><Lab1_ETLComplejo /></LazyWrapper> },
      { path: 'laboratorio/dax', element: <LazyWrapper><Lab2_DAXChallenge /></LazyWrapper> },
      { path: 'laboratorio/storytelling', element: <LazyWrapper><Lab3_Storytelling /></LazyWrapper> },
      { path: 'laboratorio/rrhh', element: <LazyWrapper><Lab4_RRHH /></LazyWrapper> },
      { path: 'laboratorio/logistica', element: <LazyWrapper><Lab5_Logistica /></LazyWrapper> },
      { path: 'laboratorio/marketing', element: <LazyWrapper><Lab6_Marketing /></LazyWrapper> },
      // Gamification
      { path: 'logros', element: <LazyWrapper><Gamification /></LazyWrapper> },
      // Nuevas funcionalidades
      { path: 'notas', element: <LazyWrapper><Notes /></LazyWrapper> },
      { path: 'configuracion', element: <LazyWrapper><Settings /></LazyWrapper> },
      { path: 'analiticas', element: <LazyWrapper><Analytics /></LazyWrapper> },
      { path: 'favoritos', element: <LazyWrapper><Favorites /></LazyWrapper> },
      { path: 'leaderboard', element: <LazyWrapper><Leaderboard /></LazyWrapper> },
      { path: '*', element: <Navigate to="/" replace /> },
    ]
  }
])
