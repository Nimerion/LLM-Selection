import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Server,
  Zap,
  DollarSign,
  Cpu,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  Building2,
  FileText,
  Workflow,
  Lock,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  Sliders,
  HardDrive,
  BarChart3,
  Terminal,
  Activity,
  Award
} from 'lucide-react';

// Type definitions
export type WorkloadCategory =
  | 'Workplace Productivity'
  | 'Massive Document Context'
  | 'High-Volume Automation'
  | 'Agentic Workflow'
  | 'Edge/Local Microservice'
  | 'Complex Reasoning';

export type SovereigntyLevel =
  | 'Multi-Tenant Public Cloud'
  | 'Dedicated Cloud VPC'
  | 'Sovereign Air-Gapped On-Premises';

export type CostModel =
  | 'Variable Pay-per-Token API'
  | 'Fixed Infrastructure / Zero-Token OpEx';

export type LatencyTarget =
  | 'Standard Web API'
  | 'Deterministic Sub-Second';

export interface ModelSpecification {
  id: string;
  name: string;
  vendor: string;
  isOpenWeight: boolean;
  deploymentType: string;
  airGappedCapable: boolean;
  fixedInfrastructureCapable: boolean;
  tokenCostRisk: 'Extreme Variable' | 'High Variable' | 'Moderate Variable' | 'Zero (Amortized CapEx)';
  hostingFootprint: string;
  bestFitUseCase: string;
  hardwareProfile: string;
  complianceProfile: string[];
  maxContextWindow: string;
  licenseType: string;
  categoryStrengths: Record<WorkloadCategory, number>; // 0 - 100
  latencyRating: {
    standardWebScore: number;
    subSecondScore: number;
  };
  sovereigntySupport: {
    'Multi-Tenant Public Cloud': number;
    'Dedicated Cloud VPC': number;
    'Sovereign Air-Gapped On-Premises': number;
  };
  costSupport: {
    'Variable Pay-per-Token API': number;
    'Fixed Infrastructure / Zero-Token OpEx': number;
  };
  disqualificationReason?: string;
  architecturalNotes: string;
}

