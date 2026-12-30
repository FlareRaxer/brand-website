"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import styles from './styles/page.module.css';
import ProjectModal from './components/ProjectModal';
import StoreLinks, { StoreLinksData } from './components/StoreLinks';

interface ContentSection {
  type: 'text' | 'image';
  content: string;
  altText?: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  altText: string;
  technologies: string[];
  status?: string;
  featured?: boolean;
  hidden?: boolean;
  eyebrow?: string;
  highlights?: string[];
  previewImages?: string[];
  storeLinks?: StoreLinksData;
  content: ContentSection[];
}

const HAIRPLANT_STORES: StoreLinksData = {
  website: 'https://www.hairplant.dk/da',
  ios: 'https://apps.apple.com/dk/app/hairplant/id6749389229?l=da',
  android: 'https://play.google.com/store/apps/details?id=dk.hairplant.hairplant&hl=da',
};

const IBM_CERTIFICATE_URL = 'https://coursera.org/share/a43acddb5fcf0a05d3d69efc4f23cafdv';
const IBM_COURSE_URL = 'https://www.coursera.org/professional-certificates/ibm-backend-development';
const GOOGLE_COURSE_URL = 'https://www.coursera.org/professional-certificates/google-cybersecurity';

const IBM_SKILLS = ['Python', 'Django', 'Docker', 'Kubernetes', 'SQL', 'Git', 'Microservices', 'DevOps'];
const GOOGLE_SKILLS = ['Network Security', 'Encryption', 'Threat Detection', 'SIEM', 'Linux', 'SQL', 'Python'];

const FOCUS_KEYS = ['flutter', 'cyber', 'ai', 'backend'] as const;
const CORE_STACK = [
  'Flutter',
  'Dart',
  'Firebase',
  'Supabase',
  'Python',
  'Cybersecurity',
  'AI Workflows',
  'Next.js',
  'TypeScript',
  'Docker',
  'SQL',
  'Git',
];

