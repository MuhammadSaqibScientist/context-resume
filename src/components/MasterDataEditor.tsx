import React, { useState } from "react";
import {
  MasterResumeData,
  ProfileImage,
  ExperienceItem,
  ProjectItem,
  CertificateItem,
  SkillItem,
  EducationItem,
  SimpleItem,
} from "../types/resume";
import { styles } from "../styles/theme";

interface Props {
  data: MasterResumeData;
  onSave: (newData: MasterResumeData) => void;
}

export function MasterDataEditor({ data, onSave }: Props) {
  const [formData, setFormData] = useState<MasterResumeData>(data);
  const [newTagInput, setNewTagInput] = useState("");

  // Helper to persist changes
  const updateData = (updated: MasterResumeData) => {
    setFormData(updated);
    onSave(updated);
  };

  // --- PROFILE UPDATES ---
  const updateProfile = (field: string, value: any) => {
    const updated = {
      ...formData,
      profile: { ...formData.profile, [field]: value },
    };
    updateData(updated);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const newImg: ProfileImage = {
        id: `img-${Date.now()}`,
        label: file.name,
        url: reader.result as string,
      };
      const updatedImages = [...(formData.profile.images || []), newImg];
      updateProfile("images", updatedImages);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (id: string) => {
    const updatedImages = formData.profile.images.filter(
      (img) => img.id !== id,
    );
    updateProfile("images", updatedImages);
  };

  // --- TAG TAXONOMY ---
  const addGlobalTag = () => {
    if (!newTagInput.trim()) return;
    const tag = newTagInput.trim().toLowerCase();
    if (!formData.availableTags.includes(tag)) {
      updateData({
        ...formData,
        availableTags: [...formData.availableTags, tag],
      });
    }
    setNewTagInput("");
  };

  const removeGlobalTag = (tagToRemove: string) => {
    updateData({
      ...formData,
      availableTags: formData.availableTags.filter((t) => t !== tagToRemove),
    });
  };

  // Helper toggle for item tags
  const toggleItemTag = (currentTags: string[], tag: string): string[] => {
    return currentTags.includes(tag)
      ? currentTags.filter((t) => t !== tag)
      : [...currentTags, tag];
  };

  // --- EXPERIENCE CRUD ---
  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: "New Position",
      company: "Company Name",
      location: "Location",
      period: "202X - Present",
      achievements: ["Key accomplishment or deliverable"],
      tags: [],
    };
    updateData({ ...formData, experiences: [newExp, ...formData.experiences] });
  };

  const updateExperience = (
    id: string,
    field: keyof ExperienceItem,
    value: any,
  ) => {
    const updated = formData.experiences.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp,
    );
    updateData({ ...formData, experiences: updated });
  };

  const deleteExperience = (id: string) => {
    updateData({
      ...formData,
      experiences: formData.experiences.filter((exp) => exp.id !== id),
    });
  };

  // --- PROJECT CRUD ---
  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      category: "Web / Systems",
      description: "Brief project overview and goal.",
      techStack: ["React", "TypeScript"],
      highlights: ["Key feature implemented"],
      tags: [],
    };
    updateData({ ...formData, projects: [newProj, ...formData.projects] });
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: any) => {
    const updated = formData.projects.map((proj) =>
      proj.id === id ? { ...proj, [field]: value } : proj,
    );
    updateData({ ...formData, projects: updated });
  };

  const deleteProject = (id: string) => {
    updateData({
      ...formData,
      projects: formData.projects.filter((p) => p.id !== id),
    });
  };

  // --- LANGUAGES CRUD ---
  const addLanguage = () => {
    const newItem: SimpleItem = {
      id: `lang-${Date.now()}`,
      name: "",
      details: "",
      tags: [],
    };
    updateData({
      ...formData,
      languages: [newItem, ...(formData.languages || [])],
    });
  };

  const updateLanguage = (id: string, field: keyof SimpleItem, value: any) => {
    const updated = (formData.languages || []).map((lang) =>
      lang.id === id ? { ...lang, [field]: value } : lang,
    );
    updateData({ ...formData, languages: updated });
  };

  const deleteLanguage = (id: string) => {
    updateData({
      ...formData,
      languages: (formData.languages || []).filter((lang) => lang.id !== id),
    });
  };

  // --- INTERESTS CRUD ---
  const addInterest = () => {
    const newItem: SimpleItem = {
      id: `int-${Date.now()}`,
      name: "",
      details: "",
      tags: [],
    };
    updateData({
      ...formData,
      interests: [newItem, ...(formData.interests || [])],
    });
  };

  const updateInterest = (id: string, field: keyof SimpleItem, value: any) => {
    const updated = (formData.interests || []).map((int) =>
      int.id === id ? { ...int, [field]: value } : int,
    );
    updateData({ ...formData, interests: updated });
  };

  const deleteInterest = (id: string) => {
    updateData({
      ...formData,
      interests: (formData.interests || []).filter((int) => int.id !== id),
    });
  };

  // --- EDUCATION CRUD ---
  const addEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: "Bachelor of Science",
      institution: "University Name",
      location: "Location",
      period: "2020 - 2024",
      details: "Major coursework or distinction",
      grade: "3.12/4.00",
      tags: [],
    };
    updateData({ ...formData, education: [newEdu, ...formData.education] });
  };

  const updateEducation = (
    id: string,
    field: keyof EducationItem,
    value: any,
  ) => {
    const updated = formData.education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu,
    );
    updateData({ ...formData, education: updated });
  };

  const deleteEducation = (id: string) => {
    updateData({
      ...formData,
      education: formData.education.filter((e) => e.id !== id),
    });
  };

  // --- CERTIFICATE CRUD ---
  const addCertificate = () => {
    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: "Certification Name",
      issuer: "Issuing Organization",
      date: "202X",
      tags: [],
    };
    updateData({
      ...formData,
      certificates: [newCert, ...formData.certificates],
    });
  };

  const updateCertificate = (
    id: string,
    field: keyof CertificateItem,
    value: any,
  ) => {
    const updated = formData.certificates.map((cert) =>
      cert.id === id ? { ...cert, [field]: value } : cert,
    );
    updateData({ ...formData, certificates: updated });
  };

  const deleteCertificate = (id: string) => {
    updateData({
      ...formData,
      certificates: formData.certificates.filter((c) => c.id !== id),
    });
  };

  // --- SKILL CRUD ---
  const addSkill = () => {
    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      category: "Engineering",
      name: "Skill Name",
      details: "Proficiency / Frameworks",
      tags: [],
    };
    updateData({ ...formData, skills: [...formData.skills, newSkill] });
  };

  const updateSkill = (id: string, field: keyof SkillItem, value: any) => {
    const updated = formData.skills.map((sk) =>
      sk.id === id ? { ...sk, [field]: value } : sk,
    );
    updateData({ ...formData, skills: updated });
  };

  const deleteSkill = (id: string) => {
    updateData({
      ...formData,
      skills: formData.skills.filter((sk) => sk.id !== id),
    });
  };

  return (
    <div style={styles.container}>
      {/* GLOBAL TAXONOMY TAGS */}
      <section style={styles.cardHeader}>
        <h3>Global Taxonomy Tags</h3>
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          <input
            style={styles.input}
            placeholder="New taxonomy tag (e.g. laravel, react, linux)"
            value={newTagInput}
            onChange={(e) => setNewTagInput(e.target.value)}
          />
          <button style={styles.btn} onClick={addGlobalTag}>
            Add Tag
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {formData.availableTags.map((tag) => (
            <span key={tag} style={styles.tagBadge}>
              #{tag}
              <button
                onClick={() => removeGlobalTag(tag)}
                style={{
                  background: "#00000050",
                  border: "none",
                  color: "#bf313a",
                  marginLeft: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  padding: "6px 12px",
                  borderRadius: "4px",
                }}
              >
                X
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* 1. PERSONAL INFO & PROFILE PHOTOS */}
      <section style={styles.card}>
        <h3>1. Personal Info & Profile Photos</h3>

        <div style={itemCardStyle}>
          <div style={styles.grid2}>
            {/* Full Name */}
            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                style={styles.input}
                placeholder="e.g. John Doe"
                value={formData.profile?.name || ""}
                onChange={(e) => updateProfile("name", e.target.value)}
              />
            </div>

            {/* Professional Title */}
            <div>
              <label style={labelStyle}>Professional Title</label>
              <input
                style={styles.input}
                placeholder="e.g. Systems & Software Engineer"
                value={formData.profile?.title || ""}
                onChange={(e) => updateProfile("title", e.target.value)}
              />
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>Email</label>
              <input
                style={styles.input}
                placeholder="e.g. john@example.com"
                value={formData.profile?.email || ""}
                onChange={(e) => updateProfile("email", e.target.value)}
              />
            </div>

            {/* Phone */}
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                style={styles.input}
                placeholder="e.g. +1 234 567 890"
                value={formData.profile?.phone || ""}
                onChange={(e) => updateProfile("phone", e.target.value)}
              />
            </div>

            {/* Location */}
            <div>
              <label style={labelStyle}>Location</label>
              <input
                style={styles.input}
                placeholder="e.g. San Francisco, CA"
                value={formData.profile?.location || ""}
                onChange={(e) => updateProfile("location", e.target.value)}
              />
            </div>

            {/* GitHub URL */}
            <div>
              <label style={labelStyle}>GitHub URL</label>
              <input
                style={styles.input}
                placeholder="e.g. https://github.com/username"
                value={formData.profile?.github || ""}
                onChange={(e) => updateProfile("github", e.target.value)}
              />
            </div>

            {/* LinkedIn URL */}
            <div>
              <label style={labelStyle}>LinkedIn URL</label>
              <input
                style={styles.input}
                placeholder="e.g. https://linkedin.com/in/username"
                value={formData.profile?.linkedin || ""}
                onChange={(e) => updateProfile("linkedin", e.target.value)}
              />
            </div>
          </div>

          {/* Summary Field */}
          <div style={{ marginTop: "8px" }}>
            <label style={labelStyle}>Professional Summary</label>
            <textarea
              style={{
                ...styles.input,
                width: "calc(100% - 28px)",
                height: "70px",
              }}
              placeholder="Brief professional summary..."
              value={formData.profile?.summary || ""}
              onChange={(e) => updateProfile("summary", e.target.value)}
            />
          </div>

          {/* PROFILE PICTURES INVENTORY */}
          <div style={{ marginTop: "16px" }}>
            <label style={labelStyle}>
              Profile Pictures Gallery (
              {(formData.profile?.images || []).length})
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                color: "#d8dee9",
                marginTop: "4px",
                marginBottom: "12px",
                display: "block",
              }}
            />
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {(formData.profile?.images || []).map((img) => (
                <div
                  key={img.id}
                  style={{ textAlign: "center", position: "relative" }}
                >
                  <img
                    src={img.url}
                    alt={img.label}
                    style={{
                      width: "70px",
                      height: "70px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #88c0d0",
                    }}
                  />
                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "#d8dee9",
                      marginTop: "4px",
                    }}
                  >
                    {img.label}
                  </div>
                  <button
                    onClick={() => removeImage(img.id)}
                    style={{
                      ...deleteBtnStyle,
                      marginTop: "4px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDUCATION */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>2. Education ({(formData.education || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addEducation}
          >
            + Add Education
          </button>
        </div>

        {(formData.education || []).map((edu) => (
          <div key={edu.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              {/* Degree Field */}
              <div>
                <label style={labelStyle}>Degree / Program</label>
                <input
                  style={styles.input}
                  placeholder="e.g. BS Computer Science / ICS"
                  value={edu.degree || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "degree", e.target.value)
                  }
                />
              </div>

              {/* Institution Field */}
              <div>
                <label style={labelStyle}>Institution / Board</label>
                <input
                  style={styles.input}
                  placeholder="e.g. IIUI / BISE Rawalpindi"
                  value={edu.institution || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "institution", e.target.value)
                  }
                />
              </div>

              {/* Period Field */}
              <div>
                <label style={labelStyle}>Period / Status</label>
                <input
                  style={styles.input}
                  placeholder="e.g. 2020 – 2024"
                  value={edu.period || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "period", e.target.value)
                  }
                />
              </div>

              {/* Location Field */}
              <div>
                <label style={labelStyle}>Location</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Islamabad, Pakistan"
                  value={edu.location || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "location", e.target.value)
                  }
                />
              </div>

              {/* CGPA / Grade Field */}
              <div>
                <label style={labelStyle}>CGPA / Marks / Grade</label>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="e.g. CGPA: 3.75/4.00 or 88%"
                  value={edu.grade || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "grade", e.target.value)
                  }
                />
              </div>
              {/* Details Field  */}
              <div>
                <label style={labelStyle}>Details / Key Modules</label>
                <textarea
                  style={{
                    ...styles.input,
                    width: "calc(100% - 28px)",
                    height: "60px",
                  }}
                  placeholder="e.g. Specialized in Distributed Systems, Data Structures, Algorithms..."
                  value={edu.details || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, "details", e.target.value)
                  }
                />
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteEducation(edu.id)}
            >
              Delete Education
            </button>
          </div>
        ))}
      </section>
      {/* 3. WORK EXPERIENCE */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>3. Work Experience ({(formData.experiences || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addExperience}
          >
            + Add Experience
          </button>
        </div>

        {(formData.experiences || []).map((exp) => (
          <div key={exp.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              {/* Role Field */}
              <div>
                <label style={labelStyle}>Role / Position</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Senior Software Engineer"
                  value={exp.role || ""}
                  onChange={(e) =>
                    updateExperience(exp.id, "role", e.target.value)
                  }
                />
              </div>

              {/* Company Field */}
              <div>
                <label style={labelStyle}>Company</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Acme Corp"
                  value={exp.company || ""}
                  onChange={(e) =>
                    updateExperience(exp.id, "company", e.target.value)
                  }
                />
              </div>

              {/* Period Field */}
              <div>
                <label style={labelStyle}>Period / Dates</label>
                <input
                  style={styles.input}
                  placeholder="e.g. 2022 - Present"
                  value={exp.period || ""}
                  onChange={(e) =>
                    updateExperience(exp.id, "period", e.target.value)
                  }
                />
              </div>

              {/* Location Field */}
              <div>
                <label style={labelStyle}>Location</label>
                <input
                  style={styles.input}
                  placeholder="e.g. San Francisco, CA / Remote"
                  value={exp.location || ""}
                  onChange={(e) =>
                    updateExperience(exp.id, "location", e.target.value)
                  }
                />
              </div>
            </div>

            {/* Achievements / Bullets */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>
                Bullet Achievements (One per line)
              </label>
              <textarea
                style={{
                  ...styles.input,
                  width: "calc(100% - 28px)",
                  height: "240px",
                }}
                placeholder="Key achievement or responsibility..."
                value={(exp.achievements || []).join("\n")}
                onChange={(e) =>
                  updateExperience(
                    exp.id,
                    "achievements",
                    e.target.value.split("\n"),
                  )
                }
              />
            </div>

            {/* Tags Selection */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Attach Taxonomy Tags:</label>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                {(formData.availableTags || []).map((tag) => {
                  const active = (exp.tags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() =>
                        updateExperience(
                          exp.id,
                          "tags",
                          toggleItemTag(exp.tags || [], tag),
                        )
                      }
                      style={{
                        ...styles.tagChip,
                        backgroundColor: active ? "#88c0d0" : "#2e3440",
                        color: active ? "#2e3440" : "#d8dee9",
                      }}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteExperience(exp.id)}
            >
              Delete Experience
            </button>
          </div>
        ))}
      </section>

      {/* 4. PROJECTS */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>4. Projects ({(formData.projects || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addProject}
          >
            + Add Project
          </button>
        </div>

        {(formData.projects || []).map((proj) => (
          <div key={proj.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              {/* Project Title Field */}
              <div>
                <label style={labelStyle}>Project Title</label>
                <input
                  style={styles.input}
                  placeholder="Project Title"
                  value={proj.title}
                  onChange={(e) =>
                    updateProject(proj.id, "title", e.target.value)
                  }
                />
              </div>

              {/* Category Field */}
              <div>
                <label style={labelStyle}>Category</label>
                <input
                  style={styles.input}
                  placeholder="Category (e.g. Systems Research, Web App)"
                  value={proj.category}
                  onChange={(e) =>
                    updateProject(proj.id, "category", e.target.value)
                  }
                />
              </div>
            </div>

            {/* Description Field */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Description</label>
              <textarea
                style={{
                  ...styles.input,
                  width: "calc(100% - 28px)",
                  height: "160px",
                }}
                placeholder="Description"
                value={proj.description}
                onChange={(e) =>
                  updateProject(proj.id, "description", e.target.value)
                }
              />
            </div>

            {/* Tech Stack Field */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Tech Stack</label>
              <input
                style={{ ...styles.input, width: "calc(100% - 28px)" }}
                placeholder="Tech Stack (comma separated, e.g. C, Linux, React)"
                value={proj.techStack.join(", ")}
                onChange={(e) =>
                  updateProject(
                    proj.id,
                    "techStack",
                    e.target.value.split(",").map((s) => s.trim()),
                  )
                }
              />
            </div>

            {/* Tags Selection */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Attach Taxonomy Tags:</label>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                {formData.availableTags.map((tag) => {
                  const active = proj.tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() =>
                        updateProject(
                          proj.id,
                          "tags",
                          toggleItemTag(proj.tags, tag),
                        )
                      }
                      style={{
                        ...styles.tagChip,
                        backgroundColor: active ? "#88c0d0" : "#2e3440",
                        color: active ? "#2e3440" : "#d8dee9",
                      }}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteProject(proj.id)}
            >
              Delete Project
            </button>
          </div>
        ))}
      </section>

      {/* 5. CERTIFICATES */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>5. Certificates ({(formData.certificates || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addCertificate}
          >
            + Add Certificate
          </button>
        </div>

        {(formData.certificates || []).map((cert) => (
          <div key={cert.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              {/* Certificate Title Field */}
              <div>
                <label style={labelStyle}>Certificate Title</label>
                <input
                  style={styles.input}
                  placeholder="e.g. AWS Certified Solutions Architect"
                  value={cert.title || ""}
                  onChange={(e) =>
                    updateCertificate(cert.id, "title", e.target.value)
                  }
                />
              </div>

              {/* Issuer Field */}
              <div>
                <label style={labelStyle}>Issuer</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Amazon Web Services / Coursera"
                  value={cert.issuer || ""}
                  onChange={(e) =>
                    updateCertificate(cert.id, "issuer", e.target.value)
                  }
                />
              </div>

              {/* Date / Year Field */}
              <div>
                <label style={labelStyle}>Date / Year</label>
                <input
                  style={styles.input}
                  placeholder="e.g. 2023 / Issued Nov 2023"
                  value={cert.date || ""}
                  onChange={(e) =>
                    updateCertificate(cert.id, "date", e.target.value)
                  }
                />
              </div>
            </div>

            {/* Tags Selection */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Attach Taxonomy Tags:</label>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                {(formData.availableTags || []).map((tag) => {
                  const active = (cert.tags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() =>
                        updateCertificate(
                          cert.id,
                          "tags",
                          toggleItemTag(cert.tags || [], tag),
                        )
                      }
                      style={{
                        ...styles.tagChip,
                        backgroundColor: active ? "#88c0d0" : "#2e3440",
                        color: active ? "#2e3440" : "#d8dee9",
                      }}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteCertificate(cert.id)}
            >
              Delete Certificate
            </button>
          </div>
        ))}
      </section>
      {/* 6. SKILLS */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>6. Skills ({(formData.skills || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addSkill}
          >
            + Add Skill
          </button>
        </div>

        {(formData.skills || []).map((sk) => (
          <div key={sk.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              {/* Category Field */}
              <div>
                <label style={labelStyle}>Category</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Frontend, Systems, DevOps"
                  value={sk.category || ""}
                  onChange={(e) =>
                    updateSkill(sk.id, "category", e.target.value)
                  }
                />
              </div>

              {/* Skill Name Field */}
              <div>
                <label style={labelStyle}>Skill Name</label>
                <input
                  style={styles.input}
                  placeholder="e.g. React, C++, Docker"
                  value={sk.name || ""}
                  onChange={(e) => updateSkill(sk.id, "name", e.target.value)}
                />
              </div>
            </div>

            {/* Details Field */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Details / Sub-skills</label>
              <input
                style={{ ...styles.input, width: "calc(100% - 28px)" }}
                placeholder="e.g. Memory alignment, REST APIs, Redux Toolkit"
                value={sk.details || ""}
                onChange={(e) => updateSkill(sk.id, "details", e.target.value)}
              />
            </div>

            {/* Tags Selection */}
            <div style={{ marginTop: "8px" }}>
              <label style={labelStyle}>Attach Taxonomy Tags:</label>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                {(formData.availableTags || []).map((tag) => {
                  const active = (sk.tags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() =>
                        updateSkill(
                          sk.id,
                          "tags",
                          toggleItemTag(sk.tags || [], tag),
                        )
                      }
                      style={{
                        ...styles.tagChip,
                        backgroundColor: active ? "#88c0d0" : "#2e3440",
                        color: active ? "#2e3440" : "#d8dee9",
                      }}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteSkill(sk.id)}
            >
              Delete Skill
            </button>
          </div>
        ))}
      </section>

      {/* 7. INTERESTS */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>7. Interests ({(formData.interests || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addInterest}
          >
            + Add Interest
          </button>
        </div>

        {(formData.interests || []).map((int) => (
          <div key={int.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              <div>
                <label style={labelStyle}>Interest / Hobby</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Linux Kernel Dev / Calisthenics"
                  value={int.name || ""}
                  onChange={(e) =>
                    updateInterest(int.id, "name", e.target.value)
                  }
                />
              </div>

              <div>
                <label style={labelStyle}>Additional Detail (Optional)</label>
                <input
                  style={styles.input}
                  placeholder="e.g. eBPF, Planche & Lever progressions"
                  value={int.details || ""}
                  onChange={(e) =>
                    updateInterest(int.id, "details", e.target.value)
                  }
                />
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteInterest(int.id)}
            >
              Delete Interest
            </button>
          </div>
        ))}
      </section>
      {/* 8. LANGUAGES */}
      <section style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h3>8. Languages ({(formData.languages || []).length})</h3>
          <button
            style={{
              ...styles.btn,
              backgroundColor: "#a3be8c",
              color: "#2e3440",
            }}
            onClick={addLanguage}
          >
            + Add Language
          </button>
        </div>

        {(formData.languages || []).map((lang) => (
          <div key={lang.id} style={itemCardStyle}>
            <div style={styles.grid2}>
              <div>
                <label style={labelStyle}>Language</label>
                <input
                  style={styles.input}
                  placeholder="e.g. English / Urdu"
                  value={lang.name || ""}
                  onChange={(e) =>
                    updateLanguage(lang.id, "name", e.target.value)
                  }
                />
              </div>

              <div>
                <label style={labelStyle}>Proficiency / Level</label>
                <input
                  style={styles.input}
                  placeholder="e.g. Native / Professional Working"
                  value={lang.details || ""}
                  onChange={(e) =>
                    updateLanguage(lang.id, "details", e.target.value)
                  }
                />
              </div>
            </div>

            <button
              style={{ ...deleteBtnStyle, marginTop: "12px" }}
              onClick={() => deleteLanguage(lang.id)}
            >
              Delete Language
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

// Local Component Styles
const itemCardStyle: React.CSSProperties = {
  backgroundColor: "#2e3440",
  padding: "12px",
  borderRadius: "6px",
  marginTop: "12px",
  border: "1px solid #434c5e",
};

const labelStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  color: "#d8dee9",
  display: "block",
};

const deleteBtnStyle: React.CSSProperties = {
  backgroundColor: "#bf313a",
  color: "#fff",
  border: "none",
  padding: "4px 10px",
  borderRadius: "3px",
  fontSize: "0.75rem",
  cursor: "pointer",
};
