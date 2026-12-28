"use client";
import React, { useEffect } from 'react';
import styles from './projectModal.module.css';
import StoreLinks, { StoreLinksData } from './StoreLinks';

interface ContentSection {
  type: 'text' | 'image';
  content: string;
  altText?: string;
}

interface ProjectModalProps {
  project: {
    title: string;
    description?: string;
    image: string;
    altText: string;
    technologies?: string[];
    content: ContentSection[];
    storeLinks?: StoreLinksData;
  };
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modalBackdrop} onClick={handleBackdropClick}>
      <div className={styles.modalContent} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div className={styles.modalHeader}>
          <div>
            <h3 id="project-modal-title">{project.title}</h3>
            {project.technologies && project.technologies.length > 0 && (
              <ul className={styles.techRow}>
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className={styles.modalBody}>
          {project.storeLinks && (
            <StoreLinks links={project.storeLinks} className={styles.modalStoreLinks} />
          )}

          {project.content.map((section, index) => (
            <React.Fragment key={index}>
              {section.type === 'text' ? (
                <p
                  className={styles.contentText}
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
              ) : (
                <div className={styles.contentImageContainer}>
                  <img
                    src={section.content}
                    alt={section.altText || 'Project screenshot'}
                    className={styles.contentImage}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
