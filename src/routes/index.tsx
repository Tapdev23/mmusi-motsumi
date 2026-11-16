import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import pipelineArtwork from "@/assets/abstract-data-flow.jpg";

const experience = [
  {
    role: "Data Labeling & AI Evaluation Specialist",
    company: "Handshake AI",
    location: "Remote",
    dates: "Mar 2026 — Aug 2026",
    points: [
      "Evaluated AI responses for accuracy, relevance, clarity, helpfulness, and safety against detailed project criteria.",
      "Labeled image and video content, compared paired model responses, and documented evidence-based preferences.",
      "Applied evolving rubrics independently while surfacing edge cases and quality issues.",
    ],
  },
  {
    role: "Cloud Engineer",
    company: "Tallgrid Technologies",
    location: "Rockwall, TX",
    dates: "Dec 2022 — May 2023",
    points: [
      "Reviewed Terraform modules, CI/CD stages, and Kubernetes deployments against security and release criteria.",
      "Built cloud-native AWS solutions and GitLab CI / ArgoCD delivery pipelines with automated quality checks.",
      "Monitored services with ELK, Prometheus, and Grafana; designed rollback and backup processes.",
    ],
  },
  {
    role: "Cloud Engineer",
    company: "Omnibroad Solutions",
    location: "San Francisco, CA",
    dates: "Aug 2022 — Dec 2022",
    points: [
      "Checked ETL outputs and releases against quality and deployment requirements.",
      "Created AWS Glue, Step Functions, and PySpark pipelines to move clickstream data into data lakes.",
      "Automated cloud infrastructure with Terraform, Ansible, and CloudFormation.",
    ],
  },
  {
    role: "Cloud Engineer — Analytics",
    company: "SolarUnion",
    location: "San Francisco, CA",
    dates: "Oct 2021 — May 2022",
    points: [
      "Migrated client analytics infrastructure to AWS, reducing operating costs by 50% while increasing scalability.",
      "Built real-time clickstream and IoT data pipelines with Spark, Lake Formation, Athena, and Glue.",
      "Reviewed reporting pipelines for reliability, privacy, and performance requirements.",
    ],
  },
  {
    role: "Cloud Engineer II",
    company: "Printdary Inc.",
    location: "United States",
    dates: "Sep 2019 — Jul 2020",
    points: [
      "Established CI/CD practices with Jenkins, Git, SonarQube, Docker, and Ansible.",
      "Reviewed builds, patches, and releases against QA and production criteria.",
    ],
  },
  {
    role: "Cloud Engineer I",
    company: "FITV Productions",
    location: "United States",
    dates: "Sep 2017 — May 2019",
    points: [
      "Built delivery pipelines and managed cloud environments across development, QA, and production.",
      "Reviewed infrastructure and Kubernetes releases against compliance and security requirements.",
    ],
  },
  {
    role: "Computer Engineer",
    company: "Florida Tech Makerspace",
    location: "Melbourne, FL",
    dates: "May 2017 — Aug 2017",
    points: [
      "Tested laser-cutting machine electrical systems for safety and performance; wrote a guide that cut troubleshooting time by 50%.",
    ],
  },
  {
    role: "Data Engineer",
    company: "IEEE-USA",
    location: "Melbourne, FL",
    dates: "Jan 2016 — Apr 2017",
    points: [
      "Cleansed and quality-checked IoT sensor datasets with SQL, Python, and R.",
      "Created Tableau and Power BI analysis that helped the team win first place among 45+ institutions in an IEEE robotics competition.",
    ],
  },
];