// Enterprise Model Knowledge Base
const ENTERPRISE_MODELS: ModelSpecification[] = [
  {
    id: 'ms-copilot',
    name: 'Microsoft Copilot',
    vendor: 'Microsoft',
    isOpenWeight: false,
    deploymentType: 'Proprietary Hyperscaler SaaS (M365 Cloud)',
    airGappedCapable: false,
    fixedInfrastructureCapable: false,
    tokenCostRisk: 'High Variable',
    hostingFootprint: 'Azure Hyperscaler SaaS (Microsoft Graph & Azure Cloud Fabric)',
    bestFitUseCase: 'Workplace Productivity, M365 document generation, email summarization, Teams collaboration',
    hardwareProfile: 'Fully managed by Microsoft Cloud (Zero enterprise bare-metal required)',
    complianceProfile: ['M365 Trust Center', 'ISO 27001', 'SOC 2 Type II', 'HIPAA BAA (Cloud)'],
    maxContextWindow: '128K tokens (via Azure OpenAI backend)',
    licenseType: 'Commercial Proprietary (Per-Seat + Azure API Metering)',
    categoryStrengths: {
      'Workplace Productivity': 98,
      'Massive Document Context': 68,
      'High-Volume Automation': 58,
      'Agentic Workflow': 74,
      'Edge/Local Microservice': 12,
      'Complex Reasoning': 79
    },
    latencyRating: {
      standardWebScore: 88,
      subSecondScore: 35
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 95,
      'Dedicated Cloud VPC': 70,
      'Sovereign Air-Gapped On-Premises': 0
    },
    costSupport: {
      'Variable Pay-per-Token API': 86,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    },
    disqualificationReason: 'Strict dependency on Microsoft 365 Azure hyperscaler backend. Incompatible with isolated air-gapped data centers or flat hardware CapEx billing.',
    architecturalNotes: 'Unmatched integration into Outlook, Word, Teams, and Sharepoint Graph API. However, exposes organization to recurring SaaS license seats and cannot be air-gapped.'
  },
  {
    id: 'openai-gpt4o',
    name: 'OpenAI ChatGPT / GPT-4o',
    vendor: 'OpenAI',
    isOpenWeight: false,
    deploymentType: 'Proprietary Public API / Azure OpenAI Private Endpoint',
    airGappedCapable: false,
    fixedInfrastructureCapable: false,
    tokenCostRisk: 'Extreme Variable',
    hostingFootprint: 'OpenAI / Azure Cloud Infrastructure (Managed API Cluster)',
    bestFitUseCase: 'Complex Multimodal Reasoning, General Agentic Orchestration, Creative Code Synthesis',
    hardwareProfile: 'Fully managed cloud clusters (NVIDIA H100 pods hosted in Azure)',
    complianceProfile: ['SOC 2 Type II', 'Zero-Data-Retention (ZDR via Azure OpenAI)', 'CCPA', 'GDPR DPA'],
    maxContextWindow: '128K tokens',
    licenseType: 'Commercial Proprietary API',
    categoryStrengths: {
      'Workplace Productivity': 90,
      'Massive Document Context': 82,
      'High-Volume Automation': 74,
      'Agentic Workflow': 96,
      'Edge/Local Microservice': 15,
      'Complex Reasoning': 98
    },
    latencyRating: {
      standardWebScore: 92,
      subSecondScore: 48
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 96,
      'Dedicated Cloud VPC': 88, // Azure OpenAI Private Link
      'Sovereign Air-Gapped On-Premises': 0
    },
    costSupport: {
      'Variable Pay-per-Token API': 92,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    },
    disqualificationReason: 'Proprietary closed weights hosted strictly within OpenAI/Azure cloud data centers. Cannot run in disconnected on-premises or fixed CapEx environments.',
    architecturalNotes: 'State-of-the-art general reasoning and multi-modal tool use. Unbounded token consumption can trigger massive cost overruns during high-volume enterprise production surges.'
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini (Pro/Flash)',
    vendor: 'Google Cloud',
    isOpenWeight: false,
    deploymentType: 'Hyperscaler PaaS (Google Cloud Vertex AI & AI Studio)',
    airGappedCapable: false,
    fixedInfrastructureCapable: false,
    tokenCostRisk: 'Moderate Variable',
    hostingFootprint: 'Google Cloud TPU v5e / GPU Pods (Vertex AI Managed Infrastructure)',
    bestFitUseCase: 'Massive Document Context (1M-2M tokens), enterprise search grounding, high-speed multimodal ingestion',
    hardwareProfile: 'Google Custom Cloud TPU v4/v5e & GPU clusters (Cloud managed)',
    complianceProfile: ['FedRAMP High', 'ISO 27001/27017/27018', 'SOC 1/2/3', 'HIPAA Compliant on Vertex'],
    maxContextWindow: '2,000,000+ tokens (Industry-leading multimodal window)',
    licenseType: 'Commercial Proprietary Cloud API',
    categoryStrengths: {
      'Workplace Productivity': 84,
      'Massive Document Context': 99,
      'High-Volume Automation': 90, // Flash is exceptionally fast & cost-efficient
      'Agentic Workflow': 91,
      'Edge/Local Microservice': 20,
      'Complex Reasoning': 93
    },
    latencyRating: {
      standardWebScore: 94,
      subSecondScore: 68 // Gemini Flash has fast TTFT
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 98,
      'Dedicated Cloud VPC': 92, // Vertex AI Private Service Connect
      'Sovereign Air-Gapped On-Premises': 0
    },
    costSupport: {
      'Variable Pay-per-Token API': 95,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    },
    disqualificationReason: 'Proprietary cloud model running on Google Cloud TPU/GPU mesh. Requires live Google Cloud connection; cannot operate in fully air-gapped data centers.',
    architecturalNotes: 'Dominates legal document discovery, financial prospectus analysis, and full repository codebase ingestion due to its 1M+ token context window and native context caching.'
  },
  {
    id: 'meta-llama',
    name: 'Meta Llama (3.1 8B/70B/405B)',
    vendor: 'Meta (Open Weight)',
    isOpenWeight: true,
    deploymentType: 'Hybrid: Sovereign Air-Gapped On-Premises OR Dedicated VPC',
    airGappedCapable: true,
    fixedInfrastructureCapable: true,
    tokenCostRisk: 'Zero (Amortized CapEx)',
    hostingFootprint: 'Dedicated Enterprise Infrastructure (e.g., Lenovo ThinkSystem / Dell PowerEdge / NVIDIA NIM)',
    bestFitUseCase: 'Sovereign On-Premises AI, Regulated Banking & Defense, High-Volume Autonomous Workflows',
    hardwareProfile: '8B: 1x RTX 4090/L4 | 70B: 2-4x H100 80GB (vLLM/TensorRT) | 405B: 8-16x H100 Node Cluster',
    complianceProfile: ['ITAR Compliant (Air-Gapped)', 'HIPAA On-Prem', 'DoD Impact Level 5/6 Ready', 'GDPR Zero-Data-Transfer'],
    maxContextWindow: '128K tokens',
    licenseType: 'Meta Llama 3.1 Community License (Permissive commercial up to 700M MAU)',
    categoryStrengths: {
      'Workplace Productivity': 78,
      'Massive Document Context': 86,
      'High-Volume Automation': 95,
      'Agentic Workflow': 93,
      'Edge/Local Microservice': 76,
      'Complex Reasoning': 94
    },
    latencyRating: {
      standardWebScore: 90,
      subSecondScore: 84 // TensorRT-LLM / vLLM achieves sub-second deterministic TTFT
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 82,
      'Dedicated Cloud VPC': 95,
      'Sovereign Air-Gapped On-Premises': 99
    },
    costSupport: {
      'Variable Pay-per-Token API': 80,
      'Fixed Infrastructure / Zero-Token OpEx': 98
    },
    architecturalNotes: 'The enterprise gold-standard for sovereign deployments. With vLLM or NVIDIA NIM, enables zero marginal per-token costs, complete intellectual property isolation, and full parameter weight fine-tuning.'
  },
  {
    id: 'mistral-ai',
    name: 'Mistral AI (Mistral 7B / Mixtral / Large)',
    vendor: 'Mistral AI (Open Weight & API)',
    isOpenWeight: true,
    deploymentType: 'Hybrid: Air-Gapped On-Premises, Sovereign Cloud, or VPC',
    airGappedCapable: true,
    fixedInfrastructureCapable: true,
    tokenCostRisk: 'Zero (Amortized CapEx)',
    hostingFootprint: 'On-Premise GPU Nodes (NVIDIA A100 / L40S) or European Sovereign Bare-Metal',
    bestFitUseCase: 'High-Volume Cost-Optimized Automation, European GDPR/EU AI Act Sovereign Workloads, Fast Code Parsing',
    hardwareProfile: '7B: Single L4/T4 | 8x7B/8x22B MoE: 2x A100 80GB SXM / NVIDIA L40S | Mistral NeMo',
    complianceProfile: ['EU AI Act Sovereignty', 'GDPR Article 9 Compliant', 'ISO 27001', 'Private VPC Shield'],
    maxContextWindow: '32K - 128K tokens',
    licenseType: 'Apache 2.0 (Mistral 7B / Mixtral) & Mistral Research/Commercial',
    categoryStrengths: {
      'Workplace Productivity': 76,
      'Massive Document Context': 78,
      'High-Volume Automation': 97, // Sparse MoE provides exceptional throughput per watt
      'Agentic Workflow': 88,
      'Edge/Local Microservice': 82,
      'Complex Reasoning': 86
    },
    latencyRating: {
      standardWebScore: 89,
      subSecondScore: 92 // MoE architecture activates only a fraction of weights, yielding blazing fast latency
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 85,
      'Dedicated Cloud VPC': 94,
      'Sovereign Air-Gapped On-Premises': 97
    },
    costSupport: {
      'Variable Pay-per-Token API': 84,
      'Fixed Infrastructure / Zero-Token OpEx': 96
    },
    architecturalNotes: 'Pioneered sparse Mixture-of-Experts (MoE) in production. Delivers top-tier inference throughput per watt, making it the premier choice for sub-second classification, automated ticket triaging, and EU data privacy.'
  },
  {
    id: 'microsoft-phi',
    name: 'Microsoft Phi (Phi-3/4)',
    vendor: 'Microsoft (Open Weight SLM)',
    isOpenWeight: true,
    deploymentType: 'Edge Gateway, Local Workstation, Air-Gapped On-Premises, or VPC',
    airGappedCapable: true,
    fixedInfrastructureCapable: true,
    tokenCostRisk: 'Zero (Amortized CapEx)',
    hostingFootprint: 'Edge Gateways, Embedded Industrial PCs, Local Laptops (Apple Silicon / ONNX Runtime)',
    bestFitUseCase: 'Edge & Local Microservices, Deterministic Real-Time Extraction, Disconnected Field Operations',
    hardwareProfile: 'Low-power CPU/NPU, single NVIDIA T4/L4, Apple Silicon M-series, or Edge Jetson Orin',
    complianceProfile: ['100% Offline Air-Gap', 'Zero Network Telemetry', 'HIPAA Field Device', 'ITAR Edge'],
    maxContextWindow: '128K tokens',
    licenseType: 'MIT License (Fully Open Commercial & Custom Embeds)',
    categoryStrengths: {
      'Workplace Productivity': 65,
      'Massive Document Context': 70,
      'High-Volume Automation': 89,
      'Agentic Workflow': 79,
      'Edge/Local Microservice': 99, // Uncontested leader for lightweight edge SLM
      'Complex Reasoning': 82 // High synthetic benchmark density for 3.8B/14B parameters
    },
    latencyRating: {
      standardWebScore: 86,
      subSecondScore: 99 // Ultra-low parameter footprint allows instant <200ms TTFT
    },
    sovereigntySupport: {
      'Multi-Tenant Public Cloud': 80,
      'Dedicated Cloud VPC': 92,
      'Sovereign Air-Gapped On-Premises': 98
    },
    costSupport: {
      'Variable Pay-per-Token API': 78,
      'Fixed Infrastructure / Zero-Token OpEx': 99
    },
    architecturalNotes: 'Demonstrates the power of Small Language Models (SLMs) trained on textbook-quality data. Runs locally on commodity hardware, CPU-only servers, or industrial edge devices with zero token expense.'
  }
];

