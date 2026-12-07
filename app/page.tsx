import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, MapPin } from "lucide-react";
import { DesktopNav, MobileNav, PrintButton, SectionMotion } from "./controls";
import { about, education, experience, firstName, name, profile, project, results, role, skills, surname } from "./resume";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Стек технологий">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Highlights({ items }: { items: string[] }) {
  return <ul className="highlights">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">К содержанию</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label={`${name} — к началу страницы`}>
            {firstName[0]}{surname[0]}
          </a>
          <DesktopNav />
          <div className="header-actions">
            <PrintButton />
            <MobileNav />
          </div>
        </div>
      </header>

      <main className="container" id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-role"><span aria-hidden="true" />{role}</p>
            <h1 id="hero-title">{surname} <span>{firstName}</span></h1>
            <p className="hero-description">{profile.description}</p>
            <p className="hero-profile">{profile.additional}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Опыт работы <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} /></a>
              <a className="text-link" href="#projects">Проект NEXCODE <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} /></a>
            </div>
            <p className="location">
              <MapPin aria-hidden="true" size={16} strokeWidth={1.5} />
              <span>{profile.location} <span className="separator">·</span> {profile.format} <span className="separator">·</span> {profile.availability}</span>
            </p>
          </div>
          <aside className="career-results" aria-labelledby="results-title">
            <h2 id="results-title">Результаты работы</h2>
            <dl className="results">
              {results.map(({ value, label, href, company }) => (
                <div className="result" key={value}>
                  <dt>{label}</dt>
                  <dd>
                    <span className="result-value">{value}</span>
                    <a className="result-link" href={href}>{company} <ArrowDownRight aria-hidden="true" size={16} strokeWidth={1.5} /></a>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <section className="resume-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
          <div className="section-heading" data-enter>
            <h2 id="experience-title">Опыт работы</h2>
            <span className="section-note">2023 — 2026</span>
          </div>
          {experience.map((job) => (
            <article id={job.id} className="job" key={job.id} data-enter>
              <div className="job-heading">
                <h3>{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <p className="job-period">{job.period}<br />{job.duration}</p>
              </div>
              <div className="job-body">
                <p className="summary">{job.summary}</p>
                <Highlights items={job.highlights} />
                <Stack items={job.stack} />
              </div>
            </article>
          ))}
        </section>

        <section className="resume-section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
          <div className="section-heading" data-enter>
            <h2 id="projects-title">Проекты</h2>
          </div>
          <article className="project" data-enter>
            <div className="project-copy">
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="summary">{project.description}</p>
              <Stack items={project.stack} />
              <p className="project-memory"><span>{project.memory}</span> ОЗУ на сервере, под который оптимизировал архитектуру</p>
            </div>
            <div className="project-contribution">
              <h4>Мой вклад</h4>
              <Highlights items={project.highlights} />
            </div>
          </article>
        </section>

        <section className="resume-section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
          <div className="section-heading" data-enter>
            <h2 id="skills-title">Технические навыки</h2>
          </div>
          <dl className="skills" data-enter>
            {skills.map(([label, content]) => <div key={label}><dt>{label}</dt><dd>{content}</dd></div>)}
          </dl>
        </section>

        <section className="resume-section" id="education" aria-labelledby="education-title">
          <div className="section-heading" data-enter>
            <h2 id="education-title">Образование</h2>
            <span className="section-note">Выпуск в {education.graduation}</span>
          </div>
          <div className="education" data-enter>
            <h3>{education.institution}</h3>
            <p>{education.affiliation}</p>
            <p>{education.program} · Квалификация «{education.qualification}»</p>
          </div>
        </section>

        <section className="resume-section about" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="section-heading" data-enter>
            <h2 id="about-title">Обо мне</h2>
          </div>
          <div className="about-copy" data-enter>
            {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <div><span>{name}</span><small>{role}</small></div>
        <a className="text-link" href="#top">Наверх <ArrowUp aria-hidden="true" size={16} strokeWidth={1.5} /></a>
      </footer>
      <SectionMotion />
    </>
  );
}
