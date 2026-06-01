const streams = [
  '01001011 10100101 00110100 11001010',
  '00101101 11010011 01001100 10010110',
  '11010010 00110101 10101001 01100100',
  '10110010 01001010 11000101 00101101',
  '01100101 10011010 00110110 11001001',
  '10010110 01101001 11001010 00110101',
  '01011001 10100110 01101001 10010110',
  '11100100 01011010 10010101 01101001',
  '00110110 01101001 11001010 10010110',
  '10100101 01001011 00110100 11001010',
  '01101100 00110101 10010110 11001001',
  '10011010 01100101 00101101 10100110',
  '01010110 11001001 00110100 10101100',
  '11001101 01011010 10010110 00110101',
  '00110101 10110100 01101001 11001010',
  '10101010 01010101 11001100 00110011',
]

const projects = [
  {
    name: 'Viraasat',
    tag: 'Deep Learning + GenAI',
    detail: 'AI heritage recognition system for identifying Indian monuments and explaining cultural context through a full-stack GenAI experience.',
    highlights: [
      'Trained MobileNetV2 transfer-learning pipeline on 11,369 images across 30 monument classes.',
      'Built top-k prediction and confidence scoring so outputs are explainable, not just labels.',
      'Connected FastAPI, React, YouTube analysis, historical context, and Groq-powered Q&A into one applied AI product.',
    ],
    tech: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Groq AI'],
    href: 'https://github.com/thakuraastha/Viraasat',
  },
  {
    name: 'PrivaTrace',
    tag: 'Privacy NLP',
    detail: 'Privacy-first document AI pipeline for extracting text and detecting sensitive personal information across messy real-world files.',
    highlights: [
      'Processes PDFs, images, DOCX files, and spreadsheets with OCR and text extraction workflows.',
      'Uses NLP entity analysis with spaCy and Presidio to detect personally identifiable information.',
      'Designed as a practical compliance-style system with FastAPI, Docker, and modular document ingestion.',
    ],
    tech: ['FastAPI', 'spaCy', 'Presidio', 'OCR', 'Docker'],
    href: 'https://github.com/thakuraastha/PrivaTrace',
  },
  {
    name: 'SynopsiVerse',
    tag: 'GenAI Q&A',
    detail: 'PDF summarization and question-answering app focused on grounded answers, fast comprehension, and learning-friendly explanations.',
    highlights: [
      'Transforms long PDFs into concise summaries with document-aware Q&A.',
      'Uses prompt engineering to produce explanations, analogies, and answers tied to uploaded content.',
      'Shows strong GenAI product thinking by turning static documents into an interactive study assistant.',
    ],
    tech: ['OpenAI API', 'Streamlit', 'NLP', 'Prompting'],
    href: 'https://github.com/thakuraastha/SynopsiVerse',
  },
  {
    name: 'Eloquence',
    tag: 'NLP Product Design',
    detail: 'Communication practice platform for structured interview preparation, speaking prompts, and feedback-ready workflows.',
    highlights: [
      'Built around response structuring, speaking practice, and confidence-building interview flows.',
      'Applies NLP workflow thinking to communication skill development and preparation.',
      'Demonstrates user-centered product design with lightweight frontend implementation.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'NLP Workflows'],
    href: 'https://github.com/thakuraastha/Eloquence',
  },
  {
    name: 'Beat.it',
    tag: 'Full-Stack Product',
    detail: 'Music streaming web application that shows end-to-end product engineering with authentication, media workflows, search, and admin tooling.',
    highlights: [
      'Built core product flows including user authentication, song pages, album pages, profiles, and search.',
      'Implemented custom player controls and media-management workflows for a usable streaming experience.',
      'Added admin dashboard functionality, showing full-stack thinking across users, content, and operations.',
    ],
    tech: ['Node.js', 'Express', 'Firebase', 'Cloudinary', 'JavaScript'],
    href: 'https://github.com/thakuraastha/beat.it',
  },
  {
    name: 'Medusa-Protocol',
    tag: 'Medical CV Security',
    detail: 'Secure medical image steganography framework combining image processing, encryption, and AI-based validation metrics.',
    highlights: [
      'Implemented LSB, DCT, and DWT approaches for encrypted metadata embedding in medical images.',
      'Used AES/Fernet-style security concepts with OpenCV-based image processing workflows.',
      'Validated image quality and reliability with PSNR, SSIM, and ResNet50-oriented AI checks.',
    ],
    tech: ['Python', 'OpenCV', 'AES', 'ResNet50', 'SSIM'],
    href: 'https://github.com/thakuraastha/Medusa-Protocol',
  },
  {
    name: 'PricePulse',
    tag: 'Predictive Modeling',
    detail: 'Machine learning pipeline for electronics rating prediction, built from exploratory analysis through model evaluation and API readiness.',
    highlights: [
      'Performed EDA, cleaning, feature engineering, scaling, and model comparison for a complete ML workflow.',
      'Evaluated Random Forest, Gradient Boosting, and XGBoost, reaching approximately 0.95 test R2.',
      'Packaged prediction logic behind Flask APIs to show deployment-oriented ML engineering.',
    ],
    tech: ['Pandas', 'scikit-learn', 'XGBoost', 'Flask'],
    href: 'https://github.com/thakuraastha/PricePulse',
  },
  {
    name: 'Scholar',
    tag: 'Student Analytics',
    detail: 'Student analytics platform for academic tracking, at-risk insight discovery, and role-based decision support.',
    highlights: [
      'Created student and faculty dashboards for GPA, attendance, and performance monitoring.',
      'Surfaces at-risk student signals and personalized recommendations from academic data.',
      'Demonstrates dashboard thinking with responsive UI, Chart.js visualizations, and local state workflows.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    href: 'https://github.com/thakuraastha/Scholar',
  },
]

const skills = [
  ['Languages', ['Python', 'SQL', 'C++', 'JavaScript', 'Java', 'HTML', 'CSS']],
  ['Machine Learning', ['Regression', 'Classification', 'Clustering', 'Random Forest', 'XGBoost', 'SVM']],
  ['AI Systems', ['NLP', 'Generative AI', 'Deep Learning', 'Computer Vision', 'Transfer Learning', 'Document AI']],
  ['Tooling', ['Pandas', 'NumPy', 'TensorFlow', 'OpenCV', 'FastAPI', 'Flask', 'Docker', 'Git']],
]

const navItems = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Timeline', '#timeline'],
  ['Contact', '#contact'],
]

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-sky-100">
      <div aria-hidden="true" className="matrix-grid" />
      <div aria-hidden="true" className="matrix-vignette" />
      <div aria-hidden="true" className="matrix-scanline" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {streams.map((stream, index) => (
          <span
            key={`${stream}-${index}`}
            className="matrix-stream"
            style={{
              left: `${3 + index * 10}%`,
              animationDelay: `${index * -1.15}s`,
              animationDuration: `${10 + (index % 5) * 1.5}s`,
            }}
          >
            {stream}
          </span>
        ))}
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="sticky top-0 z-20 -mx-5 border-b border-sky-500/25 bg-black/80 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#home"
              className="font-mono text-sm font-semibold uppercase tracking-[0.32em] text-sky-300 transition hover:text-sky-50"
            >
              Aastha Thakur
            </a>
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/80 md:flex"
            >
              {navItems.map(([label, href]) => (
                <a key={href} href={href} className="transition hover:text-sky-50">
                  {label}
                </a>
              ))}
            </nav>
            <a
              href="mailto:aasthathakur.2211@gmail.com"
              className="border border-sky-400/40 px-3 py-2 font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-sky-200 transition hover:border-sky-200 hover:text-sky-50"
            >
              Ping
            </a>
          </div>
        </header>

        <div
          id="home"
          className="grid min-w-0 flex-1 items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-12"
        >
          <div className="min-w-0">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-sky-400">
              Neural portfolio online
            </p>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-none text-sky-50 min-[390px]:text-5xl sm:text-7xl lg:text-8xl">
              Aastha Thakur
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-sky-200/75 sm:text-lg sm:leading-8">
              I am pursuing a career as a Data Scientist and AI Engineer, with
              projects across machine learning, NLP, deep learning, document intelligence,
              computer vision, and deployment-minded AI systems.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="/Aastha_Resume.pdf"
                download="Aastha_Resume.pdf"
                className="inline-flex h-12 items-center justify-center border border-sky-300 bg-sky-300 px-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-black shadow-[0_0_28px_rgba(56,189,248,0.35)] transition hover:bg-sky-200"
              >
                Resume
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center border border-sky-400/45 px-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-sky-200 transition hover:border-sky-200 hover:text-sky-50"
              >
                Connect
              </a>
            </div>
          </div>

          <aside className="grid min-w-0 gap-4 sm:grid-cols-[0.78fr_1fr] lg:grid-cols-1 xl:grid-cols-[0.78fr_1fr]">
            <div className="matrix-panel p-3">
              <div className="overflow-hidden border border-sky-500/25 bg-black">
                <div className="relative aspect-[4/5] bg-sky-950/20">
                  <img
                    src="/profile.jpg"
                    alt="Aastha Thakur"
                    className="h-full w-full object-cover opacity-95 saturate-125"
                  />
                  <div className="absolute inset-0 bg-sky-500/10 mix-blend-screen" />
                </div>
                <div className="border-t border-sky-400/25 bg-black p-5 font-mono uppercase tracking-[0.2em] text-sky-200">
                  <p className="text-[0.65rem] text-sky-400">identity verified</p>
                  <p className="mt-1 text-sm font-bold tracking-[0.22em] text-sky-50">Aastha Thakur</p>
                </div>
              </div>
            </div>

            <div className="matrix-panel p-5">
              <div className="mb-5 flex items-center justify-between border-b border-sky-500/20 pb-4 font-mono text-xs uppercase tracking-[0.22em] text-sky-300">
                <span>AI Build Log</span>
                <span>Ready</span>
              </div>
              <div className="space-y-3 break-words font-mono text-sm text-sky-200/85">
                <p>&gt; built ML pipelines with EDA, feature engineering, model comparison, and evaluation</p>
                <p>&gt; created NLP and document AI workflows for OCR, PII detection, summarization, and Q&A</p>
                <p>&gt; shipped computer vision systems using transfer learning and medical image processing</p>
                <p className="text-sky-100">&gt; deployment focus: FastAPI, Flask, Docker, Streamlit, and usable product interfaces</p>
              </div>

            </div>
          </aside>
        </div>

        <section className="grid gap-4 border-y border-sky-500/25 py-8 md:grid-cols-3">
          {[
            ['AI Engineering', 'Deep learning, transfer learning, FastAPI, Docker, and deployment-aware model systems.'],
            ['Applied ML', 'Prediction pipelines, model comparison, feature engineering, and measurable evaluation loops.'],
            ['Document AI', 'Text extraction, OCR, PII detection, NLP workflows, and privacy-focused automation.'],
          ].map(([title, detail]) => (
            <article key={title} className="matrix-panel p-5 transition hover:border-sky-300">
              <div className="font-mono text-xs uppercase tracking-[0.28em] text-sky-500">specialization</div>
              <h2 className="mt-5 text-2xl font-semibold text-sky-50">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-sky-200/70">{detail}</p>
            </article>
          ))}
        </section>

        <section id="projects" className="py-12">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-sky-400">Project nodes</p>
              <h2 className="mt-3 text-3xl font-semibold text-sky-50 sm:text-4xl">Featured builds</h2>
            </div>
            <a
              href="https://github.com/thakuraastha"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300 transition hover:text-sky-50"
            >
              github.com/thakuraastha
            </a>
          </div>

          <div className="space-y-5">
            {projects.map((project, index) => (
              <article
                key={project.name}
                className="matrix-panel group grid gap-5 p-5 transition hover:-translate-y-1 hover:border-sky-300 sm:p-6 lg:grid-cols-[0.32fr_1fr]"
              >
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.24em] text-sky-500">
                    Node {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold text-sky-50">{project.name}</h3>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
                    {project.tag}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="border border-sky-500/25 bg-sky-950/20 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-sky-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-base leading-7 text-sky-100/85">{project.detail}</p>
                  <ul className="mt-5 space-y-3">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-sky-200/75">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.9)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex border-t border-sky-500/20 pt-4 font-mono text-xs uppercase tracking-[0.22em] text-sky-300 transition group-hover:text-sky-50"
                  >
                    Open repository
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="border-y border-sky-500/25 py-12">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-sky-400">Capability matrix</p>
          <h2 className="mt-3 text-3xl font-semibold text-sky-50 sm:text-4xl">Technical skills</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {skills.map(([group, items]) => (
              <article key={group} className="matrix-panel p-5">
                <h3 className="font-mono text-sm uppercase tracking-[0.22em] text-sky-200">{group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="border border-sky-500/25 bg-black/45 px-3 py-2 text-sm text-sky-200/80">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="timeline" className="grid gap-4 py-12 lg:grid-cols-2">
          <article className="matrix-panel p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-sky-400">Experience</p>
            <h2 className="mt-4 text-2xl font-semibold text-sky-50">AI Intern, EduBot</h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-sky-400">June 2025 - July 2025</p>
            <p className="mt-5 text-sm leading-7 text-sky-200/75">
              Built PricePulse, an electronics rating prediction system using EDA, feature
              engineering, Random Forest, Gradient Boosting, XGBoost, and deployment-ready Flask APIs.
            </p>
          </article>
          <article className="matrix-panel p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-sky-400">Education</p>
            <h2 className="mt-4 text-2xl font-semibold text-sky-50">B.Tech Computer Science Engineering</h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-sky-400">BML Munjal University</p>
            <p className="mt-5 text-sm leading-7 text-sky-200/75">
              Coursework includes Machine Learning, Big Data Analytics, Deep Learning, NLP, DBMS,
              Data Structures and Algorithms, and Statistics for Data Science.
            </p>
          </article>
        </section>

        <section
          id="contact"
          className="matrix-panel mb-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.75fr]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-sky-400">Contact</p>
            <h2 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight text-sky-50 sm:text-4xl">
              Open to data science, ML, NLP, GenAI, computer vision, and model deployment roles.
            </h2>
          </div>
          <div className="grid gap-3 font-mono text-sm uppercase tracking-[0.16em] text-sky-300">
            <a href="mailto:aasthathakur.2211@gmail.com" className="border border-sky-500/25 bg-black/45 px-4 py-3 transition hover:border-sky-300 hover:text-sky-50">
              aasthathakur.2211@gmail.com
            </a>
            <a href="tel:+919911755559" className="border border-sky-500/25 bg-black/45 px-4 py-3 transition hover:border-sky-300 hover:text-sky-50">
              +91 9911755559
            </a>
            <a href="https://github.com/thakuraastha" target="_blank" rel="noreferrer" className="border border-sky-500/25 bg-black/45 px-4 py-3 transition hover:border-sky-300 hover:text-sky-50">
              GitHub
            </a>
            <a href="https://linkedin.com/in/li-aasthathakur" target="_blank" rel="noreferrer" className="border border-sky-500/25 bg-black/45 px-4 py-3 transition hover:border-sky-300 hover:text-sky-50">
              LinkedIn
            </a>
          </div>
        </section>
      </section>
    </main>
  )
}