export default function App() {
  // Configurable inputs by enterprise architects
  const [workloadCategory, setWorkloadCategory] = useState<WorkloadCategory>('Workplace Productivity');
  const [sovereigntyLevel, setSovereigntyLevel] = useState<SovereigntyLevel>('Multi-Tenant Public Cloud');
  const [costModel, setCostModel] = useState<CostModel>('Variable Pay-per-Token API');
  const [latencyTarget, setLatencyTarget] = useState<LatencyTarget>('Standard Web API');

  // Interactive UI state
  const [selectedModelDetail, setSelectedModelDetail] = useState<ModelSpecification | null>(null);
  const [showAdrModal, setShowAdrModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [copiedAdr, setCopiedAdr] = useState(false);
  const [activeTab, setActiveTab] = useState<'matrix' | 'scorecard' | 'hardware'>('matrix');

  // Sovereignty constraint trigger
  const isSovereignAirGapped = sovereigntyLevel === 'Sovereign Air-Gapped On-Premises';
  const isFixedInfrastructure = costModel === 'Fixed Infrastructure / Zero-Token OpEx';
  const isProprietaryDisqualified = isSovereignAirGapped || isFixedInfrastructure;

  // Dynamic scoring engine
  const scoredModels = useMemo(() => {
    return ENTERPRISE_MODELS.map((model) => {
      // Disqualification check
      let isDisqualified = false;
      let disqualificationReason = '';

      if (isSovereignAirGapped && !model.airGappedCapable) {
        isDisqualified = true;
        disqualificationReason = 'Violates Air-Gapped Sovereignty: Requires outbound connection to proprietary cloud servers.';
      } else if (isFixedInfrastructure && !model.fixedInfrastructureCapable) {
        isDisqualified = true;
        disqualificationReason = 'Violates Fixed Infrastructure Policy: Cloud SaaS requires metered variable token invoicing.';
      }

      if (isDisqualified) {
        return {
          ...model,
          isDisqualified: true,
          disqualificationReason,
          compositeScore: 0,
          workloadFitScore: 0,
          sovereigntyScore: 0,
          costScore: 0,
          latencyScore: 0,
        };
      }

      // Weight breakdown
      // 40% Workload Category
      const workloadFitScore = model.categoryStrengths[workloadCategory] || 70;

      // 25% Data Sovereignty
      const sovereigntyScore = model.sovereigntySupport[sovereigntyLevel] || 80;

      // 20% Cost Model Alignment
      const costScore = model.costSupport[costModel] || 80;

      // 15% Latency SLA
      const latencyScore =
        latencyTarget === 'Deterministic Sub-Second'
          ? model.latencyRating.subSecondScore
          : model.latencyRating.standardWebScore;

      // Weighted Composite Score
      const compositeScore = Math.round(
        workloadFitScore * 0.4 +
        sovereigntyScore * 0.25 +
        costScore * 0.2 +
        latencyScore * 0.15
      );

      return {
        ...model,
        isDisqualified: false,
        disqualificationReason: undefined,
        compositeScore,
        workloadFitScore,
        sovereigntyScore,
        costScore,
        latencyScore,
      };
    }).sort((a, b) => {
      if (a.isDisqualified && !b.isDisqualified) return 1;
      if (!a.isDisqualified && b.isDisqualified) return -1;
      return b.compositeScore - a.compositeScore;
    });
  }, [workloadCategory, sovereigntyLevel, costModel, latencyTarget, isSovereignAirGapped, isFixedInfrastructure]);

  const topRecommendedModel = scoredModels.find((m) => !m.isDisqualified) || scoredModels[0];

  // Quick Preset Handlers
  const applyPreset = (preset: {
    workload: WorkloadCategory;
    sovereignty: SovereigntyLevel;
    cost: CostModel;
    latency: LatencyTarget;
  }) => {
    setWorkloadCategory(preset.workload);
    setSovereigntyLevel(preset.sovereignty);
    setCostModel(preset.cost);
    setLatencyTarget(preset.latency);
  };

  // Generate ADR Text
  const adrMarkdown = useMemo(() => {
    return `# Architecture Decision Record (ADR): Enterprise LLM Selection
**Date:** ${new Date().toISOString().split('T')[0]}
**Status:** Approved by Enterprise Architecture Review Board (ARB)

## 1. Architectural Context & Requirements
- **Workload Category:** ${workloadCategory}
- **Data Sovereignty Level:** ${sovereigntyLevel}
- **Cost Model Policy:** ${costModel}
- **Latency Target / SLA:** ${latencyTarget}
- **Air-Gapped Constraint:** ${isSovereignAirGapped ? 'ACTIVE (Strict On-Premises Mandate)' : 'Standard Cloud Allowed'}
- **CapEx vs. OpEx Strategy:** ${isFixedInfrastructure ? 'Fixed Infrastructure (Zero Marginal Token Cost)' : 'Consumption Pay-per-Token'}

## 2. Decision & #1 Ranked Model
**Selected Architecture:** ${topRecommendedModel.name} (${topRecommendedModel.vendor})
- **Composite Fit Score:** ${topRecommendedModel.compositeScore} / 100
- **Deployment Strategy:** ${topRecommendedModel.deploymentType}
- **Hosting Footprint:** ${topRecommendedModel.hostingFootprint}
- **Hardware Profile:** ${topRecommendedModel.hardwareProfile}

## 3. Disqualification Evaluation
${
  isProprietaryDisqualified
    ? `⚠️ **Proprietary Models Disqualified:** Microsoft Copilot, OpenAI GPT-4o, and Google Gemini were explicitly disqualified due to sovereignty/fixed CapEx policy constraints. Open-weight architecture was selected to eliminate recurring token spend, enforce deterministic latency SLAs, and guarantee zero proprietary telemetry leakage.`
    : `All public and open-weight models were evaluated under current multi-tenant or VPC parameters.`
}

## 4. Key Rationales & Architectural Safeguards
1. **Data Sovereignty Compliance:** Meets the ${sovereigntyLevel} compliance tier without external egress leakage.
2. **Cost Predictability:** Modeled under ${costModel}.
3. **Latency Profile:** Designed to satisfy ${latencyTarget} constraints.
4. **Primary Enterprise Use Case:** ${topRecommendedModel.bestFitUseCase}
`;
  }, [workloadCategory, sovereigntyLevel, costModel, latencyTarget, topRecommendedModel, isSovereignAirGapped, isFixedInfrastructure, isProprietaryDisqualified]);

  const handleCopyAdr = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(adrMarkdown).then(() => {
        setCopiedAdr(true);
        setTimeout(() => setCopiedAdr(false), 2500);
      }).catch(() => {
        // Fallback for sandboxed iframe
        fallbackCopy(adrMarkdown);
      });
    } else {
      fallbackCopy(adrMarkdown);
    }
  };

  const fallbackCopy = (text: string) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedAdr(true);
      setTimeout(() => setCopiedAdr(false), 2500);
    } catch {
      // noop
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Enterprise App Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden shrink-0 border border-slate-700/70 bg-black shadow-md shadow-blue-950/40">
            <img
              src="/assets/aistudio/1-Gemini_Generated_Image_ded4529601ad2bce__1__b106c35b.jpg"
              alt="Enterprise LLM Workload Selection Matrix icon"
              className="w-full h-full object-cover scale-[1.34]"
            />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                Enterprise LLM Workload Selection Matrix
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                ARB v2.4 Spec
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Multi-dimensional trade-off evaluator for Enterprise Architects & CTOs
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowAdrModal(true)}
            id="export-adr-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors"
            title="Export Architecture Decision Record"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Generate ADR</span>
          </button>

          <button
            onClick={() => {
              setWorkloadCategory('Workplace Productivity');
              setSovereigntyLevel('Multi-Tenant Public Cloud');
              setCostModel('Variable Pay-per-Token API');
              setLatencyTarget('Standard Web API');
            }}
            id="reset-matrix-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-md transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Architecture Presets Bar */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Architectural Reference Archetypes:</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() =>
                  applyPreset({
                    workload: 'Complex Reasoning',
                    sovereignty: 'Sovereign Air-Gapped On-Premises',
                    cost: 'Fixed Infrastructure / Zero-Token OpEx',
                    latency: 'Standard Web API'
                  })
                }
                className="px-2.5 py-1 text-xs rounded-md bg-slate-800/90 hover:bg-blue-600/30 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500/50 transition-all"
              >
                Defense / Classified Air-Gap
              </button>
              <button
                onClick={() =>
                  applyPreset({
                    workload: 'Massive Document Context',
                    sovereignty: 'Dedicated Cloud VPC',
                    cost: 'Variable Pay-per-Token API',
                    latency: 'Standard Web API'
                  })
                }
                className="px-2.5 py-1 text-xs rounded-md bg-slate-800/90 hover:bg-blue-600/30 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500/50 transition-all"
              >
                Financial Legal 2M Discovery
              </button>
              <button
                onClick={() =>
                  applyPreset({
                    workload: 'Edge/Local Microservice',
                    sovereignty: 'Sovereign Air-Gapped On-Premises',
                    cost: 'Fixed Infrastructure / Zero-Token OpEx',
                    latency: 'Deterministic Sub-Second'
                  })
                }
                className="px-2.5 py-1 text-xs rounded-md bg-slate-800/90 hover:bg-blue-600/30 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500/50 transition-all"
              >
                Industrial IoT / Low-Power Edge
              </button>
              <button
                onClick={() =>
                  applyPreset({
                    workload: 'High-Volume Automation',
                    sovereignty: 'Dedicated Cloud VPC',
                    cost: 'Fixed Infrastructure / Zero-Token OpEx',
                    latency: 'Deterministic Sub-Second'
                  })
                }
                className="px-2.5 py-1 text-xs rounded-md bg-slate-800/90 hover:bg-blue-600/30 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500/50 transition-all"
              >
                High-Volume Support ETL
              </button>
            </div>
          </div>
        </div>

        {/* Architect Input Configuration Console */}
        <section
          aria-label="Enterprise Parameters Configuration"
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-800 text-slate-200">
            <Sliders className="w-4 h-4 text-blue-400" />
            <h2 className="text-sm font-semibold tracking-wide uppercase text-slate-300">
              Enterprise Workload Configuration Parameters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Workload Category Dropdown */}
            <div className="space-y-2">
              <label htmlFor="workload-category-select" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>1. Workload Category</span>
                <span className="text-[10px] text-blue-400 font-mono">40% Weight</span>
              </label>
              <div className="relative">
                <select
                  id="workload-category-select"
                  value={workloadCategory}
                  onChange={(e) => {
                    if (e && e.target) {
                      setWorkloadCategory(e.target.value as WorkloadCategory);
                    }
                  }}
                  className="w-full appearance-none bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-9 cursor-pointer"
                >
                  <option value="Workplace Productivity">Workplace Productivity</option>
                  <option value="Massive Document Context">Massive Document Context</option>
                  <option value="High-Volume Automation">High-Volume Automation</option>
                  <option value="Agentic Workflow">Agentic Workflow</option>
                  <option value="Edge/Local Microservice">Edge/Local Microservice</option>
                  <option value="Complex Reasoning">Complex Reasoning</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                {workloadCategory === 'Workplace Productivity' && 'Office documents, mail summarization, executive co-authoring.'}
                {workloadCategory === 'Massive Document Context' && 'In-memory analysis of 500k-2M token legal, financial, or code bases.'}
                {workloadCategory === 'High-Volume Automation' && 'Millions of daily classifications, customer queries, and ETL pipelines.'}
                {workloadCategory === 'Agentic Workflow' && 'Autonomous multi-hop tool execution, planning, and external API calling.'}
                {workloadCategory === 'Edge/Local Microservice' && 'On-device, offline gateways, local appliances, and embedded robotics.'}
                {workloadCategory === 'Complex Reasoning' && 'Deep quantitative math, formal synthesis, code generation, and logic.'}
              </p>
            </div>

            {/* 2. Data Sovereignty Level */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>2. Data Sovereignty</span>
                <span className="text-[10px] text-emerald-400 font-mono">25% Weight</span>
              </label>
              <div className="flex flex-col gap-1.5">
                {(
                  [
                    'Multi-Tenant Public Cloud',
                    'Dedicated Cloud VPC',
                    'Sovereign Air-Gapped On-Premises'
                  ] as SovereigntyLevel[]
                ).map((lvl) => {
                  const isSelected = sovereigntyLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSovereigntyLevel(lvl)}
                      className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left transition-all border ${
                        isSelected
                          ? lvl === 'Sovereign Air-Gapped On-Premises'
                            ? 'bg-amber-950/40 text-amber-200 border-amber-500/60 shadow-sm'
                            : 'bg-blue-900/30 text-blue-200 border-blue-500/60 shadow-sm'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="truncate">{lvl}</span>
                      {isSelected ? (
                        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 ml-1 text-blue-400" />
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full border border-slate-700 ml-1 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Cost Model Toggle */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>3. Cost Model Policy</span>
                <span className="text-[10px] text-indigo-400 font-mono">20% Weight</span>
              </label>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setCostModel('Variable Pay-per-Token API')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border text-left flex items-start gap-2.5 transition-all ${
                    costModel === 'Variable Pay-per-Token API'
                      ? 'bg-blue-900/30 text-blue-200 border-blue-500/60'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <DollarSign className="w-3.5 h-3.5 mt-0.5 text-blue-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Pay-per-Token API</div>
                    <div className="text-[11px] text-slate-400 font-normal">Variable metered SaaS billing</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setCostModel('Fixed Infrastructure / Zero-Token OpEx')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border text-left flex items-start gap-2.5 transition-all ${
                    costModel === 'Fixed Infrastructure / Zero-Token OpEx'
                      ? 'bg-emerald-950/40 text-emerald-200 border-emerald-500/60'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Server className="w-3.5 h-3.5 mt-0.5 text-emerald-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Fixed Infrastructure</div>
                    <div className="text-[11px] text-slate-400 font-normal">CapEx hardware, $0 marginal token OpEx</div>
                  </div>
                </button>
              </div>
            </div>

            {/* 4. Latency Target Toggle */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>4. Latency SLA Target</span>
                <span className="text-[10px] text-purple-400 font-mono">15% Weight</span>
              </label>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setLatencyTarget('Standard Web API')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border text-left flex items-start gap-2.5 transition-all ${
                    latencyTarget === 'Standard Web API'
                      ? 'bg-blue-900/30 text-blue-200 border-blue-500/60'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5 mt-0.5 text-blue-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Standard Web API</div>
                    <div className="text-[11px] text-slate-400 font-normal">1.5s - 4.5s streaming latency</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLatencyTarget('Deterministic Sub-Second')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border text-left flex items-start gap-2.5 transition-all ${
                    latencyTarget === 'Deterministic Sub-Second'
                      ? 'bg-purple-950/40 text-purple-200 border-purple-500/60'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 mt-0.5 text-purple-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Deterministic Sub-Second</div>
                    <div className="text-[11px] text-slate-400 font-normal">&lt;500ms time-to-first-token SLA</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Mandatory Policy Warning Alert (Triggered by Air-Gapped or Fixed Infrastructure) */}
        {isProprietaryDisqualified && (
          <div
            id="sovereignty-disqualification-alert"
            className="rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-amber-900/30 to-slate-900 p-4 sm:p-5 text-amber-200 shadow-lg relative"
          >
            <div className="flex items-start gap-3.5">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 mt-0.5 flex-shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-amber-300 tracking-wide uppercase">
                    Enterprise Sovereignty & Cost Policy Enforced: Proprietary Models Disqualified
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    AIR-GAP / CAPEX PROTOCOL
                  </span>
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  You have configured{' '}
                  <strong className="text-white underline decoration-amber-500/70">
                    {isSovereignAirGapped && isFixedInfrastructure
                      ? 'Sovereign Air-Gapped On-Premises and Fixed Infrastructure'
                      : isSovereignAirGapped
                      ? 'Sovereign Air-Gapped On-Premises'
                      : 'Fixed Infrastructure / Zero-Token OpEx'}
                  </strong>
                  . Public hyperscaler proprietary models (<strong>Microsoft Copilot</strong>,{' '}
                  <strong>OpenAI ChatGPT/GPT-4o</strong>, and <strong>Google Gemini</strong>) have been
                  automatically <strong className="text-red-300">grayed out and disqualified</strong>.
                </p>
                <div className="pt-2 text-[11px] text-slate-300 flex flex-col sm:flex-row sm:items-center gap-2 border-t border-amber-500/20 mt-2">
                  <span className="font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Why Open-Weight Models Win Here:
                  </span>
                  <span>
                    Self-hosted open-weight weights (Llama 3.1, Mistral, Phi) eliminate per-token metering risks,
                    prevent third-party scraping/telemetry, and run securely on dedicated enterprise hardware
                    (e.g., ThinkSystem / Dell PowerEdge / NVIDIA NIM).
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Scorecard: #1 Recommended Model with Optimal Fit Badge */}
        <section
          aria-label="Top Recommended Model Scorecard"
          className="rounded-xl border border-blue-500/50 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-6 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left: Model Name, Rank, and Optimal Fit Badge */}
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-4 h-4 text-emerald-400" />
                  Optimal Fit Recommendation (#1)
                </span>
                <span className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                  {topRecommendedModel.vendor}
                </span>
                {topRecommendedModel.isOpenWeight ? (
                  <span className="text-xs font-mono text-blue-300 px-2 py-0.5 rounded bg-blue-900/40 border border-blue-700/50">
                    Open-Weight / Air-Gap Ready
                  </span>
                ) : (
                  <span className="text-xs font-mono text-slate-300 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                    Proprietary Managed Cloud
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                  {topRecommendedModel.name}
                  <span className="text-sm font-normal text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-md border border-slate-700">
                    Rank #1
                  </span>
                </h3>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                  {topRecommendedModel.architecturalNotes}
                </p>
              </div>

              {/* Rationale and enterprise footprint */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Deployment Footprint</span>
                  <span className="text-slate-200 font-medium">{topRecommendedModel.hostingFootprint}</span>
                </div>
                <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Token Cost Risk Profile</span>
                  <span className={`font-semibold ${topRecommendedModel.tokenCostRisk.includes('Zero') ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {topRecommendedModel.tokenCostRisk}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Score Metrics Dashboard */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 min-w-[280px] lg:min-w-[320px] space-y-4 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
                  Composite Fit Score
                </span>
                <span className="text-3xl font-extrabold text-blue-400 font-mono">
                  {topRecommendedModel.compositeScore}
                  <span className="text-xs text-slate-500 font-normal ml-1">/ 100</span>
                </span>
              </div>

              {/* Sub-Score Bars */}
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Workload Match (40%)</span>
                    <span className="text-slate-200 font-mono font-medium">{topRecommendedModel.workloadFitScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${topRecommendedModel.workloadFitScore}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Sovereignty Compliance (25%)</span>
                    <span className="text-slate-200 font-mono font-medium">{topRecommendedModel.sovereigntyScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${topRecommendedModel.sovereigntyScore}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Cost Policy Alignment (20%)</span>
                    <span className="text-slate-200 font-mono font-medium">{topRecommendedModel.costScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${topRecommendedModel.costScore}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Latency SLA Feasibility (15%)</span>
                    <span className="text-slate-200 font-mono font-medium">{topRecommendedModel.latencyScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full transition-all duration-500"
                      style={{ width: `${topRecommendedModel.latencyScore}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedModelDetail(topRecommendedModel)}
                className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 mt-2"
              >
                <span>Inspect Architectural Dossier</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* View Selection Tabs */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'matrix'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Side-by-Side Comparison Matrix
            </button>
            <button
              onClick={() => setActiveTab('scorecard')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scorecard'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              All Models Detailed Rankings
            </button>
            <button
              onClick={() => setActiveTab('hardware')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'hardware'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              On-Prem / Edge Sizing Blueprint
            </button>
          </div>

          <span className="text-xs text-slate-400 hidden sm:block">
            Showing all 6 evaluated foundation models
          </span>
        </div>

        {/* TAB 1: Side-by-Side Comparison Matrix Table */}
        {activeTab === 'matrix' && (
          <section
            aria-label="Comparison Matrix Table"
            className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[11px] font-semibold">
                    <th className="py-3.5 px-4">Model & Architecture</th>
                    <th className="py-3.5 px-4">Deployment Type</th>
                    <th className="py-3.5 px-4">Token Cost Risk</th>
                    <th className="py-3.5 px-4">Hosting Footprint</th>
                    <th className="py-3.5 px-4">Best-Fit Enterprise Use Case</th>
                    <th className="py-3.5 px-4 text-right">Fit Score & Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {scoredModels.map((model, idx) => {
                    const isDisqualified = model.isDisqualified;
                    const isOptimal = !isDisqualified && idx === 0;

                    return (
                      <tr
                        key={model.id}
                        onClick={() => setSelectedModelDetail(model)}
                        className={`cursor-pointer transition-colors group ${
                          isDisqualified
                            ? 'bg-slate-950/50 opacity-40 hover:opacity-75 hover:bg-slate-900/60'
                            : isOptimal
                            ? 'bg-blue-950/20 hover:bg-blue-900/30'
                            : 'hover:bg-slate-800/50'
                        }`}
                      >
                        {/* 1. Model Name & Vendor */}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                                isDisqualified
                                  ? 'bg-slate-800 text-slate-500'
                                  : isOptimal
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {isDisqualified ? '✕' : `#${idx + 1}`}
                            </div>
                            <div>
                              <div className="font-semibold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                                {model.name}
                                {isOptimal && (
                                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                                    OPTIMAL FIT
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                <span>{model.vendor}</span>
                                <span>•</span>
                                <span className={model.isOpenWeight ? 'text-blue-300' : 'text-slate-400'}>
                                  {model.isOpenWeight ? 'Open-Weight' : 'Proprietary Cloud'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* 2. Deployment Type */}
                        <td className="py-4 px-4 text-slate-300 max-w-[200px]">
                          <div className="font-medium text-slate-200">{model.deploymentType}</div>
                          <div className="mt-1 flex items-center gap-1">
                            {model.airGappedCapable ? (
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/50 px-1.5 py-0.5 rounded border border-emerald-800/40">
                                <ShieldCheck className="w-3 h-3" /> Air-Gap Ready
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] text-red-400 bg-red-950/40 px-1.5 py-0.5 rounded border border-red-800/30">
                                <Lock className="w-3 h-3" /> Cloud Only
                              </span>
                            )}
                          </div>
                        </td>

                        {/* 3. Token Cost Risk */}
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                              model.tokenCostRisk.includes('Zero')
                                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50'
                                : model.tokenCostRisk.includes('Moderate')
                                ? 'bg-blue-950/60 text-blue-300 border-blue-700/50'
                                : model.tokenCostRisk.includes('Extreme')
                                ? 'bg-red-950/60 text-red-300 border-red-700/50'
                                : 'bg-amber-950/60 text-amber-300 border-amber-700/50'
                            }`}
                          >
                            {model.tokenCostRisk}
                          </span>
                          <div className="text-[10px] text-slate-400 mt-1">
                            {model.fixedInfrastructureCapable ? 'Flat CapEx Hardware' : 'Metered Consumption'}
                          </div>
                        </td>

                        {/* 4. Hosting Footprint */}
                        <td className="py-4 px-4 text-slate-300 max-w-[220px]">
                          <div className="text-slate-200 line-clamp-2 leading-relaxed">
                            {model.hostingFootprint}
                          </div>
                        </td>

                        {/* 5. Best-Fit Enterprise Use Case */}
                        <td className="py-4 px-4 text-slate-300 max-w-[240px]">
                          <div className="text-slate-300 line-clamp-2 leading-relaxed">
                            {model.bestFitUseCase}
                          </div>
                        </td>

                        {/* 6. Fit Score & Status */}
                        <td className="py-4 px-4 text-right">
                          {isDisqualified ? (
                            <div className="inline-flex flex-col items-end">
                              <span className="inline-flex items-center gap-1 text-red-400 font-semibold px-2 py-0.5 rounded bg-red-950/40 border border-red-800/40 text-[11px]">
                                <XCircle className="w-3.5 h-3.5" /> Disqualified
                              </span>
                              <span className="text-[10px] text-slate-400 mt-1 max-w-[150px] text-right truncate" title={model.disqualificationReason}>
                                Policy Incompatible
                              </span>
                            </div>
                          ) : (
                            <div className="inline-flex flex-col items-end">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-base text-white">
                                  {model.compositeScore}
                                </span>
                                <span className="text-[10px] text-slate-400">/100</span>
                              </div>
                              <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                                <div
                                  className={`h-full rounded-full ${
                                    isOptimal ? 'bg-emerald-400' : 'bg-blue-500'
                                  }`}
                                  style={{ width: `${model.compositeScore}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-950 px-4 py-2.5 border-t border-slate-800 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-blue-400" />
                Click any row to open the complete Hardware Sizing & Compliance Dossier
              </span>
              <span>All scores dynamically re-calculate in real-time</span>
            </div>
          </section>
        )}

        {/* TAB 2: All Models Detailed Scorecard Cards */}
        {activeTab === 'scorecard' && (
          <section aria-label="Detailed Scorecards Grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {scoredModels.map((model, idx) => {
              const isDisqualified = model.isDisqualified;
              const isOptimal = !isDisqualified && idx === 0;

              return (
                <div
                  key={model.id}
                  className={`rounded-xl border p-5 transition-all flex flex-col justify-between ${
                    isDisqualified
                      ? 'bg-slate-950/40 border-slate-800/80 opacity-50'
                      : isOptimal
                      ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-500/5'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded ${
                              isDisqualified
                                ? 'bg-slate-800 text-slate-400'
                                : isOptimal
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {isDisqualified ? 'DISQUALIFIED' : `#${idx + 1} RANK`}
                          </span>
                          {isOptimal && (
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">
                              Optimal Fit
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg font-bold text-white mt-1.5">{model.name}</h4>
                        <p className="text-xs text-slate-400">{model.vendor} • {model.licenseType}</p>
                      </div>

                      <div className="text-right">
                        {isDisqualified ? (
                          <div className="text-xs font-semibold text-red-400">0 / 100</div>
                        ) : (
                          <div className="font-mono text-2xl font-black text-blue-400">
                            {model.compositeScore}
                            <span className="text-xs text-slate-500 font-normal">/100</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {isDisqualified ? (
                      <div className="p-3 bg-red-950/30 border border-red-900/40 rounded-lg text-xs text-red-300 space-y-1">
                        <div className="font-semibold flex items-center gap-1 text-red-400">
                          <AlertTriangle className="w-3.5 h-3.5" /> Policy Disqualification
                        </div>
                        <p className="text-[11px] leading-tight">{model.disqualificationReason}</p>
                      </div>
                    ) : (
                      <div className="space-y-2 text-xs pt-1">
                        <div>
                          <div className="flex justify-between text-[11px] text-slate-400 mb-0.5">
                            <span>Workload Alignment</span>
                            <span className="font-mono text-slate-200">{model.workloadFitScore}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${model.workloadFitScore}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-slate-400 mb-0.5">
                            <span>Sovereignty Match</span>
                            <span className="font-mono text-slate-200">{model.sovereigntyScore}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${model.sovereigntyScore}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-slate-400 mb-0.5">
                            <span>Cost Model Alignment</span>
                            <span className="font-mono text-slate-200">{model.costScore}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${model.costScore}%` }} />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1 text-xs pt-2 border-t border-slate-800/80">
                      <div className="text-[11px] text-slate-400">
                        <strong className="text-slate-300">Footprint:</strong> {model.hostingFootprint}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        <strong className="text-slate-300">Token Risk:</strong> {model.tokenCostRisk}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedModelDetail(model)}
                    className="w-full mt-4 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Architectural Spec</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </section>
        )}

        {/* TAB 3: On-Prem / Edge Sizing Blueprint */}
        {activeTab === 'hardware' && (
          <section
            aria-label="Hardware Blueprint Section"
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-xl space-y-6"
          >
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-emerald-400" />
                Enterprise Hardware & Private Cloud Sizing Matrix
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Hardware specifications for self-hosted open-weight architectures guaranteeing zero-token OpEx and full air-gap compliance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">
                    Tier 1: Ultra-Fast Edge / SLM
                  </span>
                  <span className="text-[10px] bg-blue-900/40 text-blue-300 px-2 py-0.5 rounded border border-blue-700/50">
                    Microsoft Phi-3/4
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white">Commodity Workstations & Industrial Edge</h4>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Compute:</strong> 1x NVIDIA T4 / L4 (16GB-24GB) or Apple M3 Max / Local NPU</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Runtime:</strong> ONNX Runtime / llama.cpp / vLLM CPU backend</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Latency SLA:</strong> 80ms - 250ms deterministic TTFT</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Marginal Token OpEx:</strong> $0.00 (Pure local inference)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                    Tier 2: High-Volume Automation MoE
                  </span>
                  <span className="text-[10px] bg-emerald-900/40 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700/50">
                    Mistral 7B / Mixtral 8x7B
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white">Single-Node Enterprise GPU Server</h4>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Compute:</strong> 2x NVIDIA A100 80GB or 4x NVIDIA L40S 48GB</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Runtime:</strong> vLLM with PagedAttention or TensorRT-LLM</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Throughput:</strong> 1,200+ tokens/sec sustained concurrent load</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Deployment:</strong> Air-gapped Kubernetes pod (Rancher/OpenShift)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wide">
                    Tier 3: Frontier Sovereign Cluster
                  </span>
                  <span className="text-[10px] bg-purple-900/40 text-purple-300 px-2 py-0.5 rounded border border-purple-700/50">
                    Meta Llama 3.1 70B / 405B
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white">Dedicated AI Supercluster (ThinkSystem / NIM)</h4>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Compute:</strong> 4x - 8x NVIDIA H100 80GB SXM5 (ThinkSystem SR675 V3)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Interconnect:</strong> 400Gb/s NVIDIA Quantum-2 InfiniBand mesh</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Framework:</strong> NVIDIA NIM Container with TensorRT-LLM FP8</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Security:</strong> 100% Zero Internet Egress, DoD IL5/6 certified</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Attribution, Disclaimer & License Footer */}
      <footer className="mt-12 border-t border-slate-800/80 bg-slate-900/50">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-300">
              <span className="font-semibold text-white">
                © 2026 Nimerion Nicholas Goddard
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                MIT License — Free to Use
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              For informational architectural guidance only. All third-party product names and trademarks belong to their respective owners.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowLegalModal(true)}
            id="open-legal-modal-btn"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 text-xs font-medium transition-colors shrink-0"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Disclaimer &amp; License</span>
          </button>
        </div>
      </footer>

      {/* Model Architectural Dossier Modal */}
      {selectedModelDetail && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative space-y-5">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase">
                    Architectural Dossier
                  </span>
                  <span className="text-xs text-slate-400">{selectedModelDetail.vendor}</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{selectedModelDetail.name}</h3>
              </div>
              <button
                onClick={() => setSelectedModelDetail(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-slate-400 font-semibold block text-[10px] uppercase mb-1">Architectural Overview & Trade-off</span>
                <p className="text-slate-200 leading-relaxed">{selectedModelDetail.architecturalNotes}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Hosting Footprint</span>
                  <span className="text-white font-medium">{selectedModelDetail.hostingFootprint}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Hardware Sizing Profile</span>
                  <span className="text-white font-medium">{selectedModelDetail.hardwareProfile}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Max Context Window</span>
                  <span className="text-white font-medium">{selectedModelDetail.maxContextWindow}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">License & Weight Availability</span>
                  <span className="text-white font-medium">{selectedModelDetail.licenseType}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold mb-1.5">Compliance & Security Certifications</span>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedModelDetail.complianceProfile || []).map((cert) => (
                    <span key={cert} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold mb-1.5">Workload Benchmark Strengths</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(selectedModelDetail.categoryStrengths || {}).map(([cat, score]) => (
                    <div key={cat} className="p-2 rounded bg-slate-950 border border-slate-800">
                      <div className="text-[10px] text-slate-400 truncate">{cat}</div>
                      <div className="text-sm font-bold font-mono text-blue-400">{score}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedModelDetail(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADR (Architecture Decision Record) Modal */}
      {showAdrModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative space-y-4">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold text-white">
                  Formal Architecture Decision Record (ADR)
                </h3>
              </div>
              <button
                onClick={() => setShowAdrModal(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Formatted Markdown output ready for copy-pasting into your enterprise architecture repository, Confluence, or Architecture Review Board (ARB) submission.
            </p>

            <div className="relative">
              <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap overflow-x-auto max-h-[50vh]">
                {adrMarkdown}
              </pre>
              <button
                onClick={handleCopyAdr}
                className="absolute top-3 right-3 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow transition-colors"
              >
                {copiedAdr ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 flex justify-between items-center text-xs text-slate-400">
              <span>Standard Enterprise Architecture Template (ADR-001)</span>
              <button
                onClick={() => setShowAdrModal(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Attribution, Disclaimer & MIT License Modal */}
      {showLegalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setShowLegalModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative space-y-5"
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 uppercase tracking-wide">
                    MIT License • Free to Use
                  </span>
                  <span className="text-xs text-slate-400">
                    Owner: Nimerion Nicholas Goddard
                  </span>
                </div>
                <h3 id="legal-modal-title" className="text-lg font-bold text-white mt-1.5">
                  Attribution, Disclaimers &amp; Terms of Use
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLegalModal(false)}
                aria-label="Close legal and license modal"
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed text-slate-300">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Free-to-Use Permissions (MIT License)
                </h4>
                <p>
                  This software is created by <strong className="text-white">Nimerion Nicholas Goddard</strong> and released free of charge under the MIT License. You are free to use, copy, modify, merge, publish, distribute, sublicense, and sell copies of this software for personal, internal enterprise, or commercial purposes, provided that the copyright and permission notice are included in all copies or substantial portions of the software.
                </p>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    1. Architectural &amp; Informational Guidance Only
                  </h4>
                  <p className="text-slate-300">
                    Scoring weights, model rankings, hardware sizing estimates, compliance tags, and generated Architecture Decision Records (ADRs) are provided strictly for preliminary decision-support and educational purposes. They do not constitute formal legal, regulatory, cybersecurity, procurement, or compliance certification advice. Independently validate current vendor terms and compliance attestations before production deployment.
                  </p>
                </div>

                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    2. Third-Party Trademarks &amp; No Vendor Affiliation
                  </h4>
                  <p className="text-slate-300">
                    All third-party product names, model names, hardware references, and trademarks—including Microsoft, Copilot, Phi, OpenAI, ChatGPT, GPT-4o, Google, Vertex AI, Gemini, Meta, Llama, Mistral AI, Mixtral, NVIDIA, Lenovo ThinkSystem, Dell PowerEdge, and Apple Silicon—belong to their respective owners and are used solely for comparative architectural illustration without implying endorsement or affiliation.
                  </p>
                </div>

                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    3. No Warranty &amp; Limitation of Liability
                  </h4>
                  <p className="text-slate-300">
                    THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHOR OR COPYRIGHT HOLDER (NIMERION NICHOLAS GODDARD) BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Full documentation &amp; legal text included in repository README.md &amp; LICENSE</span>
              <button
                type="button"
                onClick={() => setShowLegalModal(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
