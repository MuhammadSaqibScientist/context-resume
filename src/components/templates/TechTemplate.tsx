// src/components/templates/TechTemplate.tsx
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  GraduationCap,
  Briefcase,
  Code,
  Award,
  Linkedin,
} from "lucide-react";
import {
  Profile,
  ExperienceItem,
  ProjectItem,
  CertificateItem,
  SkillItem,
  EducationItem,
  SimpleItem,
} from "../../types/resume";

interface TemplateProps {
  profile: Profile;
  photoUrl?: string;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  skills: SkillItem[];
  education: EducationItem[];
  languages?: SimpleItem[];
  interests?: SimpleItem[];
}

export function TechTemplate({
  profile,
  photoUrl,
  experiences,
  projects,
  certificates,
  skills,
  education,
  languages = [],
  interests = [],
}: TemplateProps) {
  let rightColumnCardCount = 0;

  // 1. Ensures the href is always a full, valid HTTPS URL
  const getFullUrl = (url: string, platform: "linkedin" | "github") => {
    let cleanUrl = url.trim();
    if (platform === "linkedin") {
      if (!cleanUrl.includes("linkedin.com")) {
        cleanUrl = `linkedin.com/${cleanUrl.replace(/^\/+/, "")}`;
      }
    } else if (platform === "github") {
      if (!cleanUrl.includes("github.com")) {
        cleanUrl = `github.com/${cleanUrl.replace(/^\/+/, "")}`;
      }
    }
    return cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`;
  };

  // 2. Extracts clean display text for the resume template
  const formatUrlDisplay = (url: string) => {
    return url
      .replace(/^https?:\/\/(www\.)?/, "") // Removes https:// and www.
      .replace(/\/$/, ""); // Removes trailing slash
  };
  return (
    <div style={styles.documentRoot}>
      {/* ==================== PAGE 1 ==================== */}
      <div style={styles.page}>
        {/* BACKGROUND DECORATION LAYER */}
        <div style={styles.backgroundDesign}>
          <div style={styles.bgShapeTopRight} />
          <div style={styles.bgShapeBottomLeft} />
        </div>

        {/* FOREGROUND CONTENT LAYER */}
        <div style={styles.contentLayer}>
          <div style={styles.contentGrid}>
            {/* PAGE 1: LEFT COLUMN */}
            <div style={styles.leftColumn}>
              {/* Image */}
              <div style={styles.avatarWrapper}>
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={profile.name}
                    style={styles.avatarImage}
                  />
                ) : (
                  <div style={styles.avatarPlaceholder}>
                    {profile.name.charAt(0)}
                  </div>
                )}
              </div>

              {/* Contact Details Card */}
              <div style={styles.Negativecard}>
                <ul style={styles.contactList}>
                  <li style={styles.contactItem}>
                    <Mail size={15} style={styles.contactIcon} />
                    <span>{profile.email}</span>
                  </li>
                  <li style={styles.contactItem}>
                    <Phone size={15} style={styles.contactIcon} />
                    <span>{profile.phone}</span>
                  </li>
                  <li style={styles.contactItem}>
                    <MapPin size={15} style={styles.contactIcon} />
                    <span>{profile.location}</span>
                  </li>

                  {/* GitHub Clickable Link */}
                  {profile.github && (
                    <li style={styles.contactItem}>
                      <Globe size={15} style={styles.contactIcon} />
                      <a
                        href={getFullUrl(profile.github, "github")}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {formatUrlDisplay(getFullUrl(profile.github, "github"))}
                      </a>
                    </li>
                  )}

                  {/* LinkedIn Clickable Link */}
                  {profile.linkedin && (
                    <li style={styles.contactItem}>
                      <Linkedin size={15} style={styles.contactIcon} />
                      <a
                        href={getFullUrl(profile.linkedin, "linkedin")}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {formatUrlDisplay(profile.linkedin)}
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              {/* Summary / Objective */}
              {profile.summary && (
                <div style={styles.card}>
                  <div style={styles.sectionHeader}>OBJECTIVE</div>
                  <p style={styles.cardText}>{profile.summary}</p>
                </div>
              )}

              {/* Skills Card */}
              {skills.length > 0 && (
                <div style={styles.card}>
                  <div style={styles.sectionHeader}>SKILLS</div>
                  {skills.map((skill) => (
                    <div key={skill.id} style={styles.skillBlock}>
                      <strong style={styles.skillCategory}>
                        {skill.category}
                      </strong>
                      <div style={styles.cardText}>- {skill.name}</div>
                      {skill.details && (
                        <div style={styles.skillSubtext}>{skill.details}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* PAGE 1: RIGHT COLUMN */}
            <div style={styles.rightColumn}>
              {/* Name & Title */}
              <div style={styles.headerTextGroup}>
                <h1 style={styles.nameHeader}>{profile.name.toUpperCase()}</h1>
                <div style={styles.underlineDivider} />
                <div style={styles.jobTitle}>{profile.title}</div>
              </div>

              {/* Education Card */}
              {education &&
                education.length > 0 &&
                (() => {
                  rightColumnCardCount++;
                  const isFirst = rightColumnCardCount === 1;
                  return (
                    <div
                      style={{
                        ...styles.cardRight,
                        ...(isFirst ? styles.NegativecardRight : {}),
                      }}
                    >
                      <div style={styles.sectionHeader}>EDUCATION</div>
                      {education.map((edu) => (
                        <div key={edu.id} style={styles.itemBlock}>
                          <div style={styles.itemSubHeader}>
                            <GraduationCap size={16} style={styles.itemIcon} />
                            <strong>{edu.institution}</strong>, {edu.degree}
                          </div>
                          <div style={styles.itemDates}>
                            {edu.period}
                            {edu.grade && (
                              <span style={styles.gradeBadge}>
                                <br /> {edu.grade}
                              </span>
                            )}
                          </div>
                          {edu.details && (
                            <div style={styles.cardText}>{edu.details}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })()}

              {/* Work Experience Card */}
              {experiences.length > 0 &&
                (() => {
                  rightColumnCardCount++;
                  const isFirst = rightColumnCardCount === 1;
                  return (
                    <div
                      style={{
                        ...styles.cardRight,
                        ...(isFirst ? styles.NegativecardRight : {}),
                      }}
                    >
                      <div style={styles.sectionHeader}>WORK EXPERIENCE</div>
                      {experiences.map((exp) => (
                        <div key={exp.id} style={styles.itemBlock}>
                          <div style={styles.itemSubHeader}>
                            <Briefcase size={16} style={styles.itemIcon} />
                            <strong>{exp.company}</strong>, {exp.role}
                          </div>
                          <div style={styles.itemDates}>{exp.period}</div>
                          <div style={{ marginTop: "4px" }}>
                            <span style={styles.subLabel}>
                              Main responsibilities:
                            </span>
                            {exp.achievements.map((ach, idx) => (
                              <div
                                key={idx}
                                style={styles.bulletItem}
                                dangerouslySetInnerHTML={{ __html: ach }}
                              ></div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== PAGE 2 ==================== */}
      <div style={styles.pageNext}>
        {/* IDENTICAL BACKGROUND DECORATION LAYER */}
        <div style={styles.backgroundDesign}>
          <div style={styles.bgShapeTopRight} />
          <div style={styles.bgShapeBottomLeft} />
        </div>

        {/* FOREGROUND CONTENT LAYER FOR PAGE 2 */}
        <div style={styles.contentLayerPage2}>
          <div style={styles.contentGrid}>
            {/* PAGE 2: LEFT COLUMN */}
            <div style={styles.leftColumn}>
              {/* Languages Card */}
              {languages && languages.length > 0 && (
                <div style={styles.card}>
                  <div style={styles.sectionHeader}>LANGUAGES</div>
                  {languages.map((lang) => (
                    <div key={lang.id}>
                      <strong style={styles.skillCategory}>{lang.name}</strong>
                      {lang.details && (
                        <div style={styles.cardText}>{lang.details}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Interests Card */}
              {interests && interests.length > 0 && (
                <div style={styles.card}>
                  <div style={styles.sectionHeader}>INTERESTS</div>
                  {interests.map((item) => (
                    <div key={item.id}>
                      <div style={styles.cardText}>• {item.name}</div>
                      {item.details && (
                        <div style={styles.skillSubtext}>{item.details}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* PAGE 2: RIGHT COLUMN */}
            <div style={styles.rightColumn}>
              {/* Projects Card */}
              {projects.length > 0 && (
                <div style={styles.cardRight}>
                  <div style={styles.sectionHeader}>PROJECTS</div>
                  {projects.map((proj) => (
                    <div key={proj.id} style={styles.itemBlock}>
                      <div style={styles.itemSubHeader}>
                        <Code size={16} style={styles.itemIcon} />
                        <strong>{proj.title}</strong> | {proj.category}
                      </div>
                      <p
                        style={styles.cardText}
                        dangerouslySetInnerHTML={{ __html: proj.description }}
                      />
                      {proj.techStack.length > 0 && (
                        <div style={styles.techText}>
                          Tech: {proj.techStack.join(", ")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Certifications Card */}
              {certificates.length > 0 && (
                <div style={styles.cardRight}>
                  <div style={styles.sectionHeader}>CERTIFICATIONS</div>
                  {certificates.map((cert) => (
                    <div key={cert.id} style={styles.itemBlock}>
                      <div style={styles.itemSubHeader}>
                        <Award size={16} style={styles.itemIcon} />
                        <strong>{cert.title}</strong>
                      </div>
                      <div style={styles.itemDates}>
                        {cert.issuer} ({cert.date})
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// STYLING DICTIONARY
const styles: { [key: string]: React.CSSProperties } = {
  documentRoot: {
    display: "flex",
    flexDirection: "column",
    gap: "0px",
  },
  page: {
    width: "210mm",
    minHeight: "297mm",
    padding: "20px 24px",
    color: "#4A4A4A",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: "border-box",
    margin: "0 auto",
    position: "relative",
    pageBreakAfter: "always",
    breakAfter: "page",
  },
  pageNext: {
    width: "210mm",
    minHeight: "297mm",
    padding: "20px 24px",
    color: "#4A4A4A",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: "border-box",
    margin: "0 auto",
    position: "relative",
    pageBreakAfter: "always",
    breakAfter: "page",
  },
  backgroundDesign: {
    position: "absolute",
    backgroundColor: "#f5f5f5",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
    pointerEvents: "none",
  },
  bgShapeTopRight: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "40%",
    height: "30%",
    backgroundColor: "#e3e3e3",
    clipPath: "polygon(0 0, 0 100%, 100% 0)",
  },
  bgShapeBottomLeft: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "70%",
    backgroundColor: "#f5cfb4",
    opacity: 0.9,
    clipPath: "polygon(0 0, 0 100%, 100% 100%)",
  },
  contentLayer: {
    position: "relative",
    zIndex: 2,
    padding: "0px",
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
  },
  contentLayerPage2: {
    position: "relative",
    zIndex: 2,
    paddingTop: "10px",
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
  },
  avatarWrapper: {
    width: "100%",
    height: "200px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 4,
  },
  avatarImage: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "5px solid #ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  avatarPlaceholder: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    backgroundColor: "#F7A86B",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "3rem",
    fontWeight: "bold",
  },
  Negativecard: {
    backgroundColor: "#FFFFFF",
    borderRadius: "8px",
    padding: "14px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
    marginTop: "-40px",
    zIndex: 3,
  },
  headerTextGroup: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    height: "200px",
    textAlign: "center",
  },
  nameHeader: {
    fontSize: "2.5rem",
    fontWeight: "700",
    letterSpacing: "3px",
    paddingBottom: "4px",
    color: "#2C2C2C",
    margin: 0,
  },
  underlineDivider: {
    width: "80%",
    height: "2px",
    backgroundColor: "#888888",
    margin: "8px auto 6px auto",
  },
  jobTitle: {
    fontSize: "1.4rem",
    color: "#666666",
    fontWeight: "400",
  },
  contentGrid: {
    display: "flex",
    gap: "18px",
  },
  leftColumn: {
    width: "36%",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  rightColumn: {
    width: "64%",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "8px",
    padding: "16px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
    breakInside: "avoid",
    pageBreakInside: "avoid",
  },
  cardRight: {
    backgroundColor: "#FFFFFF",
    borderRadius: "8px",
    padding: "16px 16px 4px 16px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
    breakInside: "avoid",
    pageBreakInside: "avoid",
  },
  NegativecardRight: {
    backgroundColor: "#FFFFFF",
    borderRadius: "8px",
    padding: "16px 16px 4px 16px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
    marginTop: "-40px",
    zIndex: 3,
  },
  sectionHeader: {
    backgroundColor: "#febd88",
    color: "#222",
    fontSize: "0.88rem",
    fontWeight: "700",
    letterSpacing: "1px",
    padding: "6px 12px",
    borderRadius: "4px",
    marginBottom: "12px",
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
    color: "#555555",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    wordBreak: "break-all",
  },
  contactIcon: {
    color: "#F7A86B",
    flexShrink: 0,
  },
  cardText: {
    fontSize: "0.78rem",
    lineHeight: "1.45",
    color: "#4A4A4A",
    margin: 0,
  },
  itemBlock: {
    marginBottom: "12px",
  },
  itemSubHeader: {
    fontSize: "0.82rem",
    color: "#2C2C2C",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  itemIcon: {
    color: "#F7A86B",
    flexShrink: 0,
  },
  itemDates: {
    fontSize: "12px",
    color: "#555555",
    lineHeight: "14px",
    margin: "2px 0 4px 22px",
  },
  gradeBadge: {
    fontWeight: "500",
    color: "#2C2C2C",
    fontSize: "12px",
    marginLeft: "4px",
  },
  subLabel: {
    fontSize: "0.78rem",
    fontWeight: "600",
    color: "#4A4A4A",
    display: "block",
    marginBottom: "2px",
  },
  bulletItem: {
    fontSize: "0.78rem",
    lineHeight: "1.4",
    color: "#4A4A4A",
    paddingLeft: "6px",
    marginBottom: "2px",
  },
  skillBlock: {
    marginBottom: "3px",
  },
  skillCategory: {
    fontSize: "0.8rem",
    color: "#2C2C2C",
    display: "block",
  },
  skillSubtext: {
    fontSize: "0.73rem",
    color: "#777777",
    fontStyle: "italic",
    paddingLeft: "10px",
  },
  techText: {
    fontSize: "0.73rem",
    color: "#666666",
    fontStyle: "italic",
    marginTop: "2px",
  },
};
