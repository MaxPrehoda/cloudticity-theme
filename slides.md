---
theme: ./theme
layout: cover
title: AI Strategy Kickoff
fonts:
  sans: Inter
  serif: Inter
  mono: Inter
  provider: google
---

# Platform AI Strategy Update

### Q2 2025

<div v-click class="card" style="margin-top: 3rem; padding: 2rem;">
  <Logo brandName="Cloudticity" tagline="Oxygen AI" size="large" />
</div>


---
layout: mermaid
position: right
size: medium
---

# Ozone AI

<v-click>

**The Challenge**: Building AI features requires juggling different provider APIs and writing vendor-specific code that's hard to maintain and reuse for complex agentic pipelines

</v-click>

<v-click>

**The Remedy**: An LLM framework provides a unified API that abstracts away vendor differences and provides a common tool interface

</v-click>

<v-click>

**Ozone AI (Ozai)** is our Go LLM framework to standardize, track, and build Oxygen AI features and automations

</v-click>

<template #diagram>
```mermaid {theme: 'base', scale: 0.8}
graph TD
    classDef default rx:5,ry:5
    subgraph Applications
        o2[Oxygen]
        pipes[Automations]
    end

    subgraph Ozone AI
        direction TB
        API[Ozone API]
        Core[OzAI Library]
        API --> Core
    end

    subgraph LLM Providers
        direction LR
        P1[OpenAI]
        
        P2[Anthropic]
        P3[Bedrock]
    end

    Applications --> API
    Core --> P1
    Core --> P2
    Core --> P3
```
</template>

---
layout: mermaid
position: right
size: medium
---

# Architecture

<v-clicks>

**Oxygen API**
- Handles persistent storage of Agents and Pipelines
- Sends requests to OzAI 

**OzAI Framework**
- Orchestrates calls to LLM frameworks
- Contains Tool definitions
- Can perform request chaining, batch processing, and embedding generation

</v-clicks>

<template #diagram>
```mermaid {theme: 'base', scale: 0.65}
graph TB
    classDef default rx:5,ry:5
    subgraph sg_api_layer ["Ozone API Layer"]
        direction TB
        API_Endpoints["REST API"]
        API_Orchestration["Request Handling"]
        API_Configs["Agent & Pipeline Configs"]
        RDS["Database"]
        API_Endpoints --> API_Orchestration
        API_Orchestration --> API_Configs
        API_Configs --- RDS
    end
    style sg_api_layer rx:5,ry:5

    subgraph sg_ozai_framework ["Ozai Go Framework"]
        direction LR
        RequestHandler["Request<br/>Handler"]
        Orchestration["Orchestration Engine"]
        Connectors["LLM<br/>Connectors"]
        ToolCatalog[(Tool<br/>Catalog)]

        RequestHandler --> Orchestration
        Orchestration --> Connectors
        Orchestration --> ToolCatalog
    end
    style sg_ozai_framework rx:5,ry:5


    API_Orchestration --> RequestHandler
```
</template>

---
layout: center
---

# Ozone AI: Agents vs. Tools

<v-clicks>

**Tool (Ozone AI)**
- A **Tool** is a function that the AI can execute
- It's defined in the `ozai` library with a name, a schema for its parameters, and a `ToolCallback` function containing the logic

**Agent (Ozone API)**
- An **Agent** is a configurable AI entity with properties you define (e.g. provider, model, and available tools)
- It bundles a specific LLM (e.g., `gpt-4o`), a system prompt, and a list of **Tool IDs** it can use

<div class="text-left">
  <blockquote class="custom-blockquote">
    Agents are models using tools in a loop.
  </blockquote>
  <span class="text-sm text-gray-400 pt-2 pl-8">- Hannah Moran, Applied AI at Anthropic</span>
</div>

</v-clicks>
<br/>

---
layout: center
---

# Pipelines: Automating Complex Workflows

