export const categories = [
  {
    id: 'coding', icon: '💻', name: 'Code Writing',
    desc: 'Inline completion, agentic coding, refactoring, and scaffold generation. The core dev workflow.',
    pain: 'Core · All levels', painClass: 'pain-core',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'completion', name: 'Inline completion',
        tools: [
          { rank:1, name:'Cursor', emoji:'🖱️', color:'#00c8ff', tagline:'AI-first IDE with the best inline completion experience', price:'$20/mo', free:false, levels:['sde1','sde2','senior'], url:'https://cursor.com',
            when:[ {type:'green', text:'<strong>Daily driver</strong> — if you can switch editors, Cursor is the best all-round AI coding experience'}, {type:'green', text:'<strong>Frontend / full-stack</strong> — outstanding for React, Next.js, TypeScript workflows'}, {type:'amber', text:'<strong>Skip if</strong> you\'re locked into JetBrains or need zero-config'} ] },
          { rank:2, name:'GitHub Copilot', emoji:'🐙', color:'#8957e5', tagline:'Works everywhere — zero setup, every IDE, proven at scale', price:'$10/mo', free:false, levels:['sde1','sde2','senior'], url:'https://github.com/features/copilot',
            when:[ {type:'green', text:'<strong>Works everywhere</strong> — VS Code, JetBrains, Neovim, Xcode. One install, done'}, {type:'green', text:'<strong>Team standard</strong> — enterprise compliance, GitHub PR integration built-in'}, {type:'amber', text:'<strong>Trails Cursor</strong> on agentic tasks, better as pure inline assistant'} ] },
          { rank:3, name:'Windsurf', emoji:'🏄', color:'#06b6d4', tagline:'Codeium\'s IDE — fast, clean, generous free tier', price:'Free / $15', free:true, levels:['sde1','sde2'], url:'https://codeium.com/windsurf',
            when:[ {type:'green', text:'<strong>Budget-conscious</strong> — best free tier for inline completion'}, {type:'green', text:'<strong>Lighter weight</strong> than Cursor, faster cold start on older machines'}, {type:'amber', text:'<strong>Smaller community</strong> and fewer extensions than Cursor'} ] }
        ]
      },
      {
        id: 'agentic', name: 'Agentic / multi-file',
        tools: [
          { rank:1, name:'Claude Code', emoji:'⚡', color:'#00ff87', tagline:'Terminal-based agent — best reasoning across large codebases', price:'$20/mo', free:false, levels:['sde2','senior'], url:'https://claude.ai/code',
            when:[ {type:'green', text:'<strong>Complex features</strong> — implement across many files, run tests, iterate end-to-end'}, {type:'green', text:'<strong>Codebase exploration</strong> — exceptional at understanding legacy systems and tracing bugs'}, {type:'amber', text:'<strong>Terminal tool</strong> — not for quick inline completions, use Cursor for that'} ] },
          { rank:2, name:'Devin', emoji:'🤖', color:'#a78bfa', tagline:'Autonomous engineer — handles full tasks with minimal guidance', price:'Beta/Free', free:true, levels:['sde2','senior'], url:'https://devin.ai',
            when:[ {type:'green', text:'<strong>Hands-off tasks</strong> — research a library, write a script, set up a project'}, {type:'green', text:'<strong>70% bug resolution rate</strong> — finds and fixes issues autonomously'}, {type:'amber', text:'<strong>Still beta</strong> — great for self-contained tasks, not production-critical code yet'} ] },
          { rank:3, name:'Cursor Agent', emoji:'🔁', color:'#f97316', tagline:'Agent mode inside Cursor — best for devs already using Cursor', price:'Included', free:false, levels:['sde2','senior'], url:'https://cursor.com',
            when:[ {type:'green', text:'<strong>Already a Cursor user?</strong> — agent mode is built in, no extra cost or setup'}, {type:'green', text:'<strong>Rapid prototyping</strong> — spin up full features with visual diff feedback'}, {type:'amber', text:'<strong>Context limits</strong> on very large repos; Claude Code handles those better'} ] }
        ]
      },
      {
        id: 'refactoring', name: 'Refactoring',
        tools: [
          { rank:1, name:'Claude Code', emoji:'⚡', color:'#00ff87', tagline:'Best at understanding intent and preserving architecture during refactors', price:'$20/mo', free:false, levels:['sde2','senior'], url:'https://claude.ai/code',
            when:[ {type:'green', text:'<strong>Legacy code</strong> — explain what it does, then rewrite preserving behaviour'}, {type:'green', text:'<strong>Large refactors</strong> spanning many files with architectural awareness'}, {type:'amber', text:'Works best with clear task descriptions; vague prompts get mediocre results'} ] },
          { rank:2, name:'Sourcery', emoji:'🔮', color:'#8b5cf6', tagline:'Automated refactoring suggestions — detects smells inline', price:'$12/mo', free:false, levels:['sde1','sde2'], url:'https://sourcery.ai',
            when:[ {type:'green', text:'<strong>Passive improvement</strong> — suggests refactors as you write, zero extra effort'}, {type:'green', text:'<strong>Custom rules</strong> — encode your team\'s patterns and standards'}, {type:'amber', text:'Limited to Python and some JS/TS. Not a general-purpose tool'} ] }
        ]
      }
    ]
  },
  {
    id: 'review', icon: '🔍', name: 'Code Review',
    desc: 'Automated PR review, quality analysis, and cross-repo impact detection.',
    pain: 'High pain · SDE-2+', painClass: 'pain-high',
    levels: ['sde2','senior'],
    subcats: [
      {
        id: 'pr-review', name: 'Automated PR review',
        tools: [
          { rank:1, name:'CodeRabbit', emoji:'🐇', color:'#f97316', tagline:'Most-deployed AI code reviewer — 1M+ repos, instant feedback', price:'$12/mo', free:false, levels:['sde2','senior'], url:'https://coderabbit.ai',
            when:[ {type:'green', text:'<strong>PR backlogs</strong> — reviews appear as PR comments within seconds of push'}, {type:'green', text:'<strong>Broad language support</strong> — works across all major languages and frameworks'}, {type:'amber', text:'Diff-only analysis; misses cross-repo architectural impacts'} ] },
          { rank:2, name:'Graphite Agent', emoji:'📊', color:'#6366f1', tagline:'Stacked PRs + AI review — 33% more PRs merged at Shopify', price:'Contact', free:false, levels:['senior'], url:'https://graphite.dev',
            when:[ {type:'green', text:'<strong>High-velocity teams</strong> — stacked PRs keep changes small and reviewable'}, {type:'green', text:'<strong>Proven ROI</strong> — Shopify 33% more PRs merged, Asana 7hrs saved per engineer weekly'}, {type:'amber', text:'GitHub-only. Requires full team adoption of stacked workflow'} ] },
          { rank:3, name:'Qodo', emoji:'🧠', color:'#ec4899', tagline:'Enterprise multi-repo analysis — sees how changes break other services', price:'$30/mo', free:true, levels:['senior'], url:'https://qodo.ai',
            when:[ {type:'green', text:'<strong>Microservices</strong> — understands dependency graph across repos, catches integration bugs'}, {type:'green', text:'<strong>Auto-generates tests</strong> during review — improves coverage as part of the flow'}, {type:'amber', text:'Overkill for solo devs. Built for engineering teams of 10+'} ] }
        ]
      },
      {
        id: 'quality', name: 'Code quality',
        tools: [
          { rank:1, name:'Greptile', emoji:'🕷️', color:'#00d4ff', tagline:'Indexes your whole codebase — context-aware review with evidence', price:'$30/mo', free:false, levels:['sde2','senior'], url:'https://greptile.com',
            when:[ {type:'green', text:'<strong>Large codebases</strong> — builds a code graph, traces dependencies across hundreds of files'}, {type:'green', text:'<strong>Shows evidence</strong> — every flagged issue backed by codebase context, not guesses'}, {type:'amber', text:'Requires upfront indexing time. Returns the most value on mature repos'} ] },
          { rank:2, name:'Sourcery', emoji:'🔮', color:'#8b5cf6', tagline:'Inline smell detection with custom team rules', price:'$12/mo', free:false, levels:['sde1','sde2'], url:'https://sourcery.ai',
            when:[ {type:'green', text:'<strong>Passive quality enforcement</strong> — flags issues without interrupting your flow'}, {type:'green', text:'<strong>Define team standards</strong> — encode your conventions as rules once, enforce forever'}, {type:'amber', text:'Python-first. JS/TS support exists but is secondary'} ] }
        ]
      }
    ]
  },
  {
    id: 'testing', icon: '🧪', name: 'Testing & QA',
    desc: 'Unit test generation, E2E automation, and coverage gap analysis.',
    pain: 'Core · All levels', painClass: 'pain-core',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'unit', name: 'Unit test generation',
        tools: [
          { rank:1, name:'Qodo', emoji:'🧠', color:'#ec4899', tagline:'Best unit test generator — understands intent, not just syntax', price:'Free / $30', free:true, url:'https://qodo.ai', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>New features</strong> — generates tests as part of the coding workflow, not as afterthought'}, {type:'green', text:'<strong>Understands edge cases</strong> better than pattern-matching tools'}, {type:'amber', text:'Free tier limited to 75 PRs/month. Power users need paid'} ] },
          { rank:2, name:'GitHub Copilot', emoji:'🐙', color:'#8957e5', tagline:'Fastest test generation for devs already using Copilot', price:'Included', free:false, url:'https://github.com/features/copilot', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Already using Copilot?</strong> — test generation is built in, just describe what to test'}, {type:'green', text:'<strong>Fast for simple cases</strong> — CRUD tests, happy paths, API contracts'}, {type:'amber', text:'Struggles with complex logic and stateful systems — use Qodo for those'} ] },
          { rank:3, name:'DiffBlue Cover', emoji:'☕', color:'#f97316', tagline:'Java-specific — autonomous unit test writing at enterprise scale', price:'Contact', free:false, url:'https://www.diffblue.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Java teams</strong> — writes comprehensive unit tests for Java at a scale no other tool matches'}, {type:'green', text:'<strong>Legacy coverage</strong> — adds tests to existing code with no manual effort'}, {type:'amber', text:'Java only. If you\'re not on Java, use Qodo instead'} ] }
        ]
      },
      {
        id: 'e2e', name: 'E2E automation',
        tools: [
          { rank:1, name:'Meticulous', emoji:'🎭', color:'#00ff87', tagline:'Records user sessions → auto-generates E2E tests', price:'Contact', free:false, url:'https://meticulous.ai', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Frontend-heavy apps</strong> — records real sessions, converts to reproducible E2E tests'}, {type:'green', text:'<strong>No test script writing</strong> — tests appear automatically as users interact with your app'}, {type:'amber', text:'Requires production traffic for best results. Early-stage apps get less value'} ] },
          { rank:2, name:'KaneAI', emoji:'🤖', color:'#a78bfa', tagline:'Natural-language E2E test authoring and maintenance', price:'Contact', free:false, url:'https://kaneai.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Non-technical QA</strong> — write test cases in plain English, AI turns them into scripts'}, {type:'green', text:'<strong>Test maintenance</strong> — auto-heals tests when UI changes break selectors'}, {type:'amber', text:'Still maturing for complex assertions. Good for happy-path coverage'} ] }
        ]
      }
    ]
  },
  {
    id: 'debugging', icon: '🐛', name: 'Debugging',
    desc: 'Error explanation, log analysis, root cause identification across complex systems.',
    pain: 'High pain · All levels', painClass: 'pain-high',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'errors', name: 'Error explanation',
        tools: [
          { rank:1, name:'Claude Code', emoji:'⚡', color:'#00ff87', tagline:'Best at explaining complex errors with full codebase context', price:'$20/mo', free:false, url:'https://claude.ai/code', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Context-aware</strong> — explains errors in the context of your actual codebase, not just the trace'}, {type:'green', text:'<strong>Multi-file debugging</strong> — traces issues across modules and services'}, {type:'amber', text:'Slower for quick one-liner fixes. Use Cursor inline for those'} ] },
          { rank:2, name:'Cursor', emoji:'🖱️', color:'#00c8ff', tagline:'Fastest inline error fix — paste trace, get fix in 3 seconds', price:'$20/mo', free:false, url:'https://cursor.com', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Quick bugs</strong> — paste the error, get a fix, move on. Fastest loop available'}, {type:'green', text:'<strong>Type errors, null refs, import issues</strong> — the bread-and-butter debugging tasks'}, {type:'amber', text:'Limited context window for large cross-file debugging sessions'} ] },
          { rank:3, name:'Pieces', emoji:'🧩', color:'#f97316', tagline:'Local AI assistant — captures context across your tools', price:'Free', free:true, url:'https://pieces.app', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Cross-tool context</strong> — remembers your terminal errors, browser console, editor state'}, {type:'green', text:'<strong>Offline capable</strong> — runs local models, no code leaves your machine'}, {type:'amber', text:'Less powerful reasoning than Claude Code; trade-off is privacy and speed'} ] }
        ]
      },
      {
        id: 'logs', name: 'Log & observability',
        tools: [
          { rank:1, name:'Honeycomb', emoji:'🍯', color:'#f59e0b', tagline:'AI-powered distributed tracing and anomaly detection', price:'Free tier', free:true, url:'https://honeycomb.io', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Microservices</strong> — traces requests across services, AI surfaces root cause in noisy data'}, {type:'green', text:'<strong>High-cardinality events</strong> — handles scale and complexity that Datadog stumbles on'}, {type:'amber', text:'Steep learning curve. Pays off massively for complex systems at scale'} ] },
          { rank:2, name:'Sentry AI', emoji:'🚨', color:'#ef4444', tagline:'Error tracking + AI grouping + fix suggestions', price:'Free / $26', free:true, url:'https://sentry.io', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Error tracking baseline</strong> — every app should have Sentry. The AI grouping and fix suggestions are now excellent'}, {type:'green', text:'<strong>SDE-1 friendly</strong> — intuitive enough for junior devs, powerful enough for seniors'}, {type:'amber', text:'AI features are newer; core error tracking remains the primary value'} ] }
        ]
      }
    ]
  },
  {
    id: 'docs', icon: '📄', name: 'Documentation',
    desc: 'Inline comments, API docs, READMEs, and architecture decision records.',
    pain: 'Underrated · All levels', painClass: 'pain-core',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'inline', name: 'Inline & code comments',
        tools: [
          { rank:1, name:'Mintlify', emoji:'🌿', color:'#00ff87', tagline:'Doc generator that syncs with your codebase automatically', price:'Free / $150', free:true, url:'https://mintlify.com', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>API docs</strong> — generates beautiful, accurate docs from your code that stay in sync'}, {type:'green', text:'<strong>Public-facing docs</strong> — the best OSS and SaaS teams use Mintlify for their docs sites'}, {type:'amber', text:'Better for documentation sites than inline comments. Use Copilot for those'} ] },
          { rank:2, name:'GitHub Copilot', emoji:'🐙', color:'#8957e5', tagline:'Fastest for inline docstrings — write function, it writes the doc', price:'Included', free:false, url:'https://github.com/features/copilot', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Inline docstrings</strong> — type the function name, Copilot fills the JSDoc or docstring'}, {type:'green', text:'<strong>Zero workflow change</strong> — docs appear as you code, no separate tool needed'}, {type:'amber', text:'Accuracy varies on complex functions. Always review generated docs'} ] }
        ]
      },
      {
        id: 'technical', name: 'Technical writing',
        tools: [
          { rank:1, name:'Claude', emoji:'⚡', color:'#ff6b35', tagline:'Best at technical writing — RFCs, ADRs, architecture proposals', price:'$20/mo', free:false, url:'https://claude.ai', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Architecture docs</strong> — explain the system, Claude writes the RFC with trade-offs'}, {type:'green', text:'<strong>ADR writing</strong> — turns your bullet points into well-structured decision records'}, {type:'amber', text:'Use claude.ai directly for docs; not an IDE plugin'} ] },
          { rank:2, name:'Notion AI', emoji:'📔', color:'#ffffff', tagline:'Embedded AI writing in Notion — best for team knowledge bases', price:'$8/mo add-on', free:false, url:'https://notion.so/product/ai', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Team already uses Notion</strong> — AI is embedded in your existing docs workflow'}, {type:'green', text:'<strong>Meeting notes → docs</strong> — transcribe standup, AI turns it into runbook or postmortem'}, {type:'amber', text:'Tied to Notion. If your team uses Confluence, limited value'} ] }
        ]
      }
    ]
  },
  {
    id: 'design', icon: '🏗️', name: 'System Design',
    desc: 'Architecture diagramming, API design, database schema, and trade-off analysis.',
    pain: 'Senior · SDE-2+', painClass: 'pain-high',
    levels: ['sde2','senior'],
    subcats: [
      {
        id: 'diagrams', name: 'Architecture diagrams',
        tools: [
          { rank:1, name:'Eraser.io', emoji:'✏️', color:'#6366f1', tagline:'Describe system → beautiful architecture diagram, instantly', price:'Free / $8', free:true, url:'https://eraser.io', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>System design docs</strong> — describe the architecture in prose, get a professional diagram'}, {type:'green', text:'<strong>ERDs and flowcharts</strong> — full diagramming suite with AI generation'}, {type:'amber', text:'Best for new diagrams. Editing existing diagrams is less fluid'} ] },
          { rank:2, name:'Whimsical AI', emoji:'🎨', color:'#ec4899', tagline:'Flowcharts, wireframes, and mind maps with AI generation', price:'Free / $12', free:true, url:'https://whimsical.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Team collaboration</strong> — real-time whiteboard with AI generation, great for design sessions'}, {type:'green', text:'<strong>Wireframes + diagrams</strong> — unique combo for frontend-heavy system design'}, {type:'amber', text:'Less precise for technical architecture than Eraser; better for product flows'} ] }
        ]
      },
      {
        id: 'api-design', name: 'API design',
        tools: [
          { rank:1, name:'Postman AI', emoji:'📮', color:'#ff6c37', tagline:'AI-assisted API design, testing, and documentation in one place', price:'Free / $14', free:true, url:'https://postman.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>API-first development</strong> — design endpoints, generate mock servers, write tests, document'}, {type:'green', text:'<strong>Team already uses Postman</strong> — AI features are now built in at no extra cost'}, {type:'amber', text:'UI can feel heavy. For pure design, Speakeasy is cleaner'} ] },
          { rank:2, name:'Speakeasy', emoji:'🗣️', color:'#8b5cf6', tagline:'Generate production SDKs from your OpenAPI spec with AI', price:'Free / contact', free:true, url:'https://speakeasy.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>SDK generation</strong> — build, publish, and maintain SDKs across languages from your spec'}, {type:'green', text:'<strong>API polish</strong> — catches spec issues and inconsistencies before clients hit them'}, {type:'amber', text:'Niche use case. Only relevant if you have external API consumers'} ] }
        ]
      }
    ]
  },
  {
    id: 'devops', icon: '⚙️', name: 'DevOps & Deploy',
    desc: 'CI/CD optimisation, infrastructure as code, observability, and incident response.',
    pain: 'High pain · SDE-2+', painClass: 'pain-high',
    levels: ['sde2','senior'],
    subcats: [
      {
        id: 'cicd', name: 'CI/CD',
        tools: [
          { rank:1, name:'Trunk.io', emoji:'🌲', color:'#00ff87', tagline:'Merge queue + flaky test detection + CI optimisation', price:'Free / contact', free:true, url:'https://trunk.io', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Flaky tests</strong> — automatically detects and quarantines tests that fail intermittently'}, {type:'green', text:'<strong>Merge queue</strong> — serialises merges, prevents main branch breakages'}, {type:'amber', text:'Requires some setup investment. Best on teams with 5+ engineers'} ] },
          { rank:2, name:'GitHub Actions AI', emoji:'🐙', color:'#8957e5', tagline:'Copilot-powered workflow generation — describe pipeline, get YAML', price:'Included', free:false, url:'https://github.com/features/actions', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>YAML generation</strong> — describe your CI steps in English, Copilot writes the workflow'}, {type:'green', text:'<strong>Already on GitHub</strong> — no new tool needed, just use Copilot chat'}, {type:'amber', text:'Better for simple pipelines. Complex multi-stage setups still need manual work'} ] }
        ]
      },
      {
        id: 'iac', name: 'Infrastructure as Code',
        tools: [
          { rank:1, name:'Pulumi AI', emoji:'☁️', color:'#8a63d2', tagline:'IaC in real programming languages + AI generation', price:'Free / $50', free:true, url:'https://pulumi.com', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Developer-friendly IaC</strong> — write cloud infra in TypeScript/Python, not YAML/HCL'}, {type:'green', text:'<strong>AI Insights</strong> — AI flags drift, cost anomalies, and security misconfigs'}, {type:'amber', text:'Learning curve if your team knows Terraform. Migration cost is real'} ] },
          { rank:2, name:'Terraform Copilot', emoji:'🔷', color:'#7b42bc', tagline:'AI completion and docs for Terraform/HCL workflows', price:'Included', free:false, url:'https://developer.hashicorp.com/terraform', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Existing Terraform teams</strong> — AI completion for HCL inside your current workflow'}, {type:'green', text:'<strong>Module suggestions</strong> — recommends community modules for common patterns'}, {type:'amber', text:'Still limited to GitHub Copilot integration. Not a standalone tool'} ] }
        ]
      }
    ]
  },
  {
    id: 'security', icon: '🔒', name: 'Security',
    desc: 'SAST scanning, dependency vulnerabilities, secrets detection, and supply chain security.',
    pain: 'Rising · SDE-2+', painClass: 'pain-high',
    levels: ['sde2','senior'],
    subcats: [
      {
        id: 'sast', name: 'SAST & vulnerability',
        tools: [
          { rank:1, name:'Snyk', emoji:'🐍', color:'#00ff87', tagline:'The developer-first security platform — catches CVEs before prod', price:'Free / $25', free:true, url:'https://snyk.io', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Every project</strong> — runs in CI, IDE, and PR review. Catches vulns at every stage'}, {type:'green', text:'<strong>Fix suggestions</strong> — doesn\'t just flag issues, suggests the exact fix'}, {type:'amber', text:'Can generate noise on older codebases. Tune sensitivity before rollout'} ] },
          { rank:2, name:'Semgrep', emoji:'🔎', color:'#0070f3', tagline:'Open-source SAST with custom rule writing', price:'Free / contact', free:true, url:'https://semgrep.dev', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Custom security rules</strong> — write rules for your specific patterns and coding standards'}, {type:'green', text:'<strong>CI-native</strong> — lightweight, fast, easy to add to any pipeline'}, {type:'amber', text:'Requires security knowledge to write good custom rules. Steeper than Snyk'} ] }
        ]
      },
      {
        id: 'secrets', name: 'Secrets detection',
        tools: [
          { rank:1, name:'GitGuardian', emoji:'💂', color:'#e74c3c', tagline:'Real-time secrets detection in every commit and PR', price:'Free for OSS / $29', free:true, url:'https://gitguardian.com', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Every repo</strong> — catches API keys, tokens, credentials before they hit remote'}, {type:'green', text:'<strong>Historical scanning</strong> — scans your full git history for secrets already committed'}, {type:'amber', text:'Some false positives on test fixtures. Maintain an allowlist from day one'} ] },
          { rank:2, name:'Gitleaks', emoji:'🚰', color:'#f97316', tagline:'Open-source CLI secrets scanner — runs locally pre-commit', price:'Free', free:true, url:'https://gitleaks.io', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Pre-commit hook</strong> — catches secrets before they\'re ever committed, locally'}, {type:'green', text:'<strong>Fully free and open-source</strong> — self-host, no external service dependency'}, {type:'amber', text:'Fewer built-in patterns than GitGuardian. Better as a second layer'} ] }
        ]
      }
    ]
  },
  {
    id: 'research', icon: '🔬', name: 'Research & Learning',
    desc: 'Codebase understanding, tech stack comparison, and structured upskilling.',
    pain: 'Core · All levels', painClass: 'pain-core',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'codebase', name: 'Codebase understanding',
        tools: [
          { rank:1, name:'Sourcegraph Cody', emoji:'🦊', color:'#00cbec', tagline:'AI that knows your entire codebase — answers questions about it', price:'Free / $19', free:true, url:'https://sourcegraph.com/cody', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>New team onboarding</strong> — ask "how does auth work here?" and get a real answer'}, {type:'green', text:'<strong>Large OSS repos</strong> — navigate unfamiliar codebases in minutes, not days'}, {type:'amber', text:'Indexing large private repos requires Enterprise plan'} ] },
          { rank:2, name:'Claude Code', emoji:'⚡', color:'#00ff87', tagline:'Conversational codebase exploration with full file access', price:'$20/mo', free:false, url:'https://claude.ai/code', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Deep exploration</strong> — ask complex questions that span architecture, not just files'}, {type:'green', text:'<strong>Explain unfamiliar patterns</strong> — describe what code does and why it\'s structured that way'}, {type:'amber', text:'Session-based; no persistent index. Better for exploration than long-term nav'} ] }
        ]
      },
      {
        id: 'learning', name: 'Learning & comparison',
        tools: [
          { rank:1, name:'Perplexity', emoji:'🔍', color:'#6366f1', tagline:'AI-powered technical search — cited answers, not hallucinations', price:'Free / $20', free:true, url:'https://perplexity.ai', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Technical questions</strong> — replaces Googling docs + Stack Overflow for most questions'}, {type:'green', text:'<strong>Tech comparisons</strong> — "Postgres vs MongoDB for time-series data" with cited sources'}, {type:'amber', text:'Still hallucinates on niche topics. Verify cited sources for critical decisions'} ] },
          { rank:2, name:'Phind', emoji:'🎯', color:'#f97316', tagline:'Developer-focused AI search — trained on coding content', price:'Free / $17', free:true, url:'https://phind.com', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Coding questions</strong> — optimised for programming answers, better code quality than generic AI search'}, {type:'green', text:'<strong>Framework-specific questions</strong> — Next.js, Django, Spring — gets the context right'}, {type:'amber', text:'Less strong on architecture and design questions; better for implementation queries'} ] }
        ]
      }
    ]
  },
  {
    id: 'workflow', icon: '🔄', name: 'Workflow & Productivity',
    desc: 'Ticket writing, meeting notes, commit messages, and async communication tools.',
    pain: 'Underrated · All levels', painClass: 'pain-core',
    levels: ['sde1','sde2','senior'],
    subcats: [
      {
        id: 'tickets', name: 'Ticket & issue writing',
        tools: [
          { rank:1, name:'Linear AI', emoji:'◆', color:'#5e6ad2', tagline:'AI-powered issue writing built into the best PM tool', price:'$8/mo', free:false, url:'https://linear.app', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Already using Linear</strong> — AI writes tickets, breaks epics into issues, suggests acceptance criteria'}, {type:'green', text:'<strong>Most developer-friendly PM tool</strong> — Linear is exceptional; AI makes it more so'}, {type:'amber', text:'If your team uses Jira, Linear\'s AI won\'t help you there'} ] },
          { rank:2, name:'Claude', emoji:'⚡', color:'#ff6b35', tagline:'Best at writing clear, structured technical tickets from bullet points', price:'$20/mo', free:false, url:'https://claude.ai', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Any PM tool</strong> — paste your rough notes, Claude writes the full ticket with acceptance criteria'}, {type:'green', text:'<strong>Bug reports</strong> — describe the issue, Claude structures it with repro steps and expected behaviour'}, {type:'amber', text:'Manual copy-paste to your PM tool. No native integration'} ] }
        ]
      },
      {
        id: 'meetings', name: 'Meeting notes & async',
        tools: [
          { rank:1, name:'Fireflies', emoji:'🦟', color:'#7c3aed', tagline:'Records, transcribes, and summarises meetings — auto-sends notes', price:'Free / $10', free:true, url:'https://fireflies.ai', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Standups and retrospectives</strong> — auto-transcribes, highlights action items, sends summaries'}, {type:'green', text:'<strong>Async-first teams</strong> — catch up on meetings you missed with AI summary'}, {type:'amber', text:'Some devs find auto-recording invasive. Get team consent first'} ] },
          { rank:2, name:'Notion AI', emoji:'📔', color:'#ffffff', tagline:'Meeting notes in your existing Notion workspace — zero migration', price:'$8/mo add-on', free:false, url:'https://notion.so/product/ai', levels:['sde2','senior'],
            when:[ {type:'green', text:'<strong>Team uses Notion</strong> — AI is embedded in your existing workspace, no new tool'}, {type:'green', text:'<strong>Notes → actions</strong> — transforms raw meeting notes into action items, summaries, decisions'}, {type:'amber', text:'Requires Notion already. Fireflies is better if you need recording + transcription'} ] }
        ]
      },
      {
        id: 'commits', name: 'Commit & PR messages',
        tools: [
          { rank:1, name:'CodeStory', emoji:'📖', color:'#00ff87', tagline:'Auto-generates commit messages and PR descriptions from diffs', price:'Free', free:true, url:'https://codestory.ai', levels:['sde1','sde2','senior'],
            when:[ {type:'green', text:'<strong>Every commit</strong> — reads your diff and writes a conventional commit message automatically'}, {type:'green', text:'<strong>PR descriptions</strong> — turns a diff into a well-structured PR body with context'}, {type:'amber', text:'Newer tool, smaller community. Check it still fits your commit conventions'} ] },
          { rank:2, name:'Cursor', emoji:'🖱️', color:'#00c8ff', tagline:'Generates commit messages inline — already in your editor', price:'Included', free:false, url:'https://cursor.com', levels:['sde1','sde2'],
            when:[ {type:'green', text:'<strong>Already using Cursor</strong> — built-in commit message generation, no extra tool needed'}, {type:'green', text:'<strong>Source control tab</strong> — one click to generate a message for your staged changes'}, {type:'amber', text:'Messages are good, not great. CodeStory specialises, Cursor generalises'} ] }
        ]
      }
    ]
  }
];