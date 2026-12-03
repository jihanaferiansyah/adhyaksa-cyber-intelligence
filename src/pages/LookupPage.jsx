
import { useState } from 'react'
import {
  ArrowUpRight,
  CircleDot,
  Database,
  ScanLine,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  BrainCircuit
} from 'lucide-react'

import { riskStyle } from '../data/threatData.js'
import { showAlert, showActionToast } from '../utils/alerts.js'

const API_BASE_URL = 'http://127.0.0.1:8000'

export default function LookupPage() {
  const [indicator, setIndicator] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('simulation')

  // GEMINI AI STATES
  const [aiAnalysis, setAiAnalysis] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  // RESET AI RESULT
  function resetAI() {
    setAiAnalysis('')
    setAiError('')
    setAiLoading(false)
  }

  // =========================
  // THREAT INTELLIGENCE LOOKUP
  // =========================

  async function analyze() {
    const value = indicator.trim()

    if (!value) {
      showAlert({
        icon: 'warning',
        title: 'Indicator Required',
        text: 'Enter an IP address, domain, URL, or file hash to analyze.'
      })
      return
    }

    setLoading(true)
    setResult(null)
    setSearched(false)
    resetAI()

    try {
      const endpoint =
        mode === 'live'
          ? `${API_BASE_URL}/api/live-lookup/${encodeURIComponent(value)}`
          : `${API_BASE_URL}/api/lookup/${encodeURIComponent(value)}`

      const response = await fetch(endpoint)

      if (!response.ok) {
        throw new Error('Backend request failed')
      }

      const data = await response.json()

      if (data.found && data.data) {
        const backendData = data.data

        const normalizedResult = {
          ...backendData,
          category: backendData.classification || 'Unclassified',
          recommendation: backendData.recommendations || [],
          mode: data.mode || mode
        }

        setResult(normalizedResult)
        setSearched(true)

        showAlert({
          icon: 'success',
          title: 'Analysis Complete',
          text: `${normalizedResult.indicator} — ${normalizedResult.risk} risk (score ${normalizedResult.score}/100).`
        })
      } else {
        setResult(null)
        setSearched(true)

        showAlert({
          icon: 'warning',
          title: 'Lookup Failed',
          text: data.message || 'Indicator not found.'
        })
      }
    } catch (error) {
      console.error(error)

      showAlert({
        icon: 'error',
        title: 'Connection Failed',
        text: 'Unable to connect to the Python backend. Make sure the backend is running.'
      })

      setSearched(false)
    } finally {
      setLoading(false)
    }
  }

  // =========================
  // GEMINI AI THREAT ANALYSIS
  // =========================

  async function generateAIAnalysis() {
    if (!result) return

    setAiLoading(true)
    setAiAnalysis('')
    setAiError('')

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/ai/analyze`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            indicator: result.indicator,
            type: result.type,
            score: result.score,
            risk: result.risk,
            source: result.source,
            evidence: result.evidence || [],
            stats: result.stats || {}
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Gemini AI analysis failed.'
        )
      }

      if (!data.success || !data.analysis) {
        throw new Error('Gemini did not return an analysis.')
      }

      setAiAnalysis(data.analysis)

      showAlert({
        icon: 'success',
        title: 'AI Analysis Complete',
        text: 'Gemini successfully analyzed the threat intelligence data.'
      })

    } catch (error) {
      console.error('Gemini AI Error:', error)

      setAiError(error.message || 'Unable to connect to Gemini AI.')

      showAlert({
        icon: 'error',
        title: 'AI Analysis Failed',
        text: error.message || 'Please try again.'
      })

    } finally {
      setAiLoading(false)
    }
  }

  // =========================
  // PAGE UI
  // =========================

  return (
    <div>

      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">
          Threat <span className="text-emerald-400">Lookup</span>
        </h1>

        <p className="text-sm text-slate-400 mt-2">
          Analyze IP addresses, domains, URLs and file hashes.
        </p>
      </div>

      {/* LOOKUP FORM */}
      <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5 md:p-7">

        <div className="flex items-center gap-2 mb-4">
          <ScanLine className="text-emerald-400" size={20} />
          <h3 className="font-semibold">Indicator Analysis</h3>
        </div>

        {/* MODE SELECTOR */}
        <div className="flex flex-wrap gap-2 mb-5">

          <button
            onClick={() => {
              setMode('simulation')
              setResult(null)
              setSearched(false)
              resetAI()
            }}
            className={`px-4 py-2 rounded-lg text-sm border ${
              mode === 'simulation'
                ? 'bg-yellow-500/10 border-yellow-500/40 text-yellow-400'
                : 'border-white/10 text-slate-400 hover:bg-white/5'
            }`}
          >
            Simulation Mode
          </button>

          <button
            onClick={() => {
              setMode('live')
              setResult(null)
              setSearched(false)
              resetAI()
            }}
            className={`px-4 py-2 rounded-lg text-sm border ${
              mode === 'live'
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                : 'border-white/10 text-slate-400 hover:bg-white/5'
            }`}
          >
            Live Mode
          </button>

        </div>

        {/* INDICATOR INPUT */}
        <label className="text-xs text-slate-400 block mb-2">
          IP Address / Domain / URL / Hash
        </label>

        <div className="flex flex-col sm:flex-row gap-3">

          <input
            value={indicator}
            onChange={event => {
              setIndicator(event.target.value)
              setSearched(false)
              setResult(null)
              resetAI()
            }}
            onKeyDown={event => event.key === 'Enter' && analyze()}
            placeholder="Enter an indicator to analyze..."
            className="flex-1 bg-[#07110d] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />

          <button
            onClick={analyze}
            disabled={loading}
            className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-[#06110c] font-semibold px-5 py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Search size={17} />
            {loading ? 'Analyzing...' : 'Analyze Indicator'}
          </button>

        </div>

        <div className={`flex items-center gap-2 mt-4 text-xs ${
          mode === 'live' ? 'text-emerald-400' : 'text-yellow-400'
        }`}>
          <Database size={14} />
          Python Backend · {mode.toUpperCase()} Engine
        </div>

        {mode === 'live' && (
          <p className="text-xs text-slate-500 mt-2">
            Live mode queries VirusTotal using the backend API.
          </p>
        )}

        {/* SAMPLE INDICATORS */}
        <div className="mt-5 border-t border-white/[0.06] pt-4">

          <p className="text-xs text-slate-500 mb-3">
            Try sample indicators:
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              '185.220.101.45',
              'secure-login-example.test',
              '8.8.8.8'
            ].map(sample => (

              <button
                key={sample}
                onClick={() => {
                  setIndicator(sample)
                  setResult(null)
                  setSearched(false)
                  resetAI()

                  showActionToast({
                    icon: 'info',
                    title: 'Sample selected',
                    text: `${sample} is ready to analyze.`
                  })
                }}
                className="text-xs text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-3 py-2 rounded-lg hover:bg-emerald-500/10"
              >
                {sample}
              </button>

            ))}

          </div>
        </div>

      </div>

      {/* LOOKUP RESULT */}
      {searched && (
        <div className="mt-6">

          {!result ? (

            <div className="bg-[#101b17] border border-yellow-500/20 rounded-xl p-6">

              <div className="flex items-center gap-3 text-yellow-400">
                <ShieldAlert size={22} />
                <h3 className="font-semibold">Lookup Unavailable</h3>
              </div>

              <p className="text-sm text-slate-400 mt-3">
                No result was returned for this indicator.
                Please check the indicator or try again.
              </p>

              <div className="mt-4 text-xs text-slate-500">
                Mode: {mode}
              </div>

            </div>

          ) : (

            <div className="space-y-5">

              {/* INDICATOR RESULT */}
              <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-6">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

                  <div>
                    <div className="text-xs text-slate-500 mb-2">
                      ANALYZED INDICATOR
                    </div>

                    <div className="font-mono text-lg md:text-xl break-all">
                      {result.indicator}
                    </div>

                    <div className="text-sm text-slate-400 mt-2">
                      {result.type}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">

                    <div className={`px-4 py-3 border rounded-xl ${riskStyle(result.risk)}`}>
                      <div className="text-xs opacity-70">
                        Risk Level
                      </div>

                      <div className="text-xl font-bold">
                        {result.risk}
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xs text-slate-500">
                        Risk Score
                      </div>

                      <div className="text-3xl font-bold">
                        {result.score}
                        <span className="text-sm text-slate-500">/100</span>
                      </div>
                    </div>

                  </div>

                </div>

                <div className="w-full bg-white/5 rounded-full h-2 mt-6">

                  <div
                    className={`h-2 rounded-full ${
                      result.score >= 80 ? 'bg-red-500' :
                      result.score >= 50 ? 'bg-orange-400' :
                      result.score >= 20 ? 'bg-yellow-400' :
                      'bg-emerald-400'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.max(0, result.score))}%`
                    }}
                  />

                </div>

              </div>

              {/* VIRUSTOTAL STATS */}
              {result.stats && (

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                  {[
                    {
                      label: 'Malicious',
                      value: result.stats.malicious || 0,
                      color: 'text-red-400'
                    },
                    {
                      label: 'Suspicious',
                      value: result.stats.suspicious || 0,
                      color: 'text-orange-400'
                    },
                    {
                      label: 'Harmless',
                      value: result.stats.harmless || 0,
                      color: 'text-emerald-400'
                    },
                    {
                      label: 'Undetected',
                      value: result.stats.undetected || 0,
                      color: 'text-slate-400'
                    }
                  ].map(item => (

                    <div
                      key={item.label}
                      className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5"
                    >
                      <p className="text-xs text-slate-500">
                        {item.label}
                      </p>

                      <p className={`text-2xl font-bold mt-2 ${item.color}`}>
                        {item.value}
                      </p>
                    </div>

                  ))}

                </div>
              )}

              {/* EVIDENCE AND ACTIONS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-6">

                  <div className="flex items-center gap-2 mb-4">
                    <ShieldAlert className="text-orange-400" size={20} />
                    <h3 className="font-semibold">Evidence & Findings</h3>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-slate-500">
                      Classification
                    </p>

                    <p className="text-sm text-orange-400 mt-1">
                      {result.category}
                    </p>
                  </div>

                  <div className="space-y-3">

                    {(result.evidence || []).map((item, index) => (

                      <div
                        key={index}
                        className="flex gap-3 text-sm text-slate-300"
                      >
                        <CircleDot
                          size={15}
                          className="text-orange-400 mt-1 shrink-0"
                        />

                        {item}
                      </div>

                    ))}

                  </div>

                </div>

                <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-6">

                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="text-emerald-400" size={20} />
                    <h3 className="font-semibold">Recommended Actions</h3>
                  </div>

                  <div className="space-y-3">

                    {(result.recommendation || []).map((item, index) => (

                      <div
                        key={index}
                        className="flex gap-3 text-sm text-slate-300"
                      >
                        <ArrowUpRight
                          size={15}
                          className="text-emerald-400 mt-1 shrink-0"
                        />

                        {item}
                      </div>

                    ))}

                  </div>

                </div>

              </div>

              {/* GEMINI AI ANALYST */}
              <div className="bg-[#101b17] border border-emerald-500/20 rounded-xl p-6">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                  <div>

                    <div className="flex items-center gap-2">
                      <BrainCircuit className="text-emerald-400" size={22} />

                      <h3 className="font-semibold text-lg">
                        Gemini AI Threat Analyst
                      </h3>
                    </div>

                    <p className="text-xs text-slate-400 mt-2">
                      AI-powered threat assessment and investigation recommendations.
                    </p>

                  </div>

                  <button
                    onClick={generateAIAnalysis}
                    disabled={aiLoading}
                    className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-[#06110c] font-semibold px-5 py-3 rounded-lg flex items-center justify-center gap-2"
                  >
                    <Sparkles size={17} />

                    {aiLoading
                      ? 'Generating Analysis...'
                      : 'Generate AI Analysis'}
                  </button>

                </div>

                {aiLoading && (

                  <div className="mt-6 flex items-center gap-3 text-sm text-emerald-400 animate-pulse">
                    <Sparkles size={18} />
                    Gemini AI sedang menganalisis data ancaman...
                  </div>

                )}

                {aiError && (

                  <div className="mt-5 bg-red-500/10 border border-red-500/20 rounded-lg p-4">

                    <div className="flex items-center gap-2 text-red-400 mb-2">
                      <ShieldAlert size={18} />
                      <span className="font-semibold text-sm">
                        AI Analysis Failed
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 break-words">
                      {aiError}
                    </p>

                  </div>

                )}

                {aiAnalysis && (

                  <div className="mt-6 border-t border-white/10 pt-5">

                    <div className="flex items-center gap-2 mb-4">
                      <CircleDot className="text-emerald-400" size={16} />

                      <span className="text-sm font-semibold text-emerald-400">
                        AI INVESTIGATION REPORT
                      </span>
                    </div>

                    <div className="bg-[#07110d] rounded-lg p-5 text-sm text-slate-300 leading-7 whitespace-pre-wrap break-words">
                      {aiAnalysis}
                    </div>

                    <p className="text-xs text-slate-500 mt-4">
                      Generated by Gemini AI · Based on supplied threat intelligence data.
                    </p>

                  </div>

                )}

                {!aiAnalysis && !aiLoading && !aiError && (

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-sm text-slate-500">
                      Click Generate AI Analysis to generate an intelligent threat assessment using Gemini.
                    </p>
                  </div>

                )}

              </div>

              {/* SOURCE */}
              <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5">

                <div className="flex justify-between items-center flex-wrap gap-3">

                  <div>
                    <p className="text-xs text-slate-500">
                      Data Source
                    </p>

                    <p className="text-sm mt-1">
                      {result.source}
                    </p>
                  </div>

                  <div className={`flex items-center gap-2 text-xs rounded-lg px-3 py-2 border ${
                    result.mode === 'live'
                      ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10'
                      : 'text-yellow-400 bg-yellow-500/5 border-yellow-500/10'
                  }`}>
                    <Database size={15} />

                    {result.mode === 'live'
                      ? 'Live Intelligence · VirusTotal'
                      : 'Simulation Data · Demo Dataset'}
                  </div>

                </div>

              </div>

            </div>

          )}

        </div>
      )}

    </div>
  )
}
