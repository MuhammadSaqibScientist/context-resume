// src/components/templates/ExecutiveTemplate.tsx
import React from "react";
import {
  Profile,
  ExperienceItem,
  ProjectItem,
  CertificateItem,
  SkillItem,
} from "../../types/resume";

interface TemplateProps {
  profile: Profile;
  photoUrl?: string;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  skills: SkillItem[];
}

export function ExecutiveTemplate({
  profile,
  photoUrl,
  experiences,
  projects,
  certificates,
  skills,
}: TemplateProps) {
  // Split name into First Name / Surname for styling
  const nameParts = profile.name.trim().split(" ");
  const firstName = nameParts[0] || "";
  const surname = nameParts.slice(1).join(" ") || "";

  return (
    <div style={styles.page}>
      {/* LEFT SIDEBAR (YELLOW) */}
      <aside style={styles.leftSidebar}>
        {/* Circular Profile Image */}
        <div style={styles.avatarContainer}>
          {photoUrl ? (
            <img src={photoUrl} alt={profile.name} style={styles.avatarImage} />
          ) : (
            <div style={styles.avatarPlaceholder}>
              {firstName[0]}
              {surname[0]}
            </div>
          )}
        </div>

        {/* PROFILE SUMMARY */}
        <div style={styles.sidebarSection}>
          <h3 style={styles.sidebarHeading}>PROFILE</h3>
          <p style={styles.sidebarText}>{profile.summary}</p>
        </div>

        {/* CONTACT INFO */}
        <div style={styles.sidebarSection}>
          <h3 style={styles.sidebarHeading}>CONTACT</h3>
          <ul style={styles.contactList}>
            <li style={styles.contactItem}>
              <span style={styles.icon}>✉</span> {profile.email}
            </li>
            <li style={styles.contactItem}>
              <span style={styles.icon}>📞</span> {profile.phone}
            </li>
            <li style={styles.contactItem}>
              <span style={styles.icon}>📍</span> {profile.location}
            </li>
            {profile.github && (
              <li style={styles.contactItem}>
                <span style={styles.icon}>💻</span> {profile.github}
              </li>
            )}
          </ul>
        </div>

        {/* SKILLS */}
        {skills.length > 0 && (
          <div style={styles.sidebarSection}>
            <h3 style={styles.sidebarHeading}>SKILLS</h3>
            <div style={styles.skillsContainer}>
              {skills.map((skill) => (
                <div key={skill.id} style={styles.skillRow}>
                  <div style={styles.skillName}>{skill.name}</div>
                  <div style={styles.dotRating}>
                    <span style={styles.dotFilled}>●</span>
                    <span style={styles.dotFilled}>●</span>
                    <span style={styles.dotFilled}>●</span>
                    <span style={styles.dotFilled}>●</span>
                    <span style={styles.dotEmpty}>●</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* RIGHT MAIN COLUMN */}
      <main style={styles.mainContent}>
        {/* DARK TOP BANNER FOR NAME & TITLE */}
        <header style={styles.topBanner}>
          <h1 style={styles.nameHeader}>
            {firstName.toUpperCase()}
            <br />
            {surname.toUpperCase()}
          </h1>
          <div style={styles.jobTitle}>{profile.title.toUpperCase()}</div>
        </header>

        {/* MAIN BODY CONTAINER */}
        <div style={styles.mainBody}>
          {/* PROFESSIONAL EXPERIENCE */}
          {experiences.length > 0 && (
            <section style={styles.mainSection}>
              <h2 style={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</h2>
              {experiences.map((exp) => (
                <div key={exp.id} style={styles.itemBlock}>
                  <div style={styles.itemHeader}>
                    <strong style={styles.itemRole}>
                      {exp.role.toUpperCase()} | {exp.company}
                    </strong>
                  </div>
                  <div style={styles.itemDates}>{exp.period}</div>
                  <ul style={styles.bulletList}>
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} style={styles.bulletItem}>
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section style={styles.mainSection}>
              <h2 style={styles.sectionTitle}>PROJECTS</h2>
              {projects.map((proj) => (
                <div key={proj.id} style={styles.itemBlock}>
                  <div style={styles.itemHeader}>
                    <strong style={styles.itemRole}>
                      {proj.title.toUpperCase()} | {proj.category}
                    </strong>
                  </div>
                  <p style={styles.itemDesc}>{proj.description}</p>
                  {proj.techStack.length > 0 && (
                    <div style={styles.techStackText}>
                      Technologies: {proj.techStack.join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* CERTIFICATIONS & EDUCATION */}
          {certificates.length > 0 && (
            <section style={styles.mainSection}>
              <h2 style={styles.sectionTitle}>CERTIFICATIONS</h2>
              {certificates.map((cert) => (
                <div key={cert.id} style={styles.timelineBlock}>
                  <span style={styles.timelineDot}>●</span>
                  <div style={styles.timelineContent}>
                    <strong>
                      {cert.title.toUpperCase()} | {cert.date}
                    </strong>
                    <div style={styles.timelineMeta}>{cert.issuer}</div>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

// EXACT MATCH STYLING DICTIONARY
const styles: { [key: string]: React.CSSProperties } = {
  page: {
    display: "flex",
    width: "210mm",
    minHeight: "297mm",
    backgroundColor: "#ffffff",
    color: "#1a1a1a",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    boxSizing: "border-box",
    margin: "0 auto",
  },

  /* LEFT SIDEBAR */
  leftSidebar: {
    width: "70mm",
    backgroundColor: "#FFC83B", // Vibrant Yellow
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    boxSizing: "border-box",
  },
  avatarContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "10px",
  },
  avatarImage: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid #ffffff",
  },
  avatarPlaceholder: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    backgroundColor: "#1a1a1a",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2rem",
    fontWeight: "bold",
  },
  sidebarSection: {
    display: "flex",
    flexDirection: "column",
  },
  sidebarHeading: {
    fontSize: "0.9rem",
    fontWeight: 800,
    letterSpacing: "1px",
    color: "#1a1a1a",
    marginBottom: "10px",
    borderBottom: "2px solid #1a1a1a",
    paddingBottom: "4px",
  },
  sidebarText: {
    fontSize: "0.8rem",
    lineHeight: "1.5",
    color: "#222222",
    margin: 0,
  },
  contactList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  contactItem: {
    fontSize: "0.78rem",
    color: "#1a1a1a",
    wordBreak: "break-all",
  },
  icon: {
    marginRight: "6px",
  },
  skillsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  skillRow: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  skillName: {
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#1a1a1a",
  },
  dotRating: {
    display: "flex",
    gap: "6px",
    fontSize: "0.85rem",
  },
  dotFilled: {
    color: "#1a1a1a",
  },
  dotEmpty: {
    color: "#D1A327",
  },

  /* RIGHT MAIN COLUMN */
  mainContent: {
    flex: 1,
    backgroundColor: "#ffffff",
    display: "flex",
    flexDirection: "column",
  },
  topBanner: {
    backgroundColor: "#1A1412", // Dark Charcoal/Black
    color: "#ffffff",
    padding: "36px 30px",
  },
  nameHeader: {
    fontSize: "2.2rem",
    fontWeight: 800,
    letterSpacing: "1.5px",
    lineHeight: "1.1",
    margin: 0,
  },
  jobTitle: {
    fontSize: "0.85rem",
    letterSpacing: "1px",
    color: "#cccccc",
    marginTop: "14px",
    fontWeight: 500,
  },
  mainBody: {
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  mainSection: {
    display: "flex",
    flexDirection: "column",
  },
  sectionTitle: {
    fontSize: "0.95rem",
    fontWeight: 800,
    letterSpacing: "1px",
    color: "#1a1a1a",
    borderBottom: "2px solid #1a1a1a",
    paddingBottom: "4px",
    marginBottom: "16px",
    marginTop: 0,
  },
  itemBlock: {
    marginBottom: "14px",
  },
  itemHeader: {
    fontSize: "0.85rem",
    color: "#333333",
  },
  itemRole: {
    color: "#1a1a1a",
  },
  itemDates: {
    fontSize: "0.78rem",
    color: "#666666",
    margin: "2px 0 6px 0",
  },
  itemDesc: {
    fontSize: "0.8rem",
    lineHeight: "1.4",
    margin: "4px 0",
    color: "#333333",
  },
  techStackText: {
    fontSize: "0.75rem",
    color: "#666666",
    fontStyle: "italic",
  },
  bulletList: {
    margin: "4px 0 0 0",
    paddingLeft: "16px",
  },
  bulletItem: {
    fontSize: "0.8rem",
    lineHeight: "1.4",
    color: "#333333",
    marginBottom: "3px",
  },
  timelineBlock: {
    display: "flex",
    gap: "10px",
    alignItems: "flex-start",
    marginBottom: "10px",
  },
  timelineDot: {
    color: "#FFC83B",
    fontSize: "0.9rem",
  },
  timelineContent: {
    fontSize: "0.8rem",
  },
  timelineMeta: {
    color: "#666666",
    fontSize: "0.75rem",
  },
};
