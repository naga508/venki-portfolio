import Nav from '../components/Nav';
import { getAllPosts } from '../content/posts';

const PROJECTS = [
  {
    title: 'Computer-Use Automation Agent',
    sub: 'multimodal browser agent · observe → decide → act',
    desc: 'An open-source agent that operates live web apps the way a person does: reads the page (screenshots + accessibility tree), decides the next action, acts, and loops. Built from scratch on the Gemini API with function/tool calling, a typed capability schema, retry policies, and a Pytest suite.',
    tags: ['Python', 'Gemini API', 'Playwright', 'Flask', 'Pytest'],
    link: 'https://github.com/naga508/interface-ai-computer-use',
    linkLabel: 'code →',
  },
  {
    title: 'ConceptProbe',
    sub: 'procedural benchmark for frontier LLMs',
    desc: 'A published evaluation framework that tests whether models actually learned a concept or just memorized its surface form, using deterministic concept generators and a custom Sample Efficiency Index. Ran 2,596 evaluations across 7 frontier models and measured a 0.373 cross-task generalization gap.',
    tags: ['Python', 'Kaggle Benchmarks SDK', 'LLM eval'],
    link: 'https://www.kaggle.com/benchmarks/tasks/marneninagavenkat/conceptprobe-boolean-concept-learning/2',
    linkLabel: 'benchmark →',
  },
  {
    title: 'gemma-swe-sft',
    sub: 'fine-tuning Gemma into a tool-using SWE agent',
    desc: 'A QLoRA supervised-fine-tuning pipeline (assistant-only loss) with a verified synthetic-trajectory generator and a controlled held-out A/B evaluation harness with paired per-task analysis and CI tests. Honest null result, reported and diagnosed rather than dressed up — the engineering and eval rigor are the point.',
    tags: ['Python', 'QLoRA', 'PEFT', 'HuggingFace', 'Transformers'],
    link: 'https://github.com/naga508/gemma-swe-sft',
    linkLabel: 'code →',
  },
  {
    title: 'ProteinX-TBM',
    sub: 'hybrid RNA 3D structure prediction',
    desc: 'A hybrid pipeline for the Stanford RNA Folding competition that routes each input between a SOTA neural model (Protenix) and template-based modeling. Engineering in MSA handling, sequence chunking, and template selection drove a 64% improvement over the neural-only baseline (0.408 vs 0.249).',
    tags: ['Protenix', 'Biotite', 'Biopython', 'PyTorch'],
    link: 'https://www.kaggle.com/code/marneninagavenkat/proteinx-tbm',
    linkLabel: 'notebook →',
  },
  {
    title: 'Kaggle MAP',
    sub: 'student math-misconception classifier',
    desc: 'Fine-tuned multiple model families (Qwen, Gemma, encoder transformers) with LoRA/PEFT to classify the specific misconception behind a wrong answer — a top-K retrieval problem — reaching 0.945 MAP@3 with a custom metric and mixed-precision multi-GPU training.',
    tags: ['PyTorch', 'Qwen', 'Gemma', 'LoRA', 'PEFT'],
    link: 'https://www.kaggle.com/marneninagavenkat',
    linkLabel: 'kaggle →',
  },
];