const skillGroups = [
  {
    icon: Sparkles,
    title: "AI evaluation & annotation",
    skills: ["Rubric-based evaluation", "Model response comparison", "Image & video labeling", "Written rationales"],
  },
  {
    icon: Database,
    title: "Data & ETL quality",
    skills: ["SQL", "Python", "R", "PySpark", "AWS Glue", "Data validation"],
  },
  {
    icon: Cloud,
    title: "Cloud & delivery",
    skills: ["AWS", "Kubernetes", "Terraform", "Docker", "GitLab CI", "ArgoCD"],
  },
  {
    icon: ShieldCheck,
    title: "Reliability & review",
    skills: ["Security checks", "Release QA", "Prometheus", "Grafana", "Incident documentation"],
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mmusi Motsumi | Cloud Engineer & AI Data Specialist" },
      {
        name: "description",
        content:
          "Portfolio of Mmusi Motsumi: cloud engineering, AI response evaluation, data annotation, and ETL quality assurance.",
      },
      { property: "og:title", content: "Mmusi Motsumi | Cloud Engineer & AI Data Specialist" },
      {
        property: "og:description",
        content: "Cloud engineering, AI evaluation, and data quality—built around rigor and reliable delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <main className="portfolio-page min-h-screen bg-background text-foreground">
      <header className="portfolio-header border-b portfolio-rule">
        <div className="portfolio-container flex min-h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Mmusi Motsumi, home">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            MM
          </span>
          <span className="text-sm font-semibold">Mmusi Motsumi</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
          <a className="portfolio-link" href="#work">Experience</a>
          <a className="portfolio-link" href="#expertise">Expertise</a>
          <a className="portfolio-link" href="#education">Education</a>
        </nav>
        <a
          className="inline-flex min-h-10 items-center gap-2 border border-primary px-4 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          href="mailto:official.mkmotsumi@gmail.com"
        >
          <Mail size={16} aria-hidden="true" />
          <span>Get in touch</span>
        </a>
        </div>
      </header>

      <section id="top" className="portfolio-intro">
        <div className="portfolio-container portfolio-grid py-12 md:py-20">
        <div className="flex flex-col justify-center">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase text-primary">
            <span className="size-2 rounded-full bg-accent" />
            Cloud engineering · AI evaluation · Data quality
          </p>
          <h1 className="portfolio-display max-w-2xl text-4xl leading-tight sm:text-5xl md:text-6xl">
            Mmusi Motsumi
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            Building reliable cloud systems and bringing careful, evidence-led judgment to AI and data quality.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin size={16} /> Dallas, Texas</span>
            <span className="inline-flex items-center gap-2"><Code2 size={16} /> 6+ years across cloud and data</span>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              className="inline-flex min-h-12 items-center gap-2 bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              href="mailto:official.mkmotsumi@gmail.com"
            >
              <Mail size={16} /> Let’s connect <ArrowUpRight size={16} />
            </a>
            <a className="portfolio-link inline-flex items-center gap-2 text-sm font-medium" href="#work">
              Explore experience <ArrowDown size={15} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t portfolio-rule pt-5 text-sm">
            <a className="portfolio-link inline-flex items-center gap-2" href="https://www.linkedin.com/in/mkmotsumi" target="_blank" rel="noreferrer">
              LinkedIn <ExternalLink size={14} />
            </a>
            <a className="portfolio-link inline-flex items-center gap-2" href="mailto:official.mkmotsumi@gmail.com">
              official.mkmotsumi@gmail.com <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="portfolio-artwork overflow-hidden border portfolio-rule">
            <img
              src={pipelineArtwork}
              alt="Abstract flowing streams of teal light representing data in motion on a deep navy background"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="block aspect-square w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-start gap-3 text-sm leading-6 text-muted-foreground">
            <Check className="mt-1 shrink-0 text-primary" size={16} />
            <p>Thoughtful review at every step—from source data to reliable delivery.</p>
          </div>
        </div>
        </div>
      </section>

      <section className="border-y portfolio-rule">
        <div className="portfolio-container grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-3">
          <Metric value="50%" label="lower operating costs after an AWS analytics migration" />
          <Metric value="50%" label="faster troubleshooting with a practical technical guide" />
          <Metric value="1st place" label="IEEE robotics competition, among 45+ institutions" />
        </div>
      </section>

      <section id="expertise" className="portfolio-container py-16 md:py-24">
        <div className="portfolio-grid">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Areas of focus</p>
            <h2 className="portfolio-display mt-3 text-3xl leading-snug sm:text-4xl">Precision across the full data lifecycle.</h2>
            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              A blend of hands-on infrastructure experience and careful evaluation—grounded in standards, clear evidence, and dependable outcomes.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
            {skillGroups.map(({ icon: Icon, title, skills }) => (
              <div key={title}>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Icon size={17} className="text-primary" /> {title}
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="portfolio-skill px-2.5 py-1 text-xs text-muted-foreground">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="portfolio-surface border-y portfolio-rule">
        <div className="portfolio-container py-16 md:py-24">
          <div className="portfolio-grid">
            <div className="md:sticky md:top-8 md:self-start">
              <p className="text-xs font-semibold uppercase text-primary">Selected experience</p>
              <h2 className="portfolio-display mt-3 text-3xl leading-snug sm:text-4xl">A career built on quality and delivery.</h2>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                From cloud platforms and ETL pipelines to annotation guidelines and AI response review.
              </p>
              <a className="portfolio-link mt-6 inline-flex items-center gap-2 text-sm font-medium" href="mailto:official.mkmotsumi@gmail.com">
                Discuss an opportunity <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="portfolio-timeline ml-1 pl-7 sm:pl-9">
              {experience.map((item) => (
                <article key={`${item.company}-${item.dates}`} className="portfolio-timeline-item relative pb-9 last:pb-0">
                  <p className="text-xs font-medium text-primary">{item.dates}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.company} <span aria-hidden="true">·</span> {item.location}</p>
                  <ul className="mt-4 space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                        <Check className="mt-1 shrink-0 text-primary" size={15} /> <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="portfolio-container py-16 md:py-24">
        <div className="portfolio-grid">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Education</p>
            <h2 className="portfolio-display mt-3 text-3xl leading-snug sm:text-4xl">Engineering foundations. Broader perspective.</h2>
          </div>
          <div className="divide-y portfolio-rule border-y portfolio-rule">
            <Education degree="Master’s in Artificial Intelligence" school="Rivier University" date="Expected May 2028" />
            <Education degree="Master’s in Disruptive Innovation" school="Hult International Business School" date="May 2022" />
            <Education degree="Master’s in International Business" school="Hult International Business School" date="May 2021" />
            <Education degree="B.S. Electrical and Computer Engineering" school="Florida Institute of Technology" date="May 2019" />
          </div>
        </div>
      </section>

      <footer className="portfolio-hero">
        <div className="portfolio-container flex flex-col justify-between gap-7 py-9 sm:flex-row sm:items-center">
          <div>
            <p className="portfolio-display text-2xl">Let’s build dependable work together.</p>
            <p className="mt-2 text-sm opacity-80">Open to cloud engineering, AI evaluation, and data quality opportunities.</p>
          </div>
          <a className="inline-flex min-h-12 items-center justify-center gap-2 bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary" href="mailto:official.mkmotsumi@gmail.com">
            <Mail size={16} /> Contact Mmusi <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="portfolio-container flex flex-col gap-2 border-t border-primary-foreground/20 py-4 text-xs opacity-80 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Mmusi Motsumi</span>
          <span>Dallas, Texas · Cloud engineering & data quality</span>
        </div>
      </footer>
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-start gap-4">
      <p className="portfolio-display shrink-0 text-3xl leading-tight text-primary">{value}</p>
      <p className="max-w-48 pt-1 text-sm leading-6 text-muted-foreground">{label}</p>
    </div>
  );
}

function Education({ degree, school, date }: { degree: string; school: string; date: string }) {
  return (
    <article className="flex flex-col justify-between gap-1 py-5 sm:flex-row sm:gap-5">
      <div>
        <h3 className="text-sm font-semibold leading-6">{degree}</h3>
        <p className="text-sm text-muted-foreground">{school}</p>
      </div>
      <p className="shrink-0 text-sm text-muted-foreground">{date}</p>
    </article>
  );
}