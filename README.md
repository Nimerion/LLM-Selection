# Enterprise LLM Workload Selection Matrix

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

An interactive architectural decision matrix and live scorecard designed for enterprise architects, CTOs, and security leads to evaluate, score, and rank Large Language Model (LLM) deployment options across workload requirements, data sovereignty tiers, cost models, and latency SLAs.

Built as a 100% client-side web application with zero external backend or API key dependencies.

---

## Table of Contents

- [Overview & Key Features](#overview--key-features)
- [Evaluated Foundation Models](#evaluated-foundation-models)
- [Scoring Methodology & Policy Rules](#scoring-methodology--policy-rules)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Usage Guide](#usage-guide)
- [Owner & Attribution](#owner--attribution)
- [Contributing](#contributing)
- [Disclaimers & Legal Notices](#disclaimers--legal-notices)
- [License (Free to Use)](#license-free-to-use)

---

## Overview & Key Features

- **4-Axis Architectural Configurator**: Dynamically adjust **Workload Category**, **Data Sovereignty Level**, **Cost Model Policy**, and **Latency SLA Target** with instant recalculation.
- **Live Optimal Fit Scorecard**: Highlights the **#1 Recommended Model** with an `Optimal Fit` badge, composite score (0–100), weighted sub-score bars, hosting footprint, and token cost risk profile.
- **Automated Sovereignty & CapEx Policy Enforcement**: Selecting **Sovereign Air-Gapped On-Premises** or **Fixed Infrastructure / Zero-Token OpEx** automatically grays out and disqualifies proprietary cloud-only models and surfaces an architectural policy alert explaining how self-hosted open-weight models eliminate metered token spend and external egress risks.
- **Three Analytical Views**:
  - **Side-by-Side Comparison Matrix**: Full tabular comparison of Model & Architecture, Deployment Type, Token Cost Risk, Hosting Footprint, Best-Fit Enterprise Use Case, and Fit Score & Status.
  - **All Models Detailed Rankings**: Responsive scorecard grid detailing per-dimension alignment bars and policy disqualification rationales.
  - **On-Prem / Edge Sizing Blueprint**: Three-tier hardware sizing reference covering Commodity/Edge SLM deployments, Single-Node MoE GPU servers, and Frontier Sovereign AI superclusters.
- **Architectural Reference Archetypes**: One-click presets for common enterprise scenarios (*Defense / Classified Air-Gap*, *Financial Legal 2M Discovery*, *Industrial IoT / Low-Power Edge*, and *High-Volume Support ETL*).
- **Model Architectural Dossiers**: Click any model row or card to inspect its hardware sizing profile, max context window, vendor license, compliance profile, and per-workload benchmark scores.
- **Architecture Decision Record (ADR) Generator**: Automatically formats the active evaluation and disqualification rationale into ready-to-copy Markdown for Architecture Review Board (ARB) submissions or documentation wikis.

---

## Evaluated Foundation Models

| Model | Weight / Access Type | Air-Gap & Fixed CapEx Capable | Token Cost Risk | Primary Best-Fit Use Case |
| :--- | :--- | :---: | :--- | :--- |
| **Microsoft Copilot** | Proprietary Hyperscaler SaaS | No | High Variable | Workplace Productivity & M365 Collaboration |
| **OpenAI ChatGPT / GPT-4o** | Proprietary Cloud API / Azure Private Endpoint | No | Extreme Variable | Complex Multimodal Reasoning & Agentic Orchestration |
| **Google Gemini (Pro/Flash)** | Proprietary Hyperscaler PaaS (Vertex AI) | No | Moderate Variable | Massive Document Context (1M–2M tokens) & High-Speed Ingestion |
| **Meta Llama (3.1 8B/70B/405B)** | Open-Weight (Community License) | Yes | Zero (Amortized CapEx) | Sovereign On-Premises AI, Regulated Industries & High-Volume Workflows |
| **Mistral AI (Mistral 7B / Mixtral / Large)** | Open-Weight & API | Yes | Zero (Amortized CapEx) | High-Volume Cost-Optimized Automation & EU Sovereign Workloads |
| **Microsoft Phi (Phi-3/4)** | Open-Weight SLM (MIT) | Yes | Zero (Amortized CapEx) | Edge/Local Microservices & Deterministic Sub-Second Extraction |

---

## Scoring Methodology & Policy Rules

Each eligible model receives a real-time **Composite Fit Score (0–100)** calculated from four weighted architectural dimensions:

| Dimension | Weight | Configurable Options |
| :--- | :---: | :--- |
| **1. Workload Category** | **40%** | Workplace Productivity, Massive Document Context, High-Volume Automation, Agentic Workflow, Edge/Local Microservice, Complex Reasoning |
| **2. Data Sovereignty** | **25%** | Multi-Tenant Public Cloud, Dedicated Cloud VPC, Sovereign Air-Gapped On-Premises |
| **3. Cost Model Policy** | **20%** | Variable Pay-per-Token API, Fixed Infrastructure / Zero-Token OpEx |
| **4. Latency SLA Target** | **15%** | Standard Web API (1.5s–4.5s), Deterministic Sub-Second (<500ms TTFT) |

### Hard Disqualification Gates

Before ranking, strict architectural guardrails are evaluated:
- **Air-Gapped Sovereignty Gate**: Any model requiring outbound connectivity to proprietary cloud APIs is marked **Disqualified (Score: 0)** when `Sovereign Air-Gapped On-Premises` is active.
- **Fixed Infrastructure Gate**: Any model billed strictly via metered cloud SaaS/token consumption is marked **Disqualified (Score: 0)** when `Fixed Infrastructure / Zero-Token OpEx` is active.

---

## Tech Stack

- **UI Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Runtime Architecture**: 100% Client-Side SPA (no backend server, database, or API keys required)

---

## Getting Started

### Prerequisites

- **Node.js** `v18.0.0` or higher (LTS recommended)
- **npm** (bundled with Node.js)

### Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in your browser**

   Navigate to `http://localhost:3000`. No `.env` file or API keys are required to run the selection matrix.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server on port `3000`. |
| `npm run build` | Builds the optimized production bundle into `dist/`. |
| `npm run preview` | Locally previews the compiled production build. |
| `npm run lint` | Runs TypeScript static type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes generated build artifacts. |

---

## Usage Guide

1. **Select Parameters or a Preset**: Choose one of the four *Architectural Reference Archetypes* at the top, or manually configure Workload Category, Data Sovereignty, Cost Model Policy, and Latency SLA Target.
2. **Review the Live Scorecard**: Inspect the `#1 Optimal Fit` recommendation, composite score, and dimension breakdown.
3. **Compare & Inspect Dossiers**: Switch between *Side-by-Side Comparison Matrix*, *All Models Detailed Rankings*, and *On-Prem / Edge Sizing Blueprint*. Click any model to open its detailed Architectural Dossier.
4. **Export an ADR**: Click **Generate ADR** in the top header to produce a formatted Markdown Architecture Decision Record and copy it directly to your clipboard.

---

## Owner & Attribution

- **Project Owner / Author**: **Nimerion Nicholas Goddard**
- **Copyright**: © 2026 Nimerion Nicholas Goddard

---

## Contributing

Contributions, benchmark refinements, and model specification updates are welcome:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-improvement`).
3. Commit your changes with clear, descriptive messages.
4. Run `npm run lint` and `npm run build` to verify there are no type or build errors.
5. Open a Pull Request describing the rationale and architectural impact of your changes.

---

## Disclaimers & Legal Notices

### 1. Architectural & Informational Guidance Disclaimer

This application and its scoring weights, model rankings, hardware sizing estimates, compliance tags, and generated Architecture Decision Records (ADRs) are provided **strictly for general informational, educational, and preliminary architectural decision-support purposes**. They do **not** constitute formal legal, regulatory, cybersecurity, procurement, financial, or compliance certification advice. Model capabilities, pricing structures, context limits, licensing terms, and cloud compliance attestations (including ITAR, HIPAA, FedRAMP, SOC 2, GDPR, EU AI Act, and DoD Impact Levels) evolve rapidly. Organizations must independently validate current vendor documentation, conduct formal security reviews, and consult qualified legal and compliance counsel before making production deployment or procurement decisions.

### 2. Third-Party Trademarks & No Vendor Affiliation

All product names, model names, hardware references, logos, and trademarks mentioned in this software—including **Microsoft**, **Microsoft Copilot**, **Microsoft Phi**, **OpenAI**, **ChatGPT**, **GPT-4o**, **Google**, **Google Cloud**, **Vertex AI**, **Gemini**, **Meta**, **Llama**, **Mistral AI**, **Mixtral**, **NVIDIA**, **NVIDIA NIM**, **TensorRT**, **Lenovo ThinkSystem**, **Dell PowerEdge**, **Apple Silicon**, and others—are the property of their respective trademark owners. Mention of any vendor, product, or service is purely for comparative architectural illustration and does **not** imply endorsement, sponsorship, partnership, or affiliation by or with **Nimerion Nicholas Goddard** or any referenced vendor.

### 3. No Warranty & Limitation of Liability

This software is provided **"AS IS"**, without warranty of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, accuracy, completeness, or non-infringement. In no event shall the author or copyright holder (**Nimerion Nicholas Goddard**) be liable for any claim, damages, business interruption, regulatory penalty, cost overrun, or other liability—whether in an action of contract, tort, or otherwise—arising from, out of, or in connection with the software or the use or reliance upon its outputs.

---

## License (Free to Use)

This project is **free and open-source software** licensed under the **MIT License**.

### Plain-English Summary of Your Rights

You are free to:
- **Use** the software for personal, academic, internal enterprise, or commercial purposes at zero cost.
- **Copy and modify** the source code to customize scoring weights, add internal models, or adapt the UI.
- **Distribute, publish, sublicense, and sell** copies or derivative works.

### Conditions & Limitations

- You must retain the original **copyright notice (`Copyright (c) 2026 Nimerion Nicholas Goddard`)** and **MIT License permission notice** in all copies or substantial portions of the software.
- The software carries **no warranty** and **no liability** on the part of the author.

See the full canonical legal text in the [LICENSE](./LICENSE) file.