<v-clicks>

- **What is a Pipeline?**
    - A pipeline chains multiple, specialized agents to perform a multi-step task. The output from one agent seamlessly becomes the input for the next
- **How Ozai Implements Them:**
    - **Ozone API**: Defines a pipeline as a persistent, ordered sequence of Agent IDs, making complex workflows easy to configure and manage
    - **Ozai AI**: The core engine that executes the chain, handling the complex orchestration of passing context between LLM calls
- **Ozone AI Capabilities**
     - The Ozai library has extra capabilities like **request chaining**, **batch processing**, and **embedding generation**
    - These are the building blocks for internal automations and can be exposed as **Tools** for agentic use

</v-clicks>
<br/>



<!--
"Building on Agents and Tools, we have **Pipelines**. This feature lets us chain multiple specialized agents together to automate complex, multi-step tasks, where the output of one agent becomes the input for the next."
"We implement this at two levels. At the **Ozone API** level, a pipeline is a simple, persistent configuration: just a named sequence of Agent IDs. This makes it incredibly easy to define and manage complex workflows."
"The heavy lifting is done by the core **Ozai Go Library**, which acts as the execution engine. It orchestrates the entire process, passing context from one agent to the next and handling all the underlying LLM interactions."
"For example, a 'Research and Summarize' pipeline could take a user query, pass it to a 'Research Agent' to find relevant documents, feed those documents to an 'Extraction Agent' to pull out key facts, and finally send those facts to a 'Summarization Agent' to generate a clean report."
"And for our most advanced use cases, developers can always bypass the API and use the **Go library directly**. This provides fine-grained control for custom request chaining, batch processing, or generating embeddings, ensuring we're never limited by the API."
-->



---
layout: center
---

# Agent Pipeline Builder POC

<div v-click class="card" style="margin-top: 2rem; text-align: center; padding: 3rem;">
  <p style="font-size: 1.5rem; color: var(--neutral-dark);">Pipeline Builder Interface</p>
  <p style="font-size: 1rem; opacity: 0.7;">Interactive drag-and-drop agent configuration</p>
</div>

---
layout: two-cols
---

# In Action: The Event Assistant

<v-clicks>

- **Purpose**: Automate analysis and response for cloud infrastructure events using an agentic pipeline.

- **Process**: An agentic pipeline analyzes event data, researches trusted documentation, and constructs a detailed, cited explanation for review.

- **Key Outcome**: Fast, accurate, reference-backed explanations to reduce manual investigation time.

</v-clicks>

::right::

<div v-click class="card" style="margin-top: 1rem;">
  <h4 style="margin-bottom: 1rem;">Event Analysis Dashboard</h4>
  <p style="color: var(--neutral-dark); opacity: 0.8;">Real-time event processing and intelligent response generation</p>
</div>

---
layout: mermaid
position: right
size: large
---

# Assistant Pipeline

<v-clicks>

Planned agentic Event pipeline:

1.  **Analyze & Parse**: `Asset Parser` & `Event Analyzer` process raw data for context
2.  **Research & Retrieve**: `Researcher` & `Librarian` query `Reference DB` for documentation
3.  **Synthesize & Construct**: Agents process info to build detailed, cited explanations
4.  **Review & Finalize**: `Reviewer` checks risks; `Generate Questions` creates follow-ups; `Ticket Preparer` summarizes output

</v-clicks>