const METRIC_KEYS = ['shipped', 'pillars', 'backend', 'security'] as const;

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const { t } = useTranslation();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('jonaskruse123@gmail.com');
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:jonaskruse123@gmail.com';
    }
  };

  const projectsData: Project[] = useMemo(() => {
    const hairplantHighlights = t('projects.hairplant.highlights', { returnObjects: true });
    const kobeeHighlights = t('projects.kobee.highlights', { returnObjects: true });

    return [
      {
        id: 4,
        title: t('projects.hairplant.title'),
        description: t('projects.hairplant.description'),
        image: '/images/hairplant-logo.jpg',
        altText: t('projects.hairplant.title'),
        technologies: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'iOS', 'Android'],
        status: t('projects.hairplant.status'),
        featured: true,
        eyebrow: t('projects.featuredLabel'),
        highlights: Array.isArray(hairplantHighlights) ? (hairplantHighlights as string[]) : [],
        previewImages: [
          '/images/hairplant-ios-3.png',
          '/images/hairplant-ios-1.png',
          '/images/hairplant-ios-4.png',
        ],
        storeLinks: HAIRPLANT_STORES,
        content: [
          { type: 'text', content: t('projects.hairplant.content1') },
          { type: 'image', content: '/images/hairplant-ios-1.png', altText: 'Hairplant home screen' },
          { type: 'text', content: t('projects.hairplant.content2') },
          { type: 'image', content: '/images/hairplant-ios-2.png', altText: 'Hairplant daily aftercare routine' },
          { type: 'text', content: t('projects.hairplant.content3') },
          { type: 'image', content: '/images/hairplant-ios-3.png', altText: 'Hairplant guides screen' },
        ],
      },
      {
        id: 5,
        title: t('projects.kobee.title'),
        description: t('projects.kobee.description'),
        image: '/images/kobee-home.png',
        altText: 'KOBEE app home screen',
        eyebrow: t('projects.kobee.eyebrow'),
        status: t('projects.kobee.status'),
        technologies: ['Flutter', 'Dart', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
        highlights: Array.isArray(kobeeHighlights) ? (kobeeHighlights as string[]) : [],
        content: [
          { type: 'text', content: t('projects.kobee.content1') },
          { type: 'image', content: '/images/kobee-home.png', altText: 'KOBEE app home screen' },
          { type: 'text', content: t('projects.kobee.content2') },
          { type: 'text', content: t('projects.kobee.content3') },
        ],
      },
      {
        id: 3,
        title: t('projects.portfolio.title'),
        description: t('projects.portfolio.description'),
        image: '/images/scharling.png',
        altText: t('projects.portfolio.title'),
        eyebrow: t('projects.portfolio.eyebrow'),
        technologies: ['Next.js', 'React', 'TypeScript', 'AI Workflows'],
        content: [
          { type: 'text', content: t('projects.portfolio.content1') },
          { type: 'image', content: '/images/portscroll.png', altText: 'Portfolio layout design' },
          { type: 'text', content: t('projects.portfolio.content2') },
          { type: 'image', content: '/images/mobile.png', altText: 'Portfolio responsive layout' },
          { type: 'text', content: t('projects.portfolio.content3') },
        ],
      },
      {
        // Hidden from portfolio view to keep focus on Flutter, Dart, Cybersecurity & AI
        id: 1,
        hidden: true,
        title: t('projects.internship.title'),
        description: t('projects.internship.description'),
        image: '/images/efterskoleLogin.png',
        altText: t('projects.internship.title'),
        technologies: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Cloud Storage'],
        content: [
          { type: 'text', content: t('projects.internship.content1') },
          { type: 'image', content: '/images/efterskole.jpg', altText: 'Firebase authentication implementation' },
          { type: 'text', content: t('projects.internship.content2') },
          { type: 'image', content: '/images/efmentor.png', altText: 'Mentor admin side' },
          { type: 'text', content: t('projects.internship.content3') },
        ],
      },
      {
        // Hidden from portfolio view to keep focus on Flutter, Dart, Cybersecurity & AI
        id: 2,
        hidden: true,
        title: t('projects.exam.title'),
        description: t('projects.exam.description'),
        image: '/images/metteMunk.png',
        altText: t('projects.exam.title'),
        technologies: ['Vue.js', 'Nuxt.js', 'JavaScript', 'HTML', 'CSS'],
        content: [
          { type: 'text', content: t('projects.exam.content1') },
          { type: 'image', content: '/images/data.png', altText: 'Exam project wireframes' },
          { type: 'text', content: t('projects.exam.content2') },
          { type: 'image', content: '/images/redesign.png', altText: 'Exam project redesign' },
          { type: 'text', content: t('projects.exam.content3') },
        ],
      },
    ];
  }, [t]);

  const visibleProjects = projectsData.filter((project) => !project.hidden);
  const featuredProject = visibleProjects.find((project) => project.featured);
  const supportingProjects = visibleProjects.filter((project) => !project.featured);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.heroEyebrow}>{t('hero.eyebrow')}</p>
              <h1 className={styles.heroTitle}>{t('hero.title')}</h1>
              <p className={styles.heroSubtitle}>{t('hero.subtitle')}</p>

              <p className={styles.heroAvailability}>
                <span className={styles.availabilityDot} aria-hidden="true" />
                {t('hero.availability')}
              </p>

              <div className={styles.heroActions}>
                <button type="button" className={styles.primaryBtn} onClick={scrollToProjects}>
                  {t('hero.primaryCta')}
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href="/CV.pdf"
                  className={styles.secondaryBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('hero.secondaryCta')}
                </a>
              </div>

              <div className={styles.heroMetaLinks}>
                <a href="https://github.com/FlareRaxer" target="_blank" rel="noopener noreferrer">
                  {t('hero.githubLabel')} ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/jonas-jensen-82860663"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('hero.linkedinLabel')} ↗
                </a>
                <a href="mailto:jonaskruse123@gmail.com">{t('hero.emailLabel')} ↗</a>
              </div>
            </div>

            <div className={styles.heroPortraitWrap}>
              <div className={styles.heroPortrait}>
                <Image
                  src="/images/me_forside.jpg"
                  alt={t('hero.title')}
                  width={680}
                  height={680}
                  priority
                  className={styles.portraitImg}
                />
              </div>
            </div>
          </div>

          {/* Key figures strip */}
          <div className={styles.metricsStrip} role="list">
            {METRIC_KEYS.map((key) => (
              <div
                key={key}
                className={`${styles.metricItem} ${styles[`metric_${key}`]}`}
                role="listitem"
              >
                <span className={styles.metricValue}>{t(`metrics.${key}.value`)}</span>
                <span className={styles.metricLabel}>{t(`metrics.${key}.label`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Focus */}
      <section id="focus" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>{t('about.eyebrow')}</p>
            <h2 className={styles.sectionTitle}>{t('about.title')}</h2>
            <p className={styles.sectionSubtitle}>{t('about.subtitle')}</p>
          </div>

          <div className={styles.focusGrid}>
            {FOCUS_KEYS.map((key) => (
              <article key={key} className={`${styles.focusCard} ${styles[`pillar_${key}`]}`}>
                <span className={styles.focusIndex}>{t(`about.focus.${key}.index`)}</span>
                <h3>{t(`about.focus.${key}.title`)}</h3>
                <p>{t(`about.focus.${key}.text`)}</p>
                <span className={styles.focusProof}>{t(`about.focus.${key}.proof`)}</span>
              </article>
            ))}
          </div>

          <ul className={styles.stackRow} aria-label={t('about.stackLabel')}>
            {CORE_STACK.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected Projects */}
      <section id="projects" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>{t('projects.eyebrow')}</p>
            <h2 className={styles.sectionTitle}>{t('projects.title')}</h2>
            <p className={styles.sectionSubtitle}>{t('projects.subtitle')}</p>
          </div>

          {featuredProject && (
            <article
              className={styles.featuredCard}
              onClick={() => openProjectModal(featuredProject)}
            >
              <div className={styles.phoneStage} aria-hidden="true">
                {(featuredProject.previewImages ?? [featuredProject.image]).map((src, index) => {
                  const phoneClass =
                    index === 0
                      ? styles.phoneLeft
                      : index === 2
                        ? styles.phoneRight
                        : styles.phoneCenter;
                  return (
                    <div key={src} className={`${styles.phone} ${phoneClass}`}>
                      <Image src={src} alt="" width={390} height={844} />
                    </div>
                  );
                })}
              </div>

              <div className={styles.featuredContent}>
                <div className={styles.cardTopMeta}>
                  <span className={styles.cardEyebrow}>{featuredProject.eyebrow}</span>
                  {featuredProject.status && (
                    <span className={styles.liveBadge}>{featuredProject.status}</span>
                  )}
                </div>

                <div className={styles.featuredTitleRow}>
                  <Image
                    src={featuredProject.image}
                    alt=""
                    width={44}
                    height={44}
                    className={styles.featuredLogo}
                  />
                  <h3>{featuredProject.title}</h3>
                </div>

                <p className={styles.cardDescription}>{featuredProject.description}</p>

                {featuredProject.highlights && featuredProject.highlights.length > 0 && (
                  <ul className={styles.highlightsList}>
                    {featuredProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <ul className={styles.techTags}>
                  {featuredProject.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {featuredProject.storeLinks && <StoreLinks links={featuredProject.storeLinks} />}

                <button
                  type="button"
                  className={styles.inlineLinkBtn}
                  onClick={(event) => {
                    event.stopPropagation();
                    openProjectModal(featuredProject);
                  }}
                >
                  {t('projects.readStory')} <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          )}

          {supportingProjects.map((project) =>
            project.id === 5 ? (
              <article
                key={project.id}
                className={styles.kobeeCard}
                onClick={() => openProjectModal(project)}
              >
                <div className={styles.featuredContent}>
                  <div className={styles.cardTopMeta}>
                    {project.eyebrow && <span className={styles.cardEyebrowAmber}>{project.eyebrow}</span>}
                    {project.status && (
                      <span className={styles.progressBadgeAmber}>{project.status}</span>
                    )}
                  </div>

                  <h3 className={styles.kobeeTitle}>{project.title}</h3>
                  <p className={styles.cardDescription}>{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className={`${styles.highlightsList} ${styles.highlightsAmber}`}>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <ul className={styles.techTags}>
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`${styles.inlineLinkBtn} ${styles.inlineLinkAmber}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      openProjectModal(project);
                    }}
                  >
                    {t('projects.readStory')} <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className={styles.kobeeStage}>
                  <div className={styles.kobeePhoneFrame}>
                    <Image
                      src={project.image}
                      alt={project.altText}
                      width={390}
                      height={740}
                      className={styles.kobeePhoneImg}
                    />
                  </div>
                </div>
              </article>
            ) : (
              <article
                key={project.id}
                className={styles.projectRowCard}
                onClick={() => openProjectModal(project)}
              >
                <div className={styles.projectThumb}>
                  <Image
                    src={project.image}
                    alt={project.altText}
                    width={640}
                    height={400}
                    className={styles.projectThumbImg}
                  />
                </div>
                <div className={styles.projectRowBody}>
                  {project.eyebrow && <span className={styles.cardEyebrow}>{project.eyebrow}</span>}
                  <h3>{project.title}</h3>
                  <p className={styles.cardDescription}>{project.description}</p>
                  <ul className={styles.techTags}>
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={styles.inlineLinkBtn}
                    onClick={(event) => {
                      event.stopPropagation();
                      openProjectModal(project);
                    }}
                  >
                    {t('projects.readMore')} <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            )
          )}

          <div className={styles.githubStrip}>
            <p>{t('projects.githubNote')}</p>
            <a
              href="https://github.com/FlareRaxer"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              {t('projects.githubCta')} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>{t('certificates.eyebrow')}</p>
            <h2 className={styles.sectionTitle}>{t('certificates.title')}</h2>
            <p className={styles.sectionSubtitle}>{t('certificates.subtitle')}</p>
          </div>

          <div className={styles.credentialsGrid}>
            <article className={styles.credentialCard}>
              <div className={styles.credentialTop}>
                <span className={styles.issuerLabel}>{t('certificates.ibm.issuer')}</span>
                <span className={styles.liveBadge}>{t('certificates.completedBadge')}</span>
              </div>

              <h3>{t('certificates.ibm.title')}</h3>
              <p className={styles.cardDescription}>{t('certificates.ibm.description')}</p>

              <div className={styles.progressBlock}>
                <div className={styles.progressHeader}>
                  <span>{t('certificates.featuredLabel')}</span>
                  <span className={styles.progressValue}>{t('certificates.ibm.progress')}</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={`${styles.progressFill} ${styles.progressComplete}`} style={{ width: '100%' }} />
                </div>
              </div>

              <ul className={styles.techTags}>
                {IBM_SKILLS.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <div className={styles.credentialActions}>
                <a
                  href={IBM_CERTIFICATE_URL}
                  className={styles.primaryBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('certificates.viewCertificateAria')}
                >
                  {t('certificates.viewCertificate')} <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={IBM_COURSE_URL}
                  className={styles.secondaryBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('certificates.aboutCourse')}
                </a>
              </div>
            </article>

            <article className={`${styles.credentialCard} ${styles.credentialInProgress}`}>
              <div className={styles.credentialTop}>
                <span className={styles.issuerLabel}>{t('certificates.google.issuer')}</span>
                <span className={styles.progressBadgeAmber}>{t('certificates.inProgressLabel')}</span>
              </div>

              <h3>{t('certificates.google.title')}</h3>
              <p className={styles.cardDescription}>{t('certificates.google.description')}</p>

              <div className={styles.progressBlock}>
                <div className={styles.progressHeader}>
                  <span>{t('certificates.inProgressLabel')}</span>
                  <span className={styles.progressValue}>{t('certificates.google.progress')}</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={`${styles.progressFill} ${styles.progressAmber}`} style={{ width: '90%' }} />
                </div>
              </div>

              <ul className={styles.techTags}>
                {GOOGLE_SKILLS.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <div className={styles.credentialActions}>
                <a
                  href={GOOGLE_COURSE_URL}
                  className={styles.secondaryBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('certificates.google.aboutCourseAria')}
                >
                  {t('certificates.aboutCourse')} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactCard}>
            <p className={styles.sectionEyebrow}>{t('contact.eyebrow')}</p>
            <h2 className={styles.contactTitle}>{t('contact.title')}</h2>
            <p className={styles.contactDescription}>{t('contact.description')}</p>

            <div className={styles.contactActions}>
              <a href="mailto:jonaskruse123@gmail.com" className={styles.primaryBtn}>
                {t('contact.email')}
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                className={`${styles.secondaryBtn}${emailCopied ? ` ${styles.copiedBtn}` : ''}`}
                onClick={handleCopyEmail}
              >
                {emailCopied ? t('contact.copiedEmail') : t('contact.copyEmail')}
              </button>
              <a
                href="/CV.pdf"
                className={styles.secondaryBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('contact.downloadCv')}
              </a>
              <a
                href="https://www.linkedin.com/in/jonas-jensen-82860663"
                className={styles.secondaryBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('contact.linkedin')} ↗
              </a>
              <a
                href="https://github.com/FlareRaxer"
                className={styles.secondaryBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('contact.github')} ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>{t('contact.footerNote')}</p>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeProjectModal} />
      )}
    </main>
  );
}