const COMMITS = [
  {
    hash: 'a3f9c21',
    branch: 'work/cdf',
    date: '2026 · present',
    title: 'ship autonomous multi-agent extraction pipeline',
    body: (
      <>
        Multi-agent LLM system ingests, classifies, and extracts entities from
        unstructured data. Manual processing <span className="green-txt">-45%</span>.
      </>
    ),
  },
  {
    hash: '7b2e8d4',
    branch: 'work/cdf',
    date: '2026',
    title: 'add RAG over org docs (pgvector)',
    body: (
      <>
        Retrieval-augmented pipeline over reports + technical docs. Insight
        retrieval speed <span className="green-txt">+60%</span>.
      </>
    ),
  },
  {
    hash: 'c1d04fa',
    branch: 'proj/computer-use',
    date: '2026',
    title: 'open-source a computer-use agent',
    body: 'Multimodal observe → decide → act agent on the Gemini API with Playwright + a Pytest suite.',
  },
  {
    hash: 'f09c3d2',
    branch: 'proj/conceptprobe',
    date: '2026',
    title: 'publish LLM evaluation benchmark on Kaggle',
    body: '2,596 automated evals across 7 frontier models; measured a 0.373 generalization-vs-memorization gap.',
  },
  {
    hash: '2a6fe11',
    branch: 'edu/fsu',
    date: 'May 2026',
    title: 'graduate M.S. Data Science, Florida State',
    body: 'ML, deep learning, statistical learning, NLP, big data.',
  },
  {
    hash: 'b84d7c0',
    branch: 'work/lillup',
    date: '2025 · 2026',
    title: 'ship voice-AI pipeline (Gemma 3n + Kokoro TTS)',
    body: (
      <>
        Fine-tuned LFM3-1.7B; async streaming cut perceived latency{' '}
        <span className="green-txt">-25 to 30%</span>.
      </>
    ),
  },
  {
    hash: '9c7a1e5',
    branch: 'work/quantiphi',
    date: '2022 · 2024',
    title: 'fine-tune transformers for NLP + build predictive ML',
    body: (
      <>
        PEFT (LoRA/QLoRA) + RLHF, summarization{' '}
        <span className="green-txt">+40%</span>; credit-risk and revenue-forecast
        models.
      </>
    ),
  },
  {
    hash: '0d5b3af',
    branch: 'trip/kaggle',
    date: 'ongoing',
    title: 'ship Kaggle projects: RNA structure, fine-tuning, eval',
    body: 'ProteinX-TBM (RNA 3D, +64% over baseline), gemma-swe-sft (QLoRA agent SFT), Kaggle MAP (0.945 MAP@3).',
  },
];

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap" id="top">
          {/* HERO */}
          <section className="hero" id="whoami">
            <div className="plot">
              <span className="c">$</span> whoami{' '}
              <span className="faint">— just here to ship the agents</span>
            </div>
            <h1>Naga Venkat Marneni</h1>
            <div className="role">
              <span>ai/ml engineer</span> · llm agents · rag · mlops · tallahassee,
              fl
            </div>
            <p className="bio">
              I build LLM agents and agentic workflows and take them from prototype
              to production: tool use, RAG over real data, fine-tuning, and the
              evaluation and observability that keep them reliable.{' '}
              <span className="mut">
                M.S. Data Science @ Florida State. Open-source on GitHub, benchmarks
                on Kaggle.
              </span>
              <span className="cursor" />
            </p>
            <div className="links">
              <a href="https://github.com/naga508" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/naga-venkat-m-a67885202/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://www.kaggle.com/marneninagavenkat" target="_blank" rel="noopener noreferrer">
                Kaggle
              </a>
              <a href="mailto:marneninagavenkat1@gmail.com">Email</a>
            </div>
            <a className="jump" href="#log">
              work timeline ↓
            </a>
          </section>

          {/* GIT LOG */}
          <section id="log">
            <p className="label">
              <b>~/life$</b> git log --oneline --graph
            </p>
            <div className="gl-cmds">
              <span>$</span> git log{'\u00A0\u00A0'}
              <span>$</span> git branch{'\u00A0\u00A0'}
              <span>$</span> help
            </div>
            {COMMITS.map((c) => (
              <div className="commit" key={c.hash}>
                <div className="c-top">
                  <span className="hash">{c.hash}</span>
                  <span className="branch">{c.branch}</span>
                  <span className="c-date">{c.date}</span>
                </div>
                <div className="c-title">{c.title}</div>
                <div className="c-body">{c.body}</div>
              </div>
            ))}
            <p className="gl-more">
              ... earlier commits on{' '}
              <a href="https://github.com/naga508" target="_blank" rel="noopener noreferrer">
                github.com/naga508
              </a>
            </p>
          </section>

          {/* WORK */}
          <section id="work">
            <p className="label">
              <b>## 01</b>/path <span className="faint">— work history (click to expand)</span>
            </p>

            <details className="role-card" open>
              <summary>
                <span className="caret">▸</span>
                <span className="r-head">
                  <div>
                    <span className="r-role">AI/ML Engineer</span>{' '}
                    <span className="faint">@</span>{' '}
                    <span className="r-co">Community Dreams Foundation</span>
                  </div>
                  <div className="r-sub">Remote · agentic systems, RAG, MLOps</div>
                </span>
                <span className="r-when">
                  Aug 2026
                  <br />
                  present
                </span>
              </summary>
              <div className="r-body">
                <ul className="b">
                  <li>
                    Architected and deployed autonomous <b>multi-agent LLM systems</b> to
                    ingest, classify, and extract entities from high-volume unstructured
                    data — <span className="metric">manual processing -45%</span>.
                  </li>
                  <li>
                    Built a <b>RAG pipeline (pgvector)</b> over organizational reports and
                    technical documents — <span className="metric">insight retrieval +60%</span>{' '}
                    for leadership.
                  </li>
                  <li>
                    Developed spec-driven, tool-calling agent architectures validated
                    against strict JSON schemas (
                    <span className="metric">96% deterministic accuracy</span>), with MCP
                    tool and service mediation.
                  </li>
                  <li>
                    Built observability, evals, regression tests, and CI/CD on AWS with
                    Docker; partnered with stakeholders to turn requirements into shipped
                    solutions.
                  </li>
                </ul>
                <div className="tags">
                  <span className="tag">Python</span>
                  <span className="tag">LangGraph</span>
                  <span className="tag">MCP</span>
                  <span className="tag">RAG</span>
                  <span className="tag">pgvector</span>
                  <span className="tag">AWS</span>
                  <span className="tag">Docker</span>
                  <span className="tag">CI/CD</span>
                </div>
              </div>
            </details>

            <details className="role-card">
              <summary>
                <span className="caret">▸</span>
                <span className="r-head">
                  <div>
                    <span className="r-role">AI/ML Engineer</span>{' '}
                    <span className="faint">@</span> <span className="r-co">Lillup</span>
                  </div>
                  <div className="r-sub">Remote · voice / conversational AI</div>
                </span>
                <span className="r-when">
                  Aug 2025
                  <br />
                  Aug 2026
                </span>
              </summary>
              <div className="r-body">
                <ul className="b">
                  <li>
                    Owned a production <b>conversational-AI pipeline</b> end to end,
                    combining Gemma 3n with Kokoro 82M TTS for real-time voice interaction.
                  </li>
                  <li>
                    Fine-tuned Liquid AI&apos;s <b>LFM3-1.7B</b> (tri-hybrid architecture)
                    via TRL for domain-specific local-agent and tool-calling behavior at
                    about a 1GB 4-bit footprint.
                  </li>
                  <li>
                    Cut perceived response latency{' '}
                    <span className="metric">-25 to 30%</span> with async, streaming
                    inference and queue-based processing.
                  </li>
                  <li>
                    Built a validation and observability framework (100+ scenarios, 50+
                    automated checks) that caught regressions before each release.
                  </li>
                </ul>
                <div className="tags">
                  <span className="tag">Python (async)</span>
                  <span className="tag">Gemma 3n</span>
                  <span className="tag">LFM3-1.7B</span>
                  <span className="tag">TRL</span>
                  <span className="tag">HuggingFace</span>
                  <span className="tag">Kokoro TTS</span>
                  <span className="tag">PyTorch</span>
                </div>
              </div>
            </details>

            <details className="role-card">
              <summary>
                <span className="caret">▸</span>
                <span className="r-head">
                  <div>
                    <span className="r-role">Machine Learning / AI Engineer</span>{' '}
                    <span className="faint">@</span> <span className="r-co">Quantiphi</span>
                  </div>
                  <div className="r-sub">NLP, fine-tuning, predictive ML</div>
                </span>
                <span className="r-when">
                  Jul 2022
                  <br />
                  Aug 2024
                </span>
              </summary>
              <div className="r-body">
                <ul className="b">
                  <li>
                    Applied transformer fine-tuning, <b>PEFT (LoRA/QLoRA), RLHF</b>, and
                    prompt engineering across NLP and document summarization (BERT, GPT,
                    T5) — <span className="metric">summarization +40%</span>.
                  </li>
                  <li>
                    Built RAG and LLM APIs over technical and financial documents with
                    vector search (FAISS); evaluated with RAGAS, ROUGE, BLEU, BERTScore.
                  </li>
                  <li>
                    Developed predictive ML: a random-forest credit-risk model and
                    LSTM/XGBoost revenue forecasts —{' '}
                    <span className="metric">forecast accuracy +20%</span>.
                  </li>
                  <li>
                    Built Python/SQL ETL pipelines (preprocessing{' '}
                    <span className="metric">-50%</span>); applied quantization to cut model
                    size <span className="metric">80%</span>; delivered 15+ dashboards.
                  </li>
                </ul>
                <div className="tags">
                  <span className="tag">Python</span>
                  <span className="tag">FastAPI</span>
                  <span className="tag">BERT/GPT/T5</span>
                  <span className="tag">LoRA/QLoRA</span>
                  <span className="tag">RLHF</span>
                  <span className="tag">FAISS</span>
                  <span className="tag">XGBoost</span>
                  <span className="tag">SQL</span>
                </div>
              </div>
            </details>

            <details className="role-card">
              <summary>
                <span className="caret">▸</span>
                <span className="r-head">
                  <div>
                    <span className="r-role">Machine Learning / Data Engineer</span>{' '}
                    <span className="faint">@</span>{' '}
                    <span className="r-co">Persistent Systems</span>
                  </div>
                  <div className="r-sub">recommendation systems, data pipelines</div>
                </span>
                <span className="r-when">
                  Dec 2021
                  <br />
                  Jun 2022
                </span>
              </summary>
              <div className="r-body">
                <ul className="b">
                  <li>
                    Designed a <b>hybrid recommendation system</b> (collaborative +
                    content-based) on Amazon EMR —{' '}
                    <span className="metric">click-through rate +30%</span>.
                  </li>
                  <li>
                    Applied NLP with TF-IDF, Word2Vec, and cosine similarity for
                    content-based recommendations.
                  </li>
                  <li>
                    Automated real-time ingestion with Snowflake Snowpipe and ETL (
                    <span className="metric">-40% manual work</span>); optimized SQL for{' '}
                    <span className="metric">+25% retrieval</span>.
                  </li>
                </ul>
                <div className="tags">
                  <span className="tag">AWS (EMR, EC2, S3)</span>
                  <span className="tag">Spark</span>
                  <span className="tag">Snowflake</span>
                  <span className="tag">PyTorch</span>
                  <span className="tag">TensorFlow</span>
                  <span className="tag">SQL</span>
                </div>
              </div>
            </details>
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <p className="label">
              <b>## 02</b>/projects{' '}
              <span className="faint">— things I built in the open</span>
            </p>
            {PROJECTS.map((p) => (
              <div className="proj" key={p.title}>
                <div className="p-title">
                  <span className="dia">◆</span>
                  {p.title}
                </div>
                <div className="p-sub">{p.sub}</div>
                <p className="p-desc">{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="p-links">
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel}
                  </a>
                </div>
              </div>
            ))}
          </section>

          {/* WRITING */}
          <section id="writing">
            <p className="label">
              <b>## 03</b>/writing{' '}
              <span className="faint">— notes on agents, evals, and shipping</span>
            </p>
            <div className="writing-section">
              {getAllPosts()
                .slice(0, 3)
                .map((p) => (
                  <div className="post-item" key={p.slug}>
                    <a href={`/writing/${p.slug}`}>{p.title}</a>
                    <div className="post-meta">
                      {p.date} · {p.tags.join(' · ')}
                    </div>
                    <div className="post-sum">{p.summary}</div>
                  </div>
                ))}
            </div>
            <a className="all-posts" href="/writing">
              all posts →
            </a>
          </section>

          {/* EDUCATION */}
          <section id="education">
            <p className="label">
              <b>## 04</b>/education
            </p>
            <div className="edu">
              <div>
                <div className="e-school">Florida State University</div>
                <div className="e-deg">M.S. Data Science</div>
              </div>
              <div className="e-when">Aug 2024 — May 2026</div>
            </div>
            <div className="edu">
              <div>
                <div className="e-school">SRM University</div>
                <div className="e-deg">B.Tech Computer Science — Big Data Analytics</div>
              </div>
              <div className="e-when">Jul 2019 — May 2023</div>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <div className="f-links">
            <a href="https://github.com/naga508" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/naga-venkat-m-a67885202/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://www.kaggle.com/marneninagavenkat" target="_blank" rel="noopener noreferrer">
              Kaggle
            </a>
            <a href="mailto:marneninagavenkat1@gmail.com">Email</a>
          </div>
          <div className="copy">
            <span className="green">$</span> echo &quot;built with too much
            coffee&quot;{'\u00A0'}·{'\u00A0'} venki.dev{'\u00A0'}·{'\u00A0'} © 2026 Naga
            Venkat Marneni
          </div>
        </div>
      </footer>
    </>
  );
}
