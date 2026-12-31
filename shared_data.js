/* Shared Blogframe designer metadata, genuine public reference covers, distinct SVG artboards & QA analyzers.
 * Zero real credentials, zero backend calls — all generation/export actions are clearly labelled simulations.
 */
window.BF_DATA = {
  user: { email: 'designer@scaler.com', role: 'Graphic Designer', credits: 448, creditValueUsd: 0.01 },

  sites: [
    { id: 'scaler_blog', name: 'Scaler Blog', short: 'Blog', color: '#0052CC', bg: '#EBF2FF', url: 'https://www.scaler.com/blog/', note: '615×410 · Career & roadmaps, logo top-left' },
    { id: 'scaler_topics', name: 'Scaler Topics', short: 'Topics', color: '#D9386C', bg: '#FDECF2', url: 'https://www.scaler.com/topics/articles/', note: '868×800 / 1200×1200 · Boxed title & Topics badge' },
    { id: 'varsity', name: 'InterviewBit Varsity', short: 'Varsity', color: '#E85D2A', bg: '#FFF0EB', url: 'https://www.interviewbit.com/varsity/blog/', note: '1010×673 · Art left, title right, orange accent' },
    { id: 'branded', name: 'Scaler Branded', short: 'Branded', color: '#1E40AF', bg: '#E0E7FF', url: 'https://www.scaler.com/', note: '868×801 · Royal blue Scaler posts & reviews' },
    { id: 'applied_roots', name: 'Applied Roots', short: 'Applied Roots', color: '#B45309', bg: '#FEF3C7', url: 'https://www.appliedroots.com/', note: '1010×673 · Charcoal & amber, ACCENT WORD highlight' }
  ],

  coverTypes: [
    {
      id: 'roadmap', code: 'Rm', label: 'Roadmap', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 34, maxSubChars: 42,
      usage: 'Numbered learning path with Scaler logo top-left.',
      titleHint: 'Include "Roadmap 2026" in the headline (don’t repeat in subtitle).',
      subtitleHint: 'Optional supporting line (keep under 42 chars to avoid wrap).',
      refImg: '../assets/scaler_blog_01.jpg',
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Balanced palette & layout picked from topic', colors: ['#0052CC', '#0F172A', '#F1F5F9'], hasChar: true },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh brainstormed visual direction each run', colors: ['#D97706', '#0F172A', '#FEF9C3'], hasChar: true },
        { id: 'v1', name: 'Variant 1 — Cream Hub', desc: 'Circular topic hub on warm cream', colors: ['#D97706', '#0F172A', '#FAF3E3'], hasChar: true },
        { id: 'v2', name: 'Variant 2 — Mint Path', desc: 'Curving 6-step path on soft mint', colors: ['#059669', '#E15B44', '#ECFDF5'], hasChar: true },
        { id: 'v3', name: 'Variant 3 — Lavender Monitor', desc: 'Winding route framed with screen UI', colors: ['#4F46E5', '#0F172A', '#EEF2FF'], hasChar: true },
        { id: 'v4', name: 'Variant 4 — Workshop Coral', desc: 'Structured step cards with coral accent', colors: ['#E11D48', '#1D4ED8', '#F8FAFC'], hasChar: true },
        { id: 'v5', name: 'Variant 5 — Open Road', desc: 'Clean typographic road — no character', colors: ['#2563EB', '#059669', '#F1F5F9'], hasChar: false }
      ],
      poses: ['Thoughtful — hand on chin', 'Confident — arms crossed', 'Pointing at icon', 'Reading tablet']
    },
    {
      id: 'syllabus', code: 'Sy', label: 'Syllabus', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 36, maxSubChars: 0, noSubtitle: true,
      usage: '4-item course outline panel with character. No subtitle.',
      titleHint: 'Pattern: "Subject Syllabus 2026".',
      subtitleHint: 'Leave blank — Syllabus reference covers never use a subtitle.',
      refImg: '../assets/syllabus_cn.jpg',
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Best desk, panel, or book outline layout', colors: ['#0052CC', '#0F172A', '#F0F5FF'], hasChar: true },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh editorial outline framing', colors: ['#D97706', '#0F172A', '#FEF3C7'], hasChar: true },
        { id: 's1', name: 'Syllabus 1 — Cream Desk', desc: 'Desk setup with 4 stacked topic notes', colors: ['#B45309', '#0F172A', '#FAF3E3'], hasChar: true },
        { id: 's2', name: 'Syllabus 2 — Blue Panel', desc: 'Floating 4-row course module panel', colors: ['#2563EB', '#0F172A', '#EFF6FF'], hasChar: true },
        { id: 's3', name: 'Syllabus 3 — Peach Sketch', desc: '2×2 editorial sketch card layout', colors: ['#EA580C', '#0F172A', '#FFF7ED'], hasChar: true },
        { id: 's4', name: 'Syllabus 4 — Open Book', desc: 'Two-page open syllabus spread', colors: ['#0284C7', '#0F172A', '#F0F9FF'], hasChar: true },
        { id: 's5', name: 'Syllabus 5 — Teal Clipboard', desc: 'Checklist clipboard motif', colors: ['#0D9488', '#0F172A', '#F0FDFA'], hasChar: true }
      ],
      poses: ['Writing at desk', 'Typing on laptop', 'Reading book at desk', 'Pointing at panel']
    },
    {
      id: 'vs', code: 'Vs', label: 'Vs (Comparison)', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 34, maxSubChars: 42,
      usage: 'Side-by-side comparison of two tools, roles, or ideas.',
      titleHint: 'Pattern: "A vs B" (e.g. "Docker vs Kubernetes").',
      subtitleHint: 'Optional comparison focus (under 42 chars).',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Clean side-by-side comparison metaphor', colors: ['#2563EB', '#0F172A', '#F8FAFC'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh editorial duel layout', colors: ['#7C3AED', '#0F172A', '#F5F3FF'], hasChar: false },
        { id: 'vs1', name: 'Vs 1 — Side-by-Side Icons', desc: 'Dual cards with bold VS badge', colors: ['#2563EB', '#E11D48', '#F8FAFC'], hasChar: false },
        { id: 'vs2', name: 'Vs 2 — Crossroads Character', desc: 'Figure deciding at split signpost', colors: ['#D97706', '#0F172A', '#FFFBEB'], hasChar: true },
        { id: 'vs3', name: 'Vs 3 — Balance Scale', desc: 'Two options weighed on a beam scale', colors: ['#059669', '#0F172A', '#ECFDF5'], hasChar: false },
        { id: 'vs4', name: 'Vs 4 — Central Side Panels', desc: 'Center figure flanked by dual panels', colors: ['#4F46E5', '#0F172A', '#EEF2FF'], hasChar: true }
      ],
      poses: ['Thoughtful — hand on chin', 'Pointing at icon', 'Confident — arms crossed']
    },
    {
      id: 'fees', code: 'Fe', label: 'Fees (Course Cost)', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 34, maxSubChars: 40,
      usage: 'Course fee, ROI, scholarship, or tuition breakdown.',
      titleHint: 'Include programme name + "Fees 2026".',
      subtitleHint: 'Optional short summary (e.g. "Tuition, EMI & Aid").',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Clear pricing & value layout', colors: ['#059669', '#0F172A', '#ECFDF5'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh visual metaphor for ROI', colors: ['#D97706', '#0F172A', '#FFFBEB'], hasChar: false },
        { id: 'f1', name: 'Fees 1 — Minimal Typography', desc: 'Clean bold pricing type & rupee card', colors: ['#059669', '#0F172A', '#F8FAFC'], hasChar: false },
        { id: 'f2', name: 'Fees 2 — Year Badge + Row', desc: '2026 pill with 3 fee-feature chips', colors: ['#2563EB', '#0F172A', '#EFF6FF'], hasChar: false },
        { id: 'f3', name: 'Fees 3 — Standing Browser', desc: 'Character beside fee breakdown UI', colors: ['#0D9488', '#0F172A', '#F0FDFA'], hasChar: true },
        { id: 'f4', name: 'Fees 4 — Seated + Icons', desc: 'Seated character with cost badges', colors: ['#4F46E5', '#0F172A', '#EEF2FF'], hasChar: true }
      ],
      poses: ['Pointing at panel', 'Reading tablet', 'Confident — arms crossed']
    },
    {
      id: 'opgp', code: 'Op', label: 'OPGP (Online PGP)', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 34, maxSubChars: 40,
      usage: 'Online postgraduate programme posts in warm orange & cream with OPGP mark.',
      titleHint: 'State the OPGP topic clearly.',
      subtitleHint: 'Optional programme tagline.',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Warm OPGP orange editorial scene', colors: ['#EA580C', '#0F172A', '#FFF7ED'], hasChar: true },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh warm-toned scene', colors: ['#C2410C', '#0F172A', '#FFEDD5'], hasChar: true },
        { id: 'o1', name: 'OPGP 1 — Explainer Panels', desc: 'Character with structured info panels', colors: ['#EA580C', '#0F172A', '#FFF7ED'], hasChar: true },
        { id: 'o2', name: 'OPGP 2 — Journey Signpost', desc: 'Career progression signpost scene', colors: ['#C2410C', '#0F172A', '#FEF3C7'], hasChar: true },
        { id: 'o3', name: 'OPGP 3 — Reasons Hub', desc: 'Key benefits orbiting central hub', colors: ['#D97706', '#0F172A', '#FFFBEB'], hasChar: true }
      ],
      poses: ['Confident — arms crossed', 'Pointing at icon', 'Reading tablet']
    },
    {
      id: 'themed', code: 'Th', label: 'Themed Illustration', site: 'scaler_blog', size: '615×410', w: 615, h: 410, credits: 7,
      maxTitleChars: 36, maxSubChars: 40,
      usage: 'Flexible single editorial drawing with title left, 4 visual looks.',
      titleHint: 'Enter blog headline directly.',
      subtitleHint: 'Optional short descriptor.',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Matches look to article tone', colors: ['#0052CC', '#0F172A', '#EBF2FF'], hasChar: false },
        { id: 'th1', name: 'Brand Vector', desc: 'Crisp flat Scaler blues', colors: ['#0052CC', '#0F172A', '#EBF2FF'], hasChar: false },
        { id: 'th2', name: 'Editorial Coral', desc: 'Warm editorial coral linework', colors: ['#E15B44', '#0F172A', '#FFF1EE'], hasChar: false },
        { id: 'th3', name: 'Sketch Notebook', desc: 'Hand-drawn grid-paper sketch feel', colors: ['#334155', '#0F172A', '#FAF8F2'], hasChar: false },
        { id: 'th4', name: 'Minimal Mono', desc: 'High-contrast monochrome editorial', colors: ['#111827', '#0F172A', '#F3F4F6'], hasChar: false }
      ],
      poses: []
    },
    {
      id: 'tech_card', code: 'Tc', label: 'Tech Card', site: 'scaler_topics', size: '868×800', w: 868, h: 800, credits: 7,
      maxTitleChars: 28, maxSubChars: 0, noSubtitle: true,
      usage: 'Scaler Topics card: boxed title + clean visual + Topics badge.',
      titleHint: 'Keep crisp (3–6 words) so it fits boldly inside the title card.',
      subtitleHint: 'Not printed inside Tech Card title box.',
      refImg: '../assets/scaler_topics_13.jpg',
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Accent auto-tuned to technology brand', colors: ['#0284C7', '#0F172A', '#FDF6E9'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh editorial tutorial metaphor', colors: ['#D9386C', '#0F172A', '#FDF2F8'], hasChar: false },
        { id: 'tc1', name: 'Card 1 — Logo Cell', desc: 'Split icon cell + bordered headline', colors: ['#2563EB', '#0F172A', '#FDF6E9'], hasChar: false },
        { id: 'tc2', name: 'Card 2 — Offset Shadow', desc: 'Raised box with solid drop shadow', colors: ['#059669', '#0F172A', '#FDF6E9'], hasChar: false },
        { id: 'tc3', name: 'Card 3 — Card at Bottom', desc: 'Artwork on top, title card below', colors: ['#D97706', '#0F172A', '#FFFBEB'], hasChar: false },
        { id: 'tc4', name: 'Card 4 — Card Only', desc: 'Minimal framed typography focus', colors: ['#7C3AED', '#0F172A', '#F5F3FF'], hasChar: false },
        { id: 'tc5', name: 'Card 5 — Story Headline', desc: 'Bold white headline on Scaler blue', colors: ['#0052CC', '#F5B700', '#0052CC'], hasChar: false }
      ],
      poses: []
    },
    {
      id: 'concept_card', code: 'Cc', label: 'Concept Card', site: 'scaler_topics', size: '1200×1200', w: 1200, h: 1200, credits: 7,
      maxTitleChars: 28, maxSubChars: 48,
      usage: 'Square 1200×1200 diagram explaining one concept on pastel ground.',
      titleHint: 'Concise concept label (e.g. "EDR vs XDR").',
      subtitleHint: 'Optional 1-line explainer (under 48 chars).',
      refImg: '../assets/concept_card_edr_xdr.jpg',
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Calm pastel matching technical domain', colors: ['#0284C7', '#0F172A', '#E0F2FE'], hasChar: false },
        { id: 'sky', name: 'Sky Blue', desc: 'Crisp sky-blue pastel diagram', colors: ['#0284C7', '#0F172A', '#E0F2FE'], hasChar: false },
        { id: 'lav', name: 'Lavender', desc: 'Calm lavender pastel diagram', colors: ['#7C3AED', '#0F172A', '#EDE9FE'], hasChar: false },
        { id: 'blush', name: 'Blush Pink', desc: 'Warm subtle blush canvas', colors: ['#DB2777', '#0F172A', '#FCE7F3'], hasChar: false },
        { id: 'cream', name: 'Cream', desc: 'Soft editorial cream canvas', colors: ['#B45309', '#0F172A', '#FEF3C7'], hasChar: false },
        { id: 'mint', name: 'Mint', desc: 'Fresh soft mint diagram', colors: ['#059669', '#0F172A', '#D1FAE5'], hasChar: false }
      ],
      poses: []
    },
    {
      id: 'varsity_banner', code: 'Vb', label: 'Varsity Banner', site: 'varsity', size: '1010×673', w: 1010, h: 673, credits: 7,
      maxTitleChars: 44, maxSubChars: 65,
      usage: 'Varsity blog header: illustration left, title right, Varsity mark top-right.',
      titleHint: 'Up to 3 crisp lines (max ~44 chars recommended).',
      subtitleHint: 'Keep under 65 chars — prevents mid-parenthesis truncation.',
      refImg: '../assets/varsity_03.jpg',
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Balanced isometric or flat scene', colors: ['#E85D2A', '#0F172A', '#F8FAFC'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh visual storytelling angle', colors: ['#EA580C', '#0F172A', '#FFF7ED'], hasChar: false },
        { id: 'vb1', name: 'Banner 1 — Flat Character', desc: 'Editorial flat character on left', colors: ['#E85D2A', '#0F172A', '#FAFAFA'], hasChar: true },
        { id: 'vb2', name: 'Banner 2 — Isometric Scene', desc: 'Isometric workspace on left', colors: ['#E85D2A', '#0F172A', '#F8F9FB'], hasChar: false },
        { id: 'vb3', name: 'Banner 3 — Object Only', desc: 'Clean focal hero object on left', colors: ['#E85D2A', '#0F172A', '#FFFFFF'], hasChar: false }
      ],
      poses: ['Pointing at panel', 'Thoughtful — hand on chin', 'Reading tablet']
    },
    {
      id: 'branded', code: 'Br', label: 'Branded Content', site: 'branded', size: '868×801', w: 868, h: 801, credits: 7,
      maxTitleChars: 34, maxSubChars: 28,
      usage: 'Scaler’s own posts in royal blue — reviews, fee guides, honest explainers.',
      titleHint: 'Punchy white headline (3–7 words).',
      subtitleHint: 'Optional eyebrow label (yellow pill on Variant 2/3, max 28 chars).',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Bold royal-blue editorial hero', colors: ['#1E40AF', '#FACC15', '#1E3A8A'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh visual focal metaphor', colors: ['#1D4ED8', '#FDE047', '#1D4ED8'], hasChar: false },
        { id: 'b1', name: 'Branded 1 — Headline Only', desc: 'Pure big white headline + icon', colors: ['#1E3A8A', '#FFFFFF', '#1E40AF'], hasChar: false },
        { id: 'b2', name: 'Branded 2 — Yellow Eyebrow', desc: 'Yellow kicker pill above headline', colors: ['#1E40AF', '#FACC15', '#1E3A8A'], hasChar: false },
        { id: 'b3', name: 'Branded 3 — Parenthetical', desc: 'Yellow parenthetical callout tag', colors: ['#1D4ED8', '#FACC15', '#1E3A8A'], hasChar: false }
      ],
      poses: []
    },
    {
      id: 'applied_roots', code: 'Ar', label: 'Applied Roots Banner', site: 'applied_roots', size: '1010×673', w: 1010, h: 673, credits: 7,
      maxTitleChars: 42, maxSubChars: 60,
      usage: 'Dark charcoal & amber header. Add "ACCENT WORD: <word>" in Extra Instructions.',
      titleHint: '2–3 line headline; highlight 1 word with amber ACCENT WORD.',
      subtitleHint: 'Optional concise subtitle (under 60 chars).',
      refImg: null,
      variants: [
        { id: 'auto', name: 'Auto', desc: 'Charcoal & amber editorial framing', colors: ['#F59E0B', '#F9FAFB', '#1C2029'], hasChar: false },
        { id: 'surprise', name: 'Surprise Me', desc: 'Fresh amber-lit composition', colors: ['#FBBF24', '#F9FAFB', '#111827'], hasChar: false },
        { id: 'ar1', name: 'Banner 1 — Flat Character', desc: 'Flat character on charcoal ground', colors: ['#F59E0B', '#F9FAFB', '#1F242D'], hasChar: true },
        { id: 'ar2', name: 'Banner 2 — Isometric Scene', desc: 'Isometric diagram on charcoal', colors: ['#F59E0B', '#F9FAFB', '#181C26'], hasChar: false },
        { id: 'ar3', name: 'Banner 3 — Object Only', desc: 'Amber-lit hero object focus', colors: ['#F59E0B', '#F9FAFB', '#18181B'], hasChar: false }
      ],
      poses: ['Confident — arms crossed', 'Pointing at icon', 'Reading tablet']
    }
  ],

  sectionThemes: [
    { id: 'brand_vector', label: 'Brand Vector', variantId: 'th1', desc: 'Flat navy, Scaler blue & yellow editorial art', colors: ['#0052CC', '#F5B700', '#F4F7FB'] },
    { id: 'editorial_coral', label: 'Editorial Coral', variantId: 'th2', desc: 'Warm coral accents on soft ivory canvas', colors: ['#E15B44', '#0F172A', '#FFF1EE'] },
    { id: 'sketch_notebook', label: 'Sketch Notebook', variantId: 'th3', desc: 'Clean grid-paper technical sketch lines', colors: ['#334155', '#64748B', '#FAF8F2'] },
    { id: 'minimal_mono', label: 'Minimal Mono', variantId: 'th4', desc: 'High-contrast crisp monochrome diagrams', colors: ['#111827', '#6B7280', '#F3F4F6'] },
    { id: 'concept_diagram', label: 'Concept Diagram', variantId: 'th1', desc: 'Labelled icon tiles & connecting arrows', colors: ['#0284C7', '#0F172A', '#E0F2FE'] }
  ],

  sampleSections: [
    { id: 's1', heading: 'The Challenge: Every Ticket Was a Small Investigation', illText: 'Manual Ticket Investigation', summary: 'Agents checked 4–6 dashboards per ticket for logs, history, and billing.', selected: true },
    { id: 's2', heading: 'The Solution: An Agent That Digs, A Human Who Decides', illText: 'Claude AI Agent', summary: 'Agent gathers context & drafts replies while humans approve edge cases.', selected: true },
    { id: 's3', heading: 'Built to Be Trusted: Guardrails & Audit Trails', illText: 'Trust Design Principles', summary: 'Confidence thresholds, citations, read-only access & human sign-off.', selected: true },
    { id: 's4', heading: 'Live in Three Weeks: Rollout Timeline', illText: 'Rapid Project Delivery', summary: 'Shadow mode wk 1, partial rollout wk 2, live triage wk 3.', selected: false },
    { id: 's5', heading: 'The Impact: Faster Replies & Time for Judgment', illText: 'Quantifiable Support Impact', summary: 'Median first response < 1 hr and 50% less manual investigation.', selected: false }
  ],

  myGenerations: [
    {
      id: 'proj-gomarble', blogTitle: 'How GoMarble Automated Support Ticket Triage', site: 'scaler_blog',
      url: 'https://www.scaler.com/blog/how-gomarble-automated-support-ticket-triage-with-claude/',
      updated: 'Dec 31, 2026', creditsUsed: 28, items: [
        { id: 'gm1', title: 'Manual Ticket Investigation', type: 'Section Illustration', variant: 'Brand Vector', date: 'Dec 31, 2026 · 02:39', pngKB: 336, webpKB: 257, size: '1024×768', img: '../assets/sec_01_manual.jpg', prompt: 'Editorial flat scene: support agent reviewing multiple ticket panels at desk.' },
        { id: 'gm2', title: 'Claude AI Agent', type: 'Section Illustration', variant: 'Brand Vector', date: 'Dec 31, 2026 · 02:39', pngKB: 289, webpKB: 221, size: '1024×768', img: '../assets/sec_02_agent.jpg', prompt: 'Human-in-the-loop designer reviewing drafted AI agent reply card.' },
        { id: 'gm3', title: 'Trust Design Principles', type: 'Section Illustration', variant: 'Brand Vector', date: 'Dec 31, 2026 · 02:39', pngKB: 296, webpKB: 220, size: '1024×768', img: '../assets/sec_03_trust.jpg', prompt: 'Structured flowchart showing shield guardrails and approval checkpoints.' },
        { id: 'gm4', title: 'Complete Roadmap (Overview)', type: 'Overview Graph', variant: 'Brand Vector', date: 'Dec 31, 2026 · 02:39', pngKB: 79, webpKB: 50, size: '1024×768', img: '../assets/sec_04_overview.jpg', prompt: '5-node horizontal progress overview combining all article sections.' }
      ]
    },
    {
      id: 'proj-topics', blogTitle: 'Security Guides — Topics Refresh', site: 'scaler_topics',
      url: 'https://www.scaler.com/topics/edr-vs-xdr/',
      updated: 'Dec 31, 2026', creditsUsed: 21, items: [
        { id: 'tp1', title: 'EDR vs XDR', type: 'Concept Card', variant: 'Sky Blue', date: 'Dec 31, 2026 · 02:18', pngKB: 1048, webpKB: 728, size: '1200×1200', img: '../assets/concept_card_edr_xdr.jpg', prompt: 'Square concentric diagram: EDR core inside XDR outer ring (Cloud, Identity, Network, Email).' },
        { id: 'tp2', title: 'API Security & OWASP', type: 'Tech Card', variant: 'Card 1 — Logo Cell', date: 'Dec 29, 2026 · 16:12', pngKB: 214, webpKB: 128, size: '868×800', img: '../assets/scaler_topics_03.jpg', prompt: 'Boxed headline + shield illustration + bottom Scaler Topics badge.' },
        { id: 'tp3', title: 'SIEM vs SOAR', type: 'Tech Card', variant: 'Card 1 — Logo Cell', date: 'Dec 29, 2026 · 15:48', pngKB: 228, webpKB: 134, size: '868×800', img: '../assets/scaler_topics_14.jpg', prompt: 'Shield-to-gear workflow icon on warm cream background.' }
      ]
    },
    {
      id: 'proj-sre', blogTitle: 'SRE & Computer Networks (Roadmaps + Syllabus)', site: 'scaler_blog',
      url: 'https://www.scaler.com/blog/sre-roadmap-how-to-become-a-site-reliability-engineer/',
      updated: 'Dec 31, 2026', creditsUsed: 21, items: [
        { id: 'sr1', title: 'SRE Roadmap 2026', type: 'Roadmap', variant: 'Auto', date: 'Dec 31, 2026 · 02:11', pngKB: 233, webpKB: 172, size: '615×410', img: '../assets/roadmap_sre_gen.jpg', prompt: '6-step SRE path with flat navy/blue icons and pointing character.' },
        { id: 'sr2', title: 'Computer Networks Syllabus 2026', type: 'Syllabus', variant: 'Syllabus 2 — Blue Panel', date: 'Dec 31, 2026 · 02:14', pngKB: 188, webpKB: 138, size: '615×410', img: '../assets/syllabus_cn.jpg', prompt: '4-row floating syllabus outline beside pointing character.' },
        { id: 'sr3', title: 'Vibe Coding for Product Managers', type: 'Varsity Banner', variant: 'Banner 2 — Isometric Scene', date: 'Dec 31, 2026 · 02:26', pngKB: 752, webpKB: 524, size: '1010×673', img: '../assets/varsity_vibe_gen.jpg', prompt: 'Isometric laptop & floating prototype cards left, headline right, Varsity logo top-right.' }
      ]
    }
  ],

  changelog: [
    { id: 'c1', date: '12 Oct 2026', tag: 'New', title: 'Applied Roots banners', bullets: ['New: Applied Roots Banner (1010×673) in charcoal and amber with logo top-right.', 'Type "ACCENT WORD" in the prompt box to highlight one word in amber.', 'Temporary low-res logo file may appear slightly soft until finalized.'] },
    { id: 'c2', date: '10 Sep 2026', tag: 'Updated', title: 'Scaler Topics badge on Tech Cards', bullets: ['Every Tech Card thumbnail now carries the Scaler Topics badge at the bottom.'] },
    { id: 'c3', date: '3 Sep 2026', tag: 'New', title: 'Branded Content, and a smarter Surprise Me', bullets: ['New: Branded Content (868×801) royal-blue thumbnails for Scaler’s own posts.', 'Surprise Me brainstorms several concepts and picks the strongest while sticking to brand style.'] },
    { id: 'c4', date: '25 Aug 2026', tag: 'Fixed', title: 'Bigger Varsity banners', bullets: ['Upgraded from 750×229 strip to 1010×673 matching the live Varsity blog.', 'Fixed duplicate headline in artwork, stray frame, and white box behind logo.'] },
    { id: 'c5', date: '24 Aug 2026', tag: 'New', title: 'Tech Card thumbnails', bullets: ['New: Tech Card (868×800) with bordered title card colored to match the technology.', 'Includes 5 layouts, including Story Headline on Scaler blue.'] },
    { id: 'c6', date: '21 Aug 2026', tag: 'New', title: 'Varsity banners', bullets: ['New: Varsity Banner with illustration left, headline right, and Varsity orange accent.', 'Headline composited post-render for crisp spelling.'] },
    { id: 'c7', date: '11–19 Aug 2026', tag: 'Testing', title: 'Reel Studio upgrades', bullets: ['Still in testing (not in web app yet).', 'Real screenshots, fact-checked scripts, Vox-style default template, and caption fixes.'] },
    { id: 'c8', date: '20–23 Jul 2026', tag: 'Testing', title: 'Reel Studio (testing)', bullets: ['Turns a blog into a 20–30s vertical video with script, voiceover, AI presenter & captions.', 'Added up-front credit estimates across credit-spending buttons.'] },
    { id: 'c9', date: '8 Jul 2026', tag: 'Updated', title: 'Credits', bullets: ['Visible credit balance in header (1 credit = $0.01) and in-app top-up requests.', 'Concept Card themes now show preview thumbnails.'] },
    { id: 'c10', date: '6–7 Jul 2026', tag: 'New', title: 'Concept Cards and animations', bullets: ['New: Concept Card (1200×1200) square pastel diagrams for Scaler Topics.', 'Animate → GIF turns any thumbnail into a looping GIF or WebP.'] },
    { id: 'c11', date: '18 Jun 2026', tag: 'New', title: 'Themed Illustration thumbnails', bullets: ['Four themes: Brand Vector, Editorial Coral, Sketch Notebook, Minimal Mono.'] },
    { id: 'c12', date: '11 Jun 2026', tag: 'New', title: 'Combined overview and light mode', bullets: ['All Sections — Combined Progress Graph overview image in Section Illustrations.', 'Added Sun/Moon Light mode toggle and theme previews.'] },
    { id: 'c13', date: '9 Jun 2026', tag: 'New', title: 'OPGP thumbnails and Concept Diagrams', bullets: ['New: OPGP (Online PGP) thumbnails in warm orange & cream.', 'Concept Diagram style and parallel batching (up to 3 sections at once).'] },
    { id: 'c14', date: '8 Jun 2026', tag: 'New', title: 'Saved generations', bullets: ['My Generations groups work by blog with downloads and delete.', 'Fixed regenerating overwriting prior images.'] },
    { id: 'c15', date: 'Up to 5 Jun 2026', tag: 'Initial', title: 'The first versions', bullets: ['Roadmap, Syllabus, Vs & Fees thumbnails, Section Illustrations, Prompt Review, URL Auto-fill, PNG/WebP downloads, and post-render Scaler logo.'] }
  ],

  bulkStarterRows: [
    { id: 'b01', url: 'https://www.scaler.com/blog/django-roadmap-learn-python-web-development-build-projects/', title: 'Django Roadmap 2026', subtitle: 'Python Web Dev & Projects', site: 'scaler_blog', type: 'roadmap', style: 'Variant 2 — Mint Path', overridden: true, status: 'valid', issue: '' },
    { id: 'b02', url: 'https://www.scaler.com/blog/lld-roadmap-master-low-level-design-concepts-patterns/', title: 'LLD Roadmap 2026', subtitle: 'Patterns & Interview Prep', site: 'scaler_blog', type: 'roadmap', style: 'Auto', overridden: false, status: 'valid', issue: '' },
    { id: 'b03', url: 'https://www.scaler.com/blog/sre-roadmap-how-to-become-a-site-reliability-engineer/', title: 'SRE Roadmap 2026', subtitle: 'Skills, Tools & Automation', site: 'scaler_blog', type: 'roadmap', style: 'Variant 3 — Lavender Monitor', overridden: true, status: 'valid', issue: '' },
    { id: 'b04', url: 'https://www.scaler.com/blog/html-css-roadmap-for-beginners/', title: 'HTML & CSS Roadmap 2026', subtitle: 'Step-by-Step Beginner Guide', site: 'scaler_blog', type: 'roadmap', style: 'Variant 4 — Workshop Coral', overridden: true, status: 'valid', issue: '' },
    { id: 'b05', url: 'https://www.scaler.com/blog/computer-network-syllabus/', title: 'Computer Networks Syllabus 2026', subtitle: '', site: 'scaler_blog', type: 'syllabus', style: 'Syllabus 2 — Blue Panel', overridden: true, status: 'valid', issue: '' },
    { id: 'b06', url: 'https://www.scaler.com/blog/operating-system-syllabus/', title: 'Operating System Syllabus 2026', subtitle: '', site: 'scaler_blog', type: 'syllabus', style: 'Syllabus 4 — Open Book', overridden: true, status: 'valid', issue: '' },
    { id: 'b07', url: 'https://www.scaler.com/topics/what-is-api-security/', title: 'API Security & OWASP', subtitle: '', site: 'scaler_topics', type: 'tech_card', style: 'Card 2 — Offset Shadow', overridden: true, status: 'valid', issue: '' },
    { id: 'b08', url: 'https://www.scaler.com/topics/identity-and-access-management-guide/', title: 'Identity & Access Management', subtitle: '', site: 'scaler_topics', type: 'tech_card', style: 'Card 1 — Logo Cell', overridden: true, status: 'valid', issue: '' },
    { id: 'b09', url: 'https://www.scaler.com/topics/edr-vs-xdr/', title: 'EDR vs XDR Explained', subtitle: 'Key Differences & Tools', site: 'scaler_topics', type: 'concept_card', style: 'Sky Blue', overridden: true, status: 'valid', issue: '' },
    { id: 'b10', url: 'https://www.scaler.com/topics/siem-vs-soar/', title: 'SIEM vs SOAR', subtitle: 'SecOps Tool Comparison', site: 'scaler_topics', type: 'concept_card', style: 'Lavender', overridden: true, status: 'valid', issue: '' },
    { id: 'b11', url: 'https://www.interviewbit.com/varsity/blog/vibe-coding-for-product-managers/', title: 'Vibe Coding for Product Managers', subtitle: 'Build Prototypes Without Engineers (Tools, Workflow, Limits)', site: 'varsity', type: 'varsity_banner', style: 'Banner 2 — Isometric Scene', overridden: true, status: 'valid', issue: '' },
    { id: 'b12', url: 'https://www.interviewbit.com/varsity/blog/ai-901-exam/', title: 'Microsoft AI-901 Azure AI Fundamentals', subtitle: 'Exam Guide & Syllabus', site: 'varsity', type: 'varsity_banner', style: 'Banner 3 — Object Only', overridden: true, status: 'valid', issue: '' },
    { id: 'b13', url: 'https://www.interviewbit.com/varsity/blog/forward-deployed-engineer-job-titles/', title: 'FDE Job Titles to Search', subtitle: '10 Names for the Role', site: 'varsity', type: 'varsity_banner', style: 'Banner 1 — Flat Character', overridden: true, status: 'valid', issue: '' },
    { id: 'b14', url: 'https://www.scaler.com/blog/azure-data-engineer-roadmap/', title: 'Azure Data Engineer Roadmap 2026', subtitle: 'Skills, Certs & Projects', site: 'scaler_blog', type: 'roadmap', style: 'Variant 1 — Cream Hub', overridden: true, status: 'valid', issue: '' },
    { id: 'b15', url: 'htps://www.scaler.com/blog/kubernetes-security-checklist/', title: '', subtitle: '', site: 'scaler_blog', type: 'roadmap', style: 'Auto', overridden: false, status: 'error', issue: 'Invalid URL protocol ("htps://"). Fix to https:// and review slug title.' },
    { id: 'b16', url: 'https://www.scaler.com/blog/sre-roadmap-how-to-become-a-site-reliability-engineer/', title: 'SRE Roadmap 2026', subtitle: 'Duplicate entry', site: 'scaler_blog', type: 'roadmap', style: 'Auto', overridden: false, status: 'duplicate', issue: 'Duplicate of row #03 — skip/remove to avoid paying twice.' },
    { id: 'b17', url: 'https://www.scaler.com/academy/pricing', title: 'Scaler Academy Pricing', subtitle: 'Honest Fee Breakdown', site: 'branded', type: 'branded', style: 'Branded 2 — Yellow Eyebrow', overridden: false, status: 'warning', issue: 'Looks like a product/pricing page, not a blog post. Verify format before running.' },
    { id: 'b18', url: 'https://www.scaler.com/blog/new-draft-agentic-patterns/', title: '', subtitle: '', site: 'scaler_blog', type: 'roadmap', style: 'Auto', overridden: false, status: 'missing_title', issue: 'Auto-fill could not read heading (draft / 404). Enter headline manually.' }
  ],

  savedBatches: [
    { id: 'JOB-204', name: 'December Roadmaps Wave', date: 'Dec 28, 2026', count: 12, approved: 11, failed: 1, credits: 84, sites: ['Scaler Blog'] },
    { id: 'JOB-198', name: 'Topics Security Refresh', date: 'Dec 22, 2026', count: 14, approved: 14, failed: 0, credits: 98, sites: ['Scaler Topics'] },
    { id: 'JOB-191', name: 'Varsity Quantum & Certs', date: 'Dec 17, 2026', count: 8, approved: 8, failed: 0, credits: 56, sites: ['InterviewBit Varsity'] }
  ],

  /* ---------- Crisp Consistent Vector Icon Set (Lucide-style, 1.75px stroke) ---------- */
  icons: {
    sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    layers: '<path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    coins: '<circle cx="9.5" cy="12" r="6"/><path d="M15.5 7.5a6 6 0 010 9M9.5 9.5v5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
    pin: '<path d="M12 17v5"/><path d="M8.5 3h7l-1 6 3 3.5H6.5L9.5 9l-1-6z"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    refresh: '<path d="M20 11a8 8 0 10-2.3 5.7L20 19"/><path d="M20 7v4h-4"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L2.2 18a2 2 0 001.7 3h16.2a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    download: '<path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5"/><path d="M4 19h16"/>',
    upload: '<path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M4 19h16"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUpRight: '<path d="M7 17L17 7M9 7h8v8"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',
    flag: '<path d="M5 3v18M5 4h11l-2 4.5L16 13H5"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    file: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    play: '<path d="M7 5l12 7-12 7V5z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    command: '<path d="M18 3a3 3 0 00-3 3v12a3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3H6a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3V6a3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 003 3h12a3 3 0 003-3 3 3 0 00-3-3z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M21 15l-5-5L5 20"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
    wand: '<path d="M15 4l5 5-11 11H4v-5L15 4z"/><path d="M12.5 6.5l5 5"/>'
  },
  icon(name, size = 15, cls = '') {
    const body = this.icons[name] || '';
    return `<svg class="bf-ico${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  },

  /* ---------- Utilities ---------- */
  esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); },
  hash(s) { let h = 0; for (let i = 0; i < String(s || '').length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); },
  normUrl(u) { return String(u || '').trim().toLowerCase().replace(/^http:\/\//, 'https://').replace(/[?#].*$/, '').replace(/\/+$/, ''); },
  slugToTitle(u) {
    try {
      const seg = String(u || '').split('?')[0].split('/').filter(Boolean).pop() || 'Untitled Cover';
      return seg.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).replace(/\b(Api|Sre|Lld|Hld|Css|Html|Sql|Aws|Ai|Fde|Iam|Opgp)\b/g, m => m.toUpperCase());
    } catch { return 'Untitled Cover'; }
  },
  detectSiteAndType(url) {
    const u = String(url || '').toLowerCase();
    if (u.includes('appliedroots.com')) return { site: 'applied_roots', type: 'applied_roots', style: 'Auto' };
    if (u.includes('interviewbit.com/varsity')) return { site: 'varsity', type: 'varsity_banner', style: 'Auto' };
    if (u.includes('scaler.com/topics')) return { site: 'scaler_topics', type: u.includes('-vs-') ? 'concept_card' : 'tech_card', style: 'Auto' };
    if (u.includes('scaler.com/blog')) {
      if (u.includes('syllabus')) return { site: 'scaler_blog', type: 'syllabus', style: 'Auto' };
      if (u.includes('fees') || u.includes('cost')) return { site: 'scaler_blog', type: 'fees', style: 'Auto' };
      if (u.includes('-vs-')) return { site: 'scaler_blog', type: 'vs', style: 'Auto' };
      if (u.includes('opgp')) return { site: 'scaler_blog', type: 'opgp', style: 'Auto' };
      return { site: 'scaler_blog', type: 'roadmap', style: 'Auto' };
    }
    if (u.includes('scaler.com/')) return { site: 'branded', type: 'branded', style: 'Branded 2 — Yellow Eyebrow' };
    return { site: 'scaler_blog', type: 'roadmap', style: 'Auto' };
  },
  exportPath(row, ext = 'png') {
    const slug = (row.title || row.url || 'cover').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44) || 'cover';
    return `${row.site || 'scaler_blog'}/${slug}/cover.${ext}`;
  },
  resolveVariant(type, opts) {
    let v = null;
    if (opts.variant && opts.variant !== 'Auto') {
      v = type.variants.find(x => x.name === opts.variant || x.id === opts.variant);
    }
    if (!v && opts.variantId && opts.variantId !== 'auto') {
      v = type.variants.find(x => x.id === opts.variantId);
    }
    if (!v) {
      // Deterministic visual variety for Auto (never looks copy-pasted across a batch!)
      const concrete = type.variants.filter(x => x.id !== 'auto' && x.id !== 'surprise');
      if (concrete.length && opts.title) v = concrete[this.hash(opts.title + type.id) % concrete.length];
      else v = concrete[0] || type.variants[0];
    }
    return v;
  },
  analyzeCover(opts) {
    const t = this.coverTypes.find(x => x.id === (opts.typeId || 'roadmap')) || this.coverTypes[0];
    const title = String(opts.title || '').trim();
    const sub = String(opts.subtitle || '').trim();
    const warnings = [];
    if (!title) warnings.push({ lvl: 'err', msg: 'Headline is required' });
    if (t.maxTitleChars && title.length > t.maxTitleChars) warnings.push({ lvl: 'warn', msg: `Long title (${title.length}/${t.maxTitleChars} chars) — check line wraps` });
    if (t.noSubtitle && sub) warnings.push({ lvl: 'warn', msg: `${t.label} covers usually omit subtitles` });
    if (!t.noSubtitle && t.maxSubChars && sub.length > t.maxSubChars) warnings.push({ lvl: 'err', msg: `Subtitle risks truncation (${sub.length}/${t.maxSubChars} chars)` });
    return {
      ok: warnings.length === 0,
      hasErr: warnings.some(w => w.lvl === 'err'),
      warnings,
      titleTruncated: title.length > (t.maxTitleChars || 40) + 12,
      subTruncated: !t.noSubtitle && t.maxSubChars > 0 && sub.length > t.maxSubChars
    };
  },
  wrapLines(text, maxChars, maxLines) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    const lines = []; let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      const keep = lines.slice(0, maxLines);
      keep[maxLines - 1] = keep[maxLines - 1].replace(/[,.]?$/, '') + '…';
      return { lines: keep, clipped: true };
    }
    return { lines, clipped: false };
  },
  miniChar(x, y, accent, scale = 1, pose = '') {
    const raising = /point/i.test(pose), read = /read/i.test(pose), write = /writ|desk/i.test(pose);
    return `<g transform="translate(${x},${y}) scale(${scale})">
      <ellipse cx="0" cy="39" rx="18" ry="4" fill="#0F172A" opacity="0.1"/>
      <rect x="-12" y="4" width="10" height="32" rx="4.5" fill="#1E293B"/>
      <rect x="2" y="4" width="10" height="32" rx="4.5" fill="#334155"/>
      <path d="M-15 35 h11 a2 2 0 0 1 2 2 v2 h-14 v-2 a2 2 0 0 1 1-2z" fill="#0F172A"/>
      <path d="M1 35 h11 a2 2 0 0 1 2 2 v2 h-14 v-2 a2 2 0 0 1 1-2z" fill="#0F172A"/>
      <path d="M-18 6 C-19 -20, -14 -28, 0 -28 C14 -28, 19 -20, 18 6 Z" fill="${accent}"/>
      <path d="M-6 -28 L0 -20 L6 -28 Z" fill="#FFFFFF" opacity="0.88"/>
      <rect x="-4.5" y="-34" width="9" height="8" rx="3" fill="#E8B896"/>
      <circle cx="0" cy="-46" r="12.5" fill="#F0C4A4"/>
      <path d="M-12.5 -47 C-13 -61, 13 -61, 12.5 -47 C9 -53, 1 -55, -8 -51 Z" fill="#1E293B"/>
      <circle cx="-4" cy="-45" r="1.4" fill="#1E293B"/><circle cx="4" cy="-45" r="1.4" fill="#1E293B"/>
      <path d="M-3 -39 Q0 -36.5 3 -39" fill="none" stroke="#8C5840" stroke-width="1.3" stroke-linecap="round"/>
      ${raising
        ? `<path d="M-15 -18 L-37 -32" stroke="${accent}" stroke-width="7.5" stroke-linecap="round"/><circle cx="-39" cy="-34" r="3.6" fill="#F0C4A4"/>`
        : read
        ? `<path d="M-15 -16 L-22 -8" stroke="${accent}" stroke-width="7" stroke-linecap="round"/><rect x="-32" y="-17" width="22" height="16" rx="3" fill="#FFFFFF" stroke="#334155" stroke-width="1.8"/><line x1="-28" y1="-12" x2="-14" y2="-12" stroke="${accent}" stroke-width="1.8"/><line x1="-28" y1="-7" x2="-18" y2="-7" stroke="#CBD5E1" stroke-width="1.6"/>`
        : write
        ? `<path d="M-14 -16 L-26 -6" stroke="${accent}" stroke-width="7" stroke-linecap="round"/><rect x="-36" y="-4" width="22" height="5" rx="2" fill="#FFFFFF" stroke="#475569" stroke-width="1.4"/>`
        : `<path d="M-13 -13 Q0 -5 13 -13" fill="none" stroke="#0F172A" stroke-opacity="0.22" stroke-width="5" stroke-linecap="round"/><path d="M-13 -13 Q0 -5 13 -13" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`}
    </g>`;
  },

  /* ---------- Distinct Illustrated Pose Thumbnails ---------- */
  renderPoseSVG(pose) {
    const p = String(pose || '');
    const prop = /chin|thought/i.test(p)
      ? '<path d="M48 50 L50 38 L45 31" fill="none" stroke="#1E40AF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="30" r="3.5" fill="#F0C4A4"/><circle cx="59" cy="18" r="2.2" fill="#94A3B8"/><circle cx="65" cy="13" r="3.4" fill="#94A3B8" opacity="0.7"/>'
      : /arms crossed|confident/i.test(p)
      ? '<path d="M27 49 C34 55, 46 55, 53 49" fill="none" stroke="#1E3A8A" stroke-width="5.5" stroke-linecap="round"/><path d="M29 49 L41 53 L51 49" fill="none" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>'
      : /point/i.test(p)
      ? '<path d="M51 47 L67 31" stroke="#1E40AF" stroke-width="5.5" stroke-linecap="round"/><circle cx="69" cy="29" r="3.5" fill="#F0C4A4"/><rect x="57" y="13" width="14" height="10" rx="2.5" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>'
      : /writing|desk/i.test(p)
      ? '<rect x="12" y="57" width="56" height="5" rx="2" fill="#CBD5E1"/><rect x="27" y="46" width="26" height="11" rx="2" fill="#FFFFFF" stroke="#64748B" stroke-width="1.4"/><line x1="31" y1="50" x2="49" y2="50" stroke="#94A3B8" stroke-width="1.5"/><path d="M53 41 L43 51" stroke="#D94E22" stroke-width="2.6" stroke-linecap="round"/>'
      : /laptop|typing/i.test(p)
      ? '<rect x="12" y="58" width="56" height="4.5" rx="2" fill="#94A3B8"/><rect x="24" y="41" width="32" height="17" rx="3" fill="#1E293B"/><rect x="27" y="44" width="26" height="11" rx="1.5" fill="#BFDBFE"/><rect x="30" y="47" width="14" height="2" rx="1" fill="#1D4ED8"/>'
      : '<rect x="22" y="38" width="36" height="22" rx="3.5" fill="#FFFFFF" stroke="#475569" stroke-width="1.6"/><line x1="40" y1="39" x2="40" y2="59" stroke="#CBD5E1" stroke-width="1.5"/><line x1="27" y1="45" x2="36" y2="45" stroke="#2563EB" stroke-width="1.8"/><line x1="44" y1="45" x2="53" y2="45" stroke="#94A3B8" stroke-width="1.6"/><line x1="44" y1="50" x2="52" y2="50" stroke="#CBD5E1" stroke-width="1.5"/>';
    return `<svg viewBox="0 0 80 72" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="80" height="72" rx="8" fill="#F1F5F9"/>
      <ellipse cx="40" cy="64" rx="20" ry="3.5" fill="#CBD5E1" opacity="0.65"/>
      <path d="M25 63 C25 43, 30 38, 40 38 C50 38, 55 43, 55 63 Z" fill="#2563EB"/>
      <path d="M35 38 L40 44 L45 38 Z" fill="#FFFFFF" opacity="0.9"/>
      <rect x="36.5" y="33" width="7" height="6" rx="2" fill="#E8B896"/>
      <circle cx="40" cy="24" r="9.5" fill="#F0C4A4"/>
      <path d="M30.5 23 C30 12, 50 12, 49.5 23 C46 18, 39 17, 33 20 Z" fill="#1E293B"/>
      <circle cx="37" cy="24.5" r="1.1" fill="#1E293B"/><circle cx="43" cy="24.5" r="1.1" fill="#1E293B"/>
      ${prop}
    </svg>`;
  },

  /* ---------- Visual Section Illustration Theme Previews ---------- */
  renderThemeSVG(themeId) {
    const th = this.sectionThemes.find(x => x.id === themeId || x.label === themeId) || this.sectionThemes[0];
    const [a, b, bg] = th.colors;
    const isGrid = themeId === 'sketch_notebook';
    return `<svg viewBox="0 0 180 68" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="180" height="68" fill="${bg}"/>
      ${isGrid ? '<path d="M0 17h180M0 34h180M0 51h180M30 0v68M60 0v68M90 0v68M120 0v68M150 0v68" stroke="#CBD5E1" stroke-width="0.6"/>' : ''}
      ${themeId === 'concept_diagram'
        ? `<rect x="14" y="16" width="38" height="36" rx="7" fill="#fff" stroke="${a}" stroke-width="2"/><path d="M56 34h14" stroke="${a}" stroke-width="2"/><rect x="72" y="16" width="38" height="36" rx="7" fill="${a}"/><path d="M114 34h14" stroke="${a}" stroke-width="2"/><rect x="130" y="16" width="36" height="36" rx="7" fill="#fff" stroke="${b}" stroke-width="2"/>`
        : `<circle cx="48" cy="36" r="20" fill="${a}" opacity="0.2"/><rect x="34" y="22" width="28" height="28" rx="6" fill="${a}"/>
           <rect x="82" y="20" width="76" height="10" rx="4" fill="${b}" opacity="0.85"/><rect x="82" y="36" width="58" height="7" rx="3" fill="${a}" opacity="0.7"/><rect x="82" y="48" width="40" height="6" rx="3" fill="#94A3B8"/>`}
    </svg>`;
  },

  /* ---------- 11 Distinct Artboard Builders (Zero UI Chrome Inside!) ---------- */
  renderCoverSVG(opts) {
    const type = this.coverTypes.find(t => t.id === (opts.typeId || 'roadmap')) || this.coverTypes[0];
    const v = this.resolveVariant(type, opts);
    const [accent, ink, bg] = v.colors;
    const W = type.w, H = type.h;
    const esc = this.esc;
    const rawTitle = String(opts.title || type.label).trim() || type.label;
    const rawSub = type.noSubtitle ? '' : String(opts.subtitle || '').trim();
    const guides = opts.guides ? `<g opacity="0.65" pointer-events="none">
      <rect x="${Math.round(W*0.05)}" y="${Math.round(H*0.06)}" width="${Math.round(W*0.9)}" height="${Math.round(H*0.88)}" fill="none" stroke="#EF4444" stroke-width="${Math.max(1.5,W/400)}" stroke-dasharray="6 4"/>
      <rect x="${Math.round(W*0.04)}" y="${Math.round(H*0.04)}" width="${Math.round(W*0.24)}" height="${Math.round(H*0.11)}" fill="rgba(59,130,246,0.14)" stroke="#2563EB" stroke-width="1.5"/>
    </g>` : '';

    // 1. TECH CARD (868x800)
    if (type.id === 'tech_card') {
      const isStory = v.id === 'tc5';
      const tw = this.wrapLines(rawTitle, 18, 2);
      if (isStory) {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
          <defs><clipPath id="tcs"><rect width="${W}" height="${H}"/></clipPath></defs>
          <g clip-path="url(#tcs)"><rect width="${W}" height="${H}" fill="#0052CC"/><circle cx="${W-90}" cy="110" r="220" fill="#1D4ED8" opacity="0.45"/>
          <rect x="64" y="96" width="128" height="10" rx="5" fill="#F5B700"/>
          ${tw.lines.map((l,i)=>`<text x="64" y="${210+i*78}" font-family="Inter,sans-serif" font-size="64" font-weight="800" fill="#FFFFFF">${esc(l)}</text>`).join('')}
          <rect x="160" y="420" width="548" height="230" rx="26" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.28)" stroke-width="3"/>
          <circle cx="434" cy="535" r="58" fill="#F5B700"/><path d="M408 535l18 18 34-36" fill="none" stroke="#0052CC" stroke-width="10" stroke-linecap="round"/>
          <text x="${W/2}" y="${H-52}" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="800" fill="#FFFFFF">SCALER <tspan fill="#FDE047" font-style="italic">Topics</tspan></text>${guides}</g></svg>`;
      }
      const isBottom = v.id === 'tc3', isShadow = v.id === 'tc2', isLogoCell = v.id === 'tc1' || v.id === 'auto';
      const boxY = isBottom ? 515 : 58;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
        <rect width="${W}" height="${H}" fill="${bg}"/>
        ${isShadow ? `<rect x="64" y="${boxY+12}" width="${W-116}" height="156" rx="10" fill="${accent}"/>` : ''}
        <rect x="52" y="${boxY}" width="${W-104}" height="156" rx="10" fill="#FFFFFF" stroke="${accent}" stroke-width="5"/>
        ${isLogoCell ? `<line x1="184" y1="${boxY}" x2="184" y2="${boxY+156}" stroke="${accent}" stroke-width="4"/><circle cx="118" cy="${boxY+78}" r="34" fill="${accent}" opacity="0.16"/><rect x="102" y="${boxY+62}" width="32" height="32" rx="7" fill="${accent}"/>` : ''}
        ${tw.lines.map((l,i)=>`<text x="${isLogoCell?212:W/2}" text-anchor="${isLogoCell?'start':'middle'}" y="${boxY+(tw.lines.length===1?92:68+i*48)}" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="${tw.lines.length===1?42:35}" font-weight="800" fill="#0F172A">${esc(l)}</text>`).join('')}
        ${v.id !== 'tc4' ? `<g transform="translate(${W/2},${isBottom?300:465})">
          <rect x="-155" y="-120" width="310" height="215" rx="24" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>
          <rect x="-118" y="-82" width="124" height="20" rx="6" fill="${accent}"/>
          <rect x="-118" y="-44" width="236" height="14" rx="5" fill="#CBD5E1"/>
          <rect x="-118" y="-14" width="184" height="14" rx="5" fill="#E2E8F0"/>
          <circle cx="88" cy="36" r="38" fill="${accent}" opacity="0.18"/><path d="M72 36l11 11 22-22" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        </g>` : `<rect x="190" y="310" width="488" height="280" rx="24" fill="${accent}" opacity="0.1"/>`}
        <text x="${W/2}" y="${H-44}" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="800" fill="#0F172A">SCALER <tspan fill="#D9386C" font-style="italic">Topics</tspan></text>${guides}</svg>`;
    }

    // 2. CONCEPT CARD (1200x1200)
    if (type.id === 'concept_card') {
      const tw = this.wrapLines(rawTitle, 18, 2);
      const sw = rawSub ? this.wrapLines(rawSub, 34, 1).lines[0] : '';
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
        <rect width="${W}" height="${H}" fill="${bg}"/>
        ${tw.lines.map((l,i)=>`<text x="${W/2}" y="${138+i*76}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${tw.lines.length===1?72:62}" font-weight="800" fill="${i===1?accent:ink}">${esc(l)}</text>`).join('')}
        ${sw?`<text x="${W/2}" y="${164+tw.lines.length*72}" text-anchor="middle" font-family="Inter,sans-serif" font-size="34" fill="#475569">${esc(sw)}</text>`:''}
        <circle cx="600" cy="670" r="320" fill="#FFFFFF" stroke="${accent}" stroke-width="8"/>
        <circle cx="600" cy="670" r="165" fill="${bg}" stroke="${ink}" stroke-width="6"/>
        <rect x="520" y="610" width="160" height="120" rx="22" fill="${accent}"/>
        <circle cx="385" cy="520" r="44" fill="#fff" stroke="${accent}" stroke-width="5"/><circle cx="815" cy="520" r="44" fill="#fff" stroke="${accent}" stroke-width="5"/>
        <circle cx="385" cy="820" r="44" fill="#fff" stroke="${accent}" stroke-width="5"/><circle cx="815" cy="820" r="44" fill="#fff" stroke="${accent}" stroke-width="5"/>
        <text x="${W/2}" y="${H-80}" text-anchor="middle" font-family="Inter,sans-serif" font-size="38" font-weight="800" fill="${ink}">SCALER <tspan fill="#D9386C" font-style="italic">Topics</tspan></text>${guides}</svg>`;
    }

    // 3. VARSITY BANNER & APPLIED ROOTS (1010x673) — real ACCENT WORD highlight!
    if (type.id === 'varsity_banner' || type.id === 'applied_roots') {
      const dark = type.id === 'applied_roots';
      const txt = dark ? '#F8FAFC' : '#0F172A', subC = dark ? '#CBD5E1' : '#64748B';
      const brand = dark ? 'APPLIED ROOTS' : 'Varsity';
      const accMatch = String(opts.notes || '').match(/accent\s*word\s*[:\-]?\s*([A-Za-z0-9]+)/i);
      const accWord = accMatch ? accMatch[1].toLowerCase() : '';
      const tw = this.wrapLines(rawTitle, 18, 3);
      const sw = rawSub ? this.wrapLines(rawSub, 34, 2) : { lines: [] };
      const isFlat = v.id === 'vb1' || v.id === 'ar1', isObj = v.id === 'vb3' || v.id === 'ar3';
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
        <rect width="${W}" height="${H}" fill="${bg}"/>
        ${isFlat ? this.miniChar(220, 410, accent, 3.1, opts.pose) : isObj
          ? `<g transform="translate(115,180)"><circle cx="120" cy="145" r="128" fill="${accent}" opacity="0.18"/><rect x="35" y="65" width="170" height="160" rx="26" fill="${dark?'#2B3242':'#FFFFFF'}" stroke="${accent}" stroke-width="6"/><path d="M85 145l24 24 46-48" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/></g>`
          : `<g transform="translate(76,165)"><polygon points="155,0 310,82 155,164 0,82" fill="${dark?'#2B3242':'#E2E8F0'}" stroke="${accent}" stroke-width="3"/><polygon points="0,82 155,164 155,335 0,253" fill="${dark?'#222836':'#CBD5E1'}"/><polygon points="310,82 155,164 155,335 310,253" fill="${dark?'#181C26':'#E5E7EB'}"/><rect x="86" y="130" width="138" height="90" rx="12" fill="${accent}"/><rect x="110" y="154" width="90" height="10" rx="4" fill="#fff" opacity="0.9"/><rect x="110" y="176" width="60" height="10" rx="4" fill="#fff" opacity="0.6"/></g>`}
        <text x="${W-52}" y="74" text-anchor="end" font-family="Inter,sans-serif" font-size="26" font-weight="800" fill="${txt}"><tspan fill="${accent}">▼ </tspan>${brand}</text>
        ${tw.lines.map((l,i)=>{
          const styled = dark && accWord ? l.split(' ').map(wd => wd.toLowerCase().replace(/[^a-z0-9]/g,'')===accWord ? `<tspan fill="${accent}">${esc(wd)}</tspan>` : esc(wd)).join(' ') : esc(l);
          return `<text x="458" y="${238+i*62}" font-family="Inter,sans-serif" font-size="50" font-weight="800" fill="${txt}">${styled}</text>`;
        }).join('')}
        ${sw.lines.map((l,i)=>`<text x="458" y="${252+tw.lines.length*62+i*30}" font-family="Inter,sans-serif" font-size="22" fill="${subC}">${esc(l)}</text>`).join('')}
        <rect x="458" y="${276+tw.lines.length*62+sw.lines.length*30}" width="110" height="6" rx="3" fill="${accent}"/>${guides}</svg>`;
    }

    // 4. BRANDED CONTENT (868x801)
    if (type.id === 'branded') {
      const tw = this.wrapLines(rawTitle, 14, 3);
      const eb = rawSub ? this.wrapLines(rawSub, 24, 1).lines[0].toUpperCase() : 'SCALER INSIGHT';
      const pillW = Math.min(720, Math.max(210, eb.length * 14 + 44));
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
        <defs><clipPath id="brClip"><rect width="${W}" height="${H}"/></clipPath></defs>
        <g clip-path="url(#brClip)"><rect width="${W}" height="${H}" fill="#1E3A8A"/><circle cx="${W-80}" cy="120" r="280" fill="#2563EB" opacity="0.35"/>
        <circle cx="120" cy="${H-80}" r="180" fill="#1D4ED8" opacity="0.35"/>
        <text x="64" y="88" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">SCALER <tspan fill="#FACC15">■</tspan></text>
        ${v.id !== 'b1' ? `<rect x="64" y="138" width="${pillW}" height="46" rx="8" fill="#FACC15"/><text x="86" y="168" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="20" font-weight="800" fill="#0F172A" letter-spacing="0.5">${esc(eb)}</text>` : ''}
        ${tw.lines.map((l,i)=>`<text x="64" y="${(v.id==='b1'?220:268)+i*76}" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="62" font-weight="800" fill="#FFFFFF">${esc(l)}</text>`).join('')}
        <g transform="translate(${W-310},492)"><rect width="246" height="224" rx="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/><rect x="34" y="42" width="178" height="16" rx="8" fill="rgba(255,255,255,0.24)"/><rect x="34" y="72" width="124" height="12" rx="6" fill="rgba(255,255,255,0.18)"/><circle cx="123" cy="148" r="46" fill="#FACC15"/><path d="M104 148l14 14 25-28" fill="none" stroke="#1E3A8A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>${guides}</g></svg>`;
    }

    // 5. SCALER BLOG FAMILY (615x410) — Distinct artboard per type & variant!
    const brandMark = type.id === 'opgp'
      ? `<rect x="30" y="24" width="66" height="24" rx="6" fill="#EA580C"/><text x="63" y="40" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#FFFFFF">OPGP</text>`
      : `<text x="30" y="44" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#0F172A">SCALER <tspan fill="${accent}">■</tspan></text>`;
    const tw = this.wrapLines(rawTitle, 14, 3);
    const sw = rawSub ? this.wrapLines(rawSub, 26, 2) : { lines: [] };
    const titleBlock = `${tw.lines.map((l,i)=>`<text x="30" y="${142+i*42}" font-family="Inter,sans-serif" font-size="34" font-weight="800" fill="${ink}">${esc(l)}</text>`).join('')}
      ${sw.lines.map((l,i)=>`<text x="30" y="${158+tw.lines.length*42+i*19}" font-family="Inter,sans-serif" font-size="14" fill="#475569">${esc(l)}</text>`).join('')}
      <rect x="30" y="${168+tw.lines.length*42+sw.lines.length*19}" width="54" height="5" rx="2.5" fill="${accent}"/>`;

    let art = '';
    if (type.id === 'roadmap') {
      if (v.id === 'v1') { // Cream Hub radial
        const pts = [[438,98],[535,148],[535,260],[438,312],[344,260],[344,148]];
        art = `<circle cx="438" cy="205" r="106" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 5"/>
               <circle cx="438" cy="205" r="42" fill="#FFFFFF" stroke="${accent}" stroke-width="4"/><text x="438" y="210" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="${ink}">HUB</text>
               ${pts.map(([px,py],i)=>`<circle cx="${px}" cy="${py}" r="18" fill="#fff" stroke="${accent}" stroke-width="2.5"/><text x="${px}" y="${py+4}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="800" fill="${ink}">0${i+1}</text>`).join('')}
               ${this.miniChar(554, 336, accent, 0.9, opts.pose)}`;
      } else if (v.id === 'v3') { // Lavender Monitor
        art = `<rect x="328" y="92" width="246" height="175" rx="14" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5"/>
               <rect x="342" y="106" width="218" height="22" rx="5" fill="${bg}"/>
               ${[0,1,2,3,4,5].map(i=>`<rect x="${346+(i%3)*72}" y="${142+Math.floor(i/3)*56}" width="64" height="44" rx="7" fill="${bg}" stroke="${accent}" stroke-width="1.5"/><text x="${378+(i%3)*72}" y="${169+Math.floor(i/3)*56}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="${accent}">0${i+1}</text>`).join('')}
               <rect x="424" y="268" width="54" height="16" fill="#CBD5E1"/><rect x="394" y="284" width="114" height="8" rx="4" fill="#94A3B8"/>`;
      } else if (v.id === 'v4') { // Workshop Coral step cards
        art = [0,1,2,3,4,5].map(i=>{const cx=334+(i%2)*122,cy=88+Math.floor(i/2)*90;return `<rect x="${cx}" y="${cy}" width="110" height="74" rx="10" fill="#FFFFFF" stroke="${accent}" stroke-width="2"/><circle cx="${cx+22}" cy="${cy+22}" r="11" fill="${accent}"/><text x="${cx+22}" y="${cy+26}" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="800" fill="#fff">${i+1}</text><rect x="${cx+14}" y="${cy+46}" width="76" height="8" rx="4" fill="#CBD5E1"/>`}).join('');
      } else { // Mint Path / Open Road / Auto — circles EXACTLY on curve!
        const pts = [[338,342],[378,284],[432,256],[468,198],[518,154],[560,96]];
        art = `<path d="M338 342 L378 284 L432 256 L468 198 L518 154 L560 96" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>
               <path d="M338 342 L378 284 L432 256 L468 198 L518 154 L560 96" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 5"/>
               ${pts.map(([px,py],i)=>`<circle cx="${px}" cy="${py}" r="17" fill="#fff" stroke="${accent}" stroke-width="3"/><text x="${px}" y="${py+4}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="800" fill="${ink}">0${i+1}</text>`).join('')}
               ${v.hasChar ? this.miniChar(546, 330, accent, 1.0, opts.pose) : ''}`;
      }
    } else if (type.id === 'syllabus') {
      if (v.id === 's4') { // Open book
        art = `<rect x="330" y="106" width="120" height="190" rx="8" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="450" y="106" width="120" height="190" rx="8" fill="#fff" stroke="${accent}" stroke-width="3"/>
               ${[0,1].map(i=>`<rect x="348" y="${140+i*62}" width="84" height="10" rx="4" fill="${accent}"/><rect x="348" y="${158+i*62}" width="62" height="7" rx="3" fill="#CBD5E1"/><rect x="468" y="${140+i*62}" width="84" height="10" rx="4" fill="${accent}"/><rect x="468" y="${158+i*62}" width="62" height="7" rx="3" fill="#CBD5E1"/>`).join('')}`;
      } else if (v.id === 's3') { // Peach 2x2 sketch
        art = [0,1,2,3].map(i=>{const cx=334+(i%2)*126,cy=108+Math.floor(i/2)*112;return `<rect x="${cx}" y="${cy}" width="112" height="96" rx="10" fill="#fff" stroke="${accent}" stroke-width="2.5"/><text x="${cx+14}" y="${cy+26}" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="${accent}">0${i+1}</text><rect x="${cx+14}" y="${cy+46}" width="82" height="9" rx="4" fill="#CBD5E1"/><rect x="${cx+14}" y="${cy+64}" width="56" height="8" rx="4" fill="#E2E8F0"/>`}).join('');
      } else { // Blue panel / Cream desk / Clipboard
        art = `<rect x="328" y="88" width="204" height="236" rx="14" fill="#fff" stroke="${accent}" stroke-width="3"/>
               ${v.id==='s5'?`<rect x="394" y="74" width="72" height="24" rx="6" fill="${accent}"/>`:''}
               ${[0,1,2,3].map(i=>`<rect x="346" y="${112+i*50}" width="28" height="28" rx="7" fill="${accent}" opacity="0.16"/><rect x="354" y="${120+i*50}" width="12" height="12" rx="3" fill="${accent}"/><rect x="386" y="${116+i*50}" width="122" height="9" rx="4" fill="${ink}" opacity="0.75"/><rect x="386" y="${131+i*50}" width="88" height="6" rx="3" fill="#CBD5E1"/>`).join('')}
               ${this.miniChar(558, 326, accent, 0.95, opts.pose)}`;
      }
    } else if (type.id === 'vs') {
      art = v.id === 'vs3'
        ? `<line x1="450" y1="110" x2="450" y2="305" stroke="${ink}" stroke-width="6"/><rect x="398" y="302" width="104" height="12" rx="6" fill="${ink}"/><line x1="348" y1="150" x2="552" y2="128" stroke="${accent}" stroke-width="6"/><rect x="318" y="182" width="66" height="46" rx="8" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="518" y="160" width="66" height="46" rx="8" fill="#fff" stroke="${ink}" stroke-width="3"/>`
        : `<rect x="318" y="114" width="114" height="184" rx="14" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="468" y="114" width="114" height="184" rx="14" fill="#fff" stroke="${ink}" stroke-width="3"/><circle cx="450" cy="206" r="24" fill="${accent}"/><text x="450" y="212" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#fff">VS</text>${v.hasChar?this.miniChar(450,336,accent,0.85,opts.pose):''}`;
    } else if (type.id === 'fees') {
      art = `<rect x="330" y="102" width="224" height="206" rx="16" fill="#fff" stroke="${accent}" stroke-width="3"/>
             <circle cx="442" cy="162" r="32" fill="${accent}" opacity="0.16"/><text x="442" y="174" text-anchor="middle" font-family="Inter,sans-serif" font-size="34" font-weight="800" fill="${accent}">₹</text>
             <rect x="360" y="218" width="164" height="12" rx="6" fill="${ink}" opacity="0.8"/><rect x="380" y="244" width="124" height="10" rx="5" fill="#CBD5E1"/>
             <rect x="398" y="268" width="88" height="22" rx="11" fill="${accent}"/>${v.hasChar?this.miniChar(560,334,accent,0.85,opts.pose):''}`;
    } else if (type.id === 'opgp') {
      art = `<circle cx="452" cy="204" r="102" fill="#FED7AA" opacity="0.6"/><rect x="342" y="104" width="174" height="186" rx="14" fill="#fff" stroke="#EA580C" stroke-width="3"/>
             ${[0,1,2].map(i=>`<rect x="362" y="${130+i*48}" width="134" height="32" rx="7" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>`).join('')}
             ${this.miniChar(546, 326, '#EA580C', 0.95, opts.pose)}`;
    } else {
      art = `${v.id==='th3'?'<path d="M310 70v270M345 70v270M380 70v270M415 70v270M450 70v270M485 70v270M520 70v270M555 70v270M310 105h270M310 140h270M310 175h270M310 210h270M310 245h270M310 280h270" stroke="#CBD5E1" stroke-width="0.7"/>':''}
             <circle cx="452" cy="206" r="104" fill="${accent}" opacity="0.14"/>
             <rect x="368" y="128" width="168" height="156" rx="22" fill="#fff" stroke="${accent}" stroke-width="3.5"/>
             <circle cx="452" cy="190" r="34" fill="${accent}" opacity="0.2"/><rect x="424" y="168" width="56" height="44" rx="10" fill="${accent}"/>
             <rect x="398" y="242" width="108" height="11" rx="5" fill="#CBD5E1"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
      <rect width="${W}" height="${H}" fill="${bg}"/>${brandMark}${titleBlock}${art}${guides}</svg>`;
  },

  buildPrompt(opts) {
    const t = this.coverTypes.find(x => x.id === opts.typeId) || this.coverTypes[0];
    const v = this.resolveVariant(t, opts);
    const s = this.sites.find(x => x.id === t.site);
    return `FORMAT: ${t.label} (${t.size}) — ${s ? s.name : t.site}\nHEADLINE (exact, post-render composite): "${opts.title || 'Untitled'}"\n${opts.subtitle && !t.noSubtitle ? `SUBTITLE: "${opts.subtitle}"\n` : ''}VISUAL DIRECTION: ${opts.variant || v.name}\n${v.hasChar && opts.pose ? `CHARACTER POSE: ${opts.pose}\n` : 'CHARACTER: None (object / diagram composition)\n'}DESIGN GUARDRAILS:\n- Transparent brand logo PNG (no white background patch)\n- Sequential step labels — no duplicates, no occlusion\n- Legible headline & contrast at 280px blog card width\n${opts.notes ? `ART-DIRECTION NOTES: ${opts.notes}` : ''}`.trim();
  },

  plannerJSON(opts) {
    const t = this.coverTypes.find(x => x.id === opts.typeId) || this.coverTypes[0];
    const v = this.resolveVariant(t, opts);
    const qa = this.analyzeCover(opts);
    return JSON.stringify({
      format: t.id,
      site: t.site,
      dimensions: { width: t.w, height: t.h },
      variant: v.id,
      variantName: v.name,
      hasCharacter: Boolean(v.hasChar),
      pose: v.hasChar && opts.pose ? opts.pose : null,
      headline: opts.title || 'Untitled',
      subtitle: t.noSubtitle ? null : (opts.subtitle || null),
      notes: opts.notes || null,
      qaWarnings: qa.warnings.map(w => w.msg),
      estimatedCredits: t.credits
    }, null, 2);
  },

  downloadSimulated(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'image/svg+xml' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
};
