         v                                                                               v

+-----------------------------------+ +-----------------------------------+
| Cross-Dataset Synthesizer Agent | | Project Prioritization & |
|(Demographics, HDI, Public Budgets)| | Policy Recommendation Agent |
+-----------------+-----------------+ +-----------------+-----------------+
| |
+---------------------------------------+---------------------------------------+
|
v
+-----------------------------------+
| Impact Assessment & Explainability|
| Executive Agent (Report Gen) |
+-----------------------------------+

````

---

## 2. Agent Catalog & Specifications

### Agent 1: Citizen Intake & Voice Ingestion Agent (`VoiceIntakeAgent`)
* **Role**: Ingests citizen requests submitted via direct voice recordings, audio messages, or WhatsApp/Telegram audio notes.
* **Core Technology**: Google Cloud Speech-to-Text v2 / Gemini 1.5 Multimodal Audio understanding.
* **Capabilities**:
  - Detects spoken dialect/language across BRICS languages (Hindi, Portuguese, Russian, Mandarin, English, Zulu, Arabic, etc.).
  - Transcribes audio into normalized text with high phonetic accuracy for regional infrastructure terminology (e.g., *nullah*, *favela road*, *sub-station*).
  - Extracts emotional urgency and citizen sentiment.
* **Tools**:
  - `transcribe_audio_stream(audio_blob, country_hint)`
  - `extract_urgency_score(transcription)`

---

### Agent 2: Multilingual NLU & Entity Normalization Agent (`NormalizationAgent`)
* **Role**: Cleanses, standardizes, and categorizes multilingual feedback into structured municipal taxonomy.
* **Core Technology**: Gemini 1.5 Flash with Structured JSON Output (`response_schema`).
* **Input Schema**: Raw text transcription or unstructured chat message.
* **Output Schema**:
  ```json
  {
    "category": "WATER_SANITATION | TRANSPORTATION | HEALTHCARE | ENERGY | EDUCATION | TELECOM",
    "subcategory": "string",
    "severity": "CRITICAL | MODERATE | LOW",
    "country_code": "IND | BRA | RUS | CHN | ZAF",
    "location_extracted": {
      "raw_text": "string",
      "district": "string",
      "state_province": "string",
      "geo_coordinates": {"lat": 0.0, "lng": 0.0}
    },
    "impact_summary_en": "string",
    "affected_population_estimate": "number"
  }
````

- **Tools**:
  - `gemini_structured_parse(prompt, schema)`
  - `geocode_entity_resolver(location_string, country_code)`

---

### Agent 3: Multimodal Evidence & Vision Verification Agent (`VisionEvidenceAgent`)

- **Role**: Analyzes citizen-uploaded photos and videos documenting infrastructure degradation (potholes, burst pipes, school damage, transmission failure).
- **Core Technology**: Gemini 1.5 Pro Vision / Vertex AI Vision.
- **Capabilities**:
  - Validates image authenticity and verifies that the visual evidence matches the reported category.
  - Generates structural damage severity scoring (1 to 10 scale).
  - Detects safety hazards (exposed live wires, open drainage, structural collapse risk).
- **Tools**:
  - `analyze_infrastructure_image(image_bytes, claimed_category)`

---

### Agent 4: Geospatial Clustering & Hotspot Detection Agent (`HotspotAgent`)

- **Role**: Aggregates normalized citizen reports within geographic grids using H3 / Geohash spatial clustering.
- **Core Technology**: Python `scikit-learn` (DBSCAN / HDBSCAN) + BigQuery GIS spatial clustering.
- **Capabilities**:
  - Detects rapid spikes in regional complaints (demand anomalies).
  - Correlates spatial density of complaints against known historical infrastructure baselines.
  - Computes spatial centroids for proposed infrastructure intervention hubs.
- **Tools**:
  - `compute_h3_clusters(feedback_records, resolution=8)`
  - `identify_spatial_anomalies(cluster_id, threshold_sigma=2.5)`

---

### Agent 5: Socio-Economic Cross-Dataset Synthesizer (`SocioEconomicSynthesizerAgent`)

- **Role**: Enriches citizen demand clusters with contextual open datasets across BRICS nations.
- **Datasets Integrated**:
  - Demographic Census & Population Density (BRICS Open Data / World Bank)
  - Multidimensional Poverty Index (MPI) / Human Development Index (HDI)
  - Existing Public Capital Expenditure (CapEx) & Ministry pipeline allocations
  - Environmental Vulnerability Indices (Copernicus / IMD weather risk maps)
- **Logic**: A water crisis in an area with high vulnerability and low historical CapEx is weighted significantly higher than minor cosmetic repairs in well-funded zones.
- **Tools**:
  - `query_brics_socioeconomic_db(geo_polygon)`
  - `fetch_planned_capex_projects(district_id)`

---

### Agent 6: Project Prioritization & Policy Recommendation Agent (`PolicyPlannerAgent`)

- **Role**: Synthesizes clustered demand, multimodal severity, and socio-economic context into concrete project recommendations.
- **Core Technology**: Gemini 1.5 Pro with complex Chain-of-Thought (CoT) and system instructions representing a senior public infrastructure economist.
- **Outputs**:
  - Detailed Project Proposal Brief (Objectives, Estimated CapEx/OpEx tier, Target Beneficiary count).
  - Multi-Criteria Decision Analysis (MCDA) score (0–100) calculated as:
    $$ ext{Score} = w_1( ext{Demand Vol}) + w_2( ext{Vulnerability Index}) + w_3( ext{Severity}) + w_4( ext{CapEx Deficit})$$
  - Alignment with Sustainable Development Goals (SDGs) and BRICS Digital Public Goods frameworks.
- **Tools**:
  - `generate_executive_brief(cluster_data, socioeconomic_payload)`
  - `calculate_mcda_score(metrics_dict)`

---

## 3. Communication & Execution Protocol

1. **Intake Flow (Asynchronous)**:
   - Voice/Text/Photo -> FastAPI `/api/v1/feedback/submit`
   - `VoiceIntakeAgent` & `VisionEvidenceAgent` execute concurrently.
   - Outputs pipe into `NormalizationAgent` to produce a unified JSON vector in PostgreSQL/BigQuery.

2. **Synthesis Flow (Batch / On-Demand Agentic Trigger)**:
   - FastAPI `/api/v1/analytics/generate-hotspots` triggers `HotspotAgent`.
   - `SocioEconomicSynthesizerAgent` fetches geospatial demographics.
   - `PolicyPlannerAgent` produces ranked recommendations and downloadable executive PDF dossiers.

---

## 4. Google AI API Configuration & Safety Guardrails

- **Gemini Model Tier**: `gemini-1.5-flash` for high-throughput normalization; `gemini-1.5-pro` for deep reasoning, synthesis, and policy document drafting.
- **Safety Filters**: Thresholds set to block toxicity, hate speech, and spam while allowing citizen grievances depicting real-world structural hazards.
- **Data Privacy (PII Protection)**: All direct citizen identifiers (phone, name, IP) are tokenized and anonymized prior to sending prompts to LLM endpoints.
