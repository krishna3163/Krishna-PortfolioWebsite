import React, { useState } from 'react';
import { TerminalIcon, CheckCircleIcon, CpuIcon, SparklesIcon } from './Icons';

export const InteractiveTerminal = () => {
  const [activeTab, setActiveTab] = useState('demo'); // 'demo' | 'controller'
  const [loading, setLoading] = useState(false);
  const [queryText, setQueryText] = useState('Patient experiencing persistent headache and mild fever. Recommending preliminary triage.');
  const [response, setResponse] = useState({
    status: 200,
    timestamp: new Date().toISOString(),
    service: "Hospital-Triage-AI-Service",
    triageAssessment: {
      category: "Mild Pre-Triage",
      recommendedSpecialist: "General Internal Medicine",
      suggestedAction: "Schedule appointment via REST Queue API",
      aiAssistedNote: "Symptoms match common viral flu pattern. No immediate ICU critical indicators detected."
    },
    suggestedDoctors: [
      { id: "DOC-802", name: "Dr. Ananya Verma", specialty: "General Medicine", location: "Lucknow OPD", gender: "Female" },
      { id: "DOC-419", name: "Dr. Rajesh Sharma", specialty: "Internal Medicine", location: "Lucknow Main", gender: "Male" }
    ]
  });

  const handleRunRequest = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResponse({
        status: 200,
        timestamp: new Date().toISOString(),
        service: "Hospital-Triage-AI-Service",
        triageAssessment: {
          category: "Evaluated Triage Request",
          recommendedSpecialist: "General Internal Medicine",
          suggestedAction: "Appointment booking queue slot assigned: #14",
          aiAssistedNote: `Processed query: "${queryText}". Gemini API verified safety indicators.`
        },
        suggestedDoctors: [
          { id: "DOC-802", name: "Dr. Ananya Verma", specialty: "General Medicine", location: "Lucknow OPD", gender: "Female" },
          { id: "DOC-419", name: "Dr. Rajesh Sharma", specialty: "Internal Medicine", location: "Lucknow Main", gender: "Male" }
        ]
      });
    }, 600);
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden glass-panel border border-[var(--border-color)] shadow-2xl bg-[#090d16]/90 text-xs font-mono">
      {/* Header bar */}
      <div className="px-4 py-3 bg-[#0d1322] border-b border-[var(--border-color)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="ml-2 text-slate-400 font-sans font-medium text-xs flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            Spring Boot REST API & Gemini AI Playground
          </span>
        </div>

        {/* Tab selector */}
        <div className="flex gap-1 bg-slate-900/80 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('demo')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-sans font-medium transition-all ${
              activeTab === 'demo'
                ? 'bg-[var(--accent-emerald)] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Live REST Request
          </button>
          <button
            onClick={() => setActiveTab('controller')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-sans font-medium transition-all ${
              activeTab === 'controller'
                ? 'bg-[var(--accent-emerald)] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Java Controller
          </button>
        </div>
      </div>

      {/* Main Terminal Body */}
      {activeTab === 'demo' ? (
        <div className="p-4 space-y-4">
          {/* Request Header bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 text-center sm:text-left">
              POST
            </span>
            <input
              type="text"
              readOnly
              value="/api/v1/healthcare/ai-triage"
              className="flex-1 bg-slate-900/90 border border-slate-800 rounded px-3 py-1.5 text-slate-300 select-all"
            />
            <button
              onClick={handleRunRequest}
              disabled={loading}
              className="px-3.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-sans text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <SparklesIcon className="w-3.5 h-3.5" />
              )}
              <span>{loading ? "Processing..." : "Run Test API"}</span>
            </button>
          </div>

          {/* Request Payload Input */}
          <div className="space-y-1">
            <label className="text-slate-400 text-[11px] font-sans flex items-center justify-between">
              <span>Payload JSON String:</span>
              <span className="text-slate-500">Edit prompt to test</span>
            </label>
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-emerald-300 focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          {/* Output JSON Window */}
          <div className="relative rounded-lg bg-[#05080e] border border-slate-800 p-3 overflow-x-auto">
            <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 mb-2 border-b border-slate-800/80">
              <span className="flex items-center gap-1 text-emerald-400 font-sans font-semibold">
                <CheckCircleIcon className="w-3.5 h-3.5" /> HTTP 200 OK (Spring Boot)
              </span>
              <span>Response Time: ~140ms</span>
            </div>
            <pre className="text-slate-300 leading-relaxed overflow-x-auto text-[11px]">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-[#05080e] overflow-x-auto">
          <pre className="text-emerald-300/90 leading-relaxed text-[11px]">
{`@RestController
@RequestMapping("/api/v1/healthcare")
public class HealthcareTriageController {

    private final GeminiAiService aiService;
    private final DoctorRepository doctorRepository;

    @PostMapping("/ai-triage")
    public ResponseEntity<TriageResponse> handleTriage(@RequestBody TriageRequest request) {
        // 1. Send query to Google Gemini AI engine
        TriageAssessment assessment = aiService.analyzeSymptoms(request.getSymptomQuery());
        
        // 2. Fetch matching doctors from PostgreSQL using JPA
        List<Doctor> doctors = doctorRepository.findBySpecialtyAndLocation(
            assessment.getRecommendedSpecialist(), "Lucknow"
        );
        
        return ResponseEntity.ok(new TriageResponse(200, assessment, doctors));
    }
}`}
          </pre>
        </div>
      )}
    </div>
  );
};