<template #diagram>
```mermaid {theme: 'base', scale: 0.45}
graph TD
    classDef default rx:5,ry:5
    Oxygen --> AP[Asset Parser]
    Oxygen --> EA[Event Analyzer]

    subgraph Event Assistant Pipeline
        AP
        EA
        R[Researcher]
        L[Librarian]
        RF[Reference Fetcher]
        RP[Reference Processor]
        RA[Reference Aggregator]
        RC[Reply Constructor]
        Rev[Reviewer]
        GQ[Generate Questions]
        TP[Ticket Preparer]
        ReferenceDB[Reference DB]
        FQ[Follow-up Agent]
        Feedback(Review Feedback)
    end
    

    AP --> EA
    AP --> L

    EA --> R
    EA --> RC

    R --> RF

    RF --> L
    L --> RF
    L -- Queries --> ReferenceDB
    RF --> RP

    RP --> RA

    RA --> RC

    RC --> Rev
    RC --> GQ
    RC --> TP

    Rev --> Feedback
    GQ --> FQ(Follow-up Questions)

    TP --> Oxygen
    Feedback --> Oxygen
    FQ --> Oxygen

    style Oxygen fill:#037d9b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style ReferenceDB fill:#037d9b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5

    style AP fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style EA fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style R fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style RP fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style RA fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style RC fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style Rev fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style GQ fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5
    style FQ fill:#5b788b,stroke:#285c7a,stroke-width:2px,color:#ffffff,rx:5,ry:5

    style L fill:#deac1e,stroke:#c5981b,stroke-width:2px,color:#282a36,rx:5,ry:5
    style RF fill:#deac1e,stroke:#c5981b,stroke-width:2px,color:#282a36,rx:5,ry:5
    style TP fill:#deac1e,stroke:#c5981b,stroke-width:2px,color:#282a36,rx:5,ry:5

    linkStyle 18,19,20 stroke:#deac1e,stroke-width:2px;
```
</template>

---
layout: center
---

# Proposal: AI Center of Excellence

<v-clicks>

### **Mission**: To foster share AI knowledge, and establish best practices across Cloudticity
<br/>

#### **Activities**
- **Biweekly Learning Sessions**: Share new tools, techniques, and research
- **Knowledge Base**: Build and maintain an internal AI and LLM KB
- **Best Practices & Governance**: Ensure AI is developed ethically, securely, and effectively
- **Customer-Driven Innovation**: Use insights from customer AI usage to inform our offerings

</v-clicks>

<!--
"To ensure our AI strategy is successful and sustainable, we are establishing an **AI Center of Excellence**, or CoE."
"The mission of the CoE is to be the central hub for all things AI. It will foster a culture of innovation, facilitate knowledge sharing across teams, and establish the best practices that will govern our work."
"Its core activities will include hosting biweekly learning sessions to keep everyone up-to-date, defining our governance model for the ethical and secure use of AI, and, crucially, gathering insights from our customers to see how they are using AI. This will directly inform our product strategy."
"Ultimately, the CoE will accelerate our adoption of AI and ensure that every project we undertake is not only technologically sound but also responsible and impactful for our business and our customers."
-->


---
layout: center
---

# Model Context Protocol (MCP) Roadmap

<v-clicks>

- **What it is**: A protocol for creating standardized, reusable tools that can be consumed by any of our AI agents.
- **Applications**:
    - **Customer-Facing**: A `Cloud Reference Tool` based on ReferenceDB that provides natural language access to cloud documentation.
    - **Internal**: Tools for searching our internal documentation (`Internal Docs Tool`) and for exploring asset information (`Asset Explorer Tool`).
- **Goal**: To enhance both customer experience and internal efficiency by creating a library of standardized, AI-powered tools.

</v-clicks>

<!--
"The final piece of our strategy I want to touch on is the **Model Context Protocol**, or MCP. This is a protocol we're adopting to standardize how we build tools for our AI agents."
"By creating a common standard, we can build a library of reusable tools that can be easily consumed by any agent or application, both internally and externally."
"For our customers, we're planning a 'Cloud Reference Tool' that will allow them to ask questions about cloud documentation in natural language."
"Internally, we're building tools to make our own teams more efficient, including a conversational search for our internal docs and an 'Asset Explorer' for querying infrastructure data."
"The goal of MCP is to build once and use everywhere, enhancing both customer experience and our own operational efficiency."
-->