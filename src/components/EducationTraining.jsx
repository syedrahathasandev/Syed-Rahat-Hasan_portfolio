import { BookOpen, Calendar, GraduationCap, Terminal } from 'lucide-react';
import { EDUCATION_DETAILS, TRAINING_DETAILS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function EducationTraining({ title }) {
  return (
    <section id="education" className="section pb-0">
      <div className="container">
        <div className="edu-section-header">
          <Reveal variant="fade-up">
            <h2 className="mt-0 mb-2">{title}</h2>
            <p className="works-subtitle mb-0">
              Academic foundation in Computer Science &amp; Technology paired with hands-on
              JavaScript &amp; full-stack training.
            </p>
          </Reveal>
        </div>

        <div className="edu-columns-grid">
          {/* Left Column: Formal Education */}
          <Reveal variant="fade-up" className="edu-column">
            <div className="edu-col-heading">
              <GraduationCap size={18} strokeWidth={1.9} className="text-primary" aria-hidden="true" />
              <span>Academic Education</span>
            </div>

            <article className="edu-card">
              <div className="edu-card-top">
                <span className="edu-tag">{EDUCATION_DETAILS.primary.badge}</span>
                <span className="edu-period">
                  <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>{EDUCATION_DETAILS.primary.session}</span>
                </span>
              </div>

              <h3 className="edu-card-title">{EDUCATION_DETAILS.primary.degree}</h3>
              <p className="edu-card-inst mb-2">{EDUCATION_DETAILS.primary.institute}</p>
              <p className="edu-card-board mb-4">{EDUCATION_DETAILS.primary.board}</p>

              <div className="edu-meta-pills">
                {EDUCATION_DETAILS.primary.highlights.map((item) => (
                  <span key={item} className="edu-meta-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>

            <article className="edu-card edu-card-compact">
              <div className="edu-card-top">
                <span className="edu-tag">Coursework Focus</span>
                <BookOpen size={15} strokeWidth={1.8} className="text-body" aria-hidden="true" />
              </div>
              <h4 className="edu-card-subtitle">{EDUCATION_DETAILS.coursework.title}</h4>
              <p className="edu-card-desc mb-3">{EDUCATION_DETAILS.coursework.description}</p>
              <div className="edu-topic-chips">
                {EDUCATION_DETAILS.coursework.topics.map((topic) => (
                  <span key={topic} className="edu-topic-chip">
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Right Column: Training & Industrial Attachment */}
          <Reveal variant="fade-up" delay={100} className="edu-column">
            <div className="edu-col-heading">
              <Terminal size={18} strokeWidth={1.9} className="text-primary" aria-hidden="true" />
              <span>Training &amp; Attachment</span>
            </div>

            <article className="edu-card edu-card-featured">
              <div className="edu-card-top">
                <span className="edu-tag is-ongoing">
                  <span className="edu-live-dot" aria-hidden="true" />
                  <span>{TRAINING_DETAILS.attachment.status}</span>
                </span>
                <span className="edu-period">
                  <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>{TRAINING_DETAILS.attachment.period}</span>
                </span>
              </div>

              <h3 className="edu-card-title">{TRAINING_DETAILS.attachment.title}</h3>
              <p className="edu-card-inst mb-3">{TRAINING_DETAILS.attachment.institute}</p>
              <p className="edu-card-desc mb-4">{TRAINING_DETAILS.attachment.description}</p>

              <div className="edu-topics-label">Key Topics Covered</div>
              <div className="edu-topic-chips">
                {TRAINING_DETAILS.attachment.topics.map((topic) => (
                  <span key={topic} className="edu-topic-chip is-accent">
                    {topic}
                  </span>
                ))}
              </div>
            </article>

            <article className="edu-card edu-card-compact">
              <div className="edu-card-top">
                <span className="edu-tag">{TRAINING_DETAILS.selfTrack.badge}</span>
                <span className="edu-period">{TRAINING_DETAILS.selfTrack.period}</span>
              </div>
              <h4 className="edu-card-subtitle">{TRAINING_DETAILS.selfTrack.title}</h4>
              <p className="edu-card-desc mb-3">{TRAINING_DETAILS.selfTrack.description}</p>
              <div className="edu-topic-chips">
                {TRAINING_DETAILS.selfTrack.topics.map((topic) => (
                  <span key={topic} className="edu-topic-chip">
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
