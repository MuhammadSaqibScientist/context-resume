import React from "react";
import {
  MasterResumeData,
  BuildConfiguration,
  TemplateId,
} from "../types/resume";
import { styles } from "../styles/theme";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";

interface Props {
  data: MasterResumeData;
  config: BuildConfiguration;
  onChangeConfig: (newConfig: BuildConfiguration) => void;
  onChangeData?: (newData: MasterResumeData) => void;
  onProceedToPrint: () => void;
}

export function BuildSelector({
  data,
  config,
  onChangeConfig,
  onChangeData,
  onProceedToPrint,
}: Props) {
  const toggleTag = (tag: string) => {
    const activeTags = config.activeTags.includes(tag)
      ? config.activeTags.filter((t) => t !== tag)
      : [...config.activeTags, tag];
    onChangeConfig({ ...config, activeTags });
  };

  const selectTemplate = (template: TemplateId) => {
    onChangeConfig({ ...config, selectedTemplate: template });
  };

  // Move an individual item UP or DOWN inside its array
  const moveItem = <T,>(
    listKey: keyof MasterResumeData,
    index: number,
    direction: "up" | "down",
  ) => {
    if (!onChangeData) return;
    const items = [...(data[listKey] as unknown as T[])];
    const targetIndex = direction === "up" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= items.length) return;

    // Swap array elements
    const temp = items[index];
    items[index] = items[targetIndex];
    items[targetIndex] = temp;

    onChangeData({
      ...data,
      [listKey]: items,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.twoColumn}>
        <h2>Page 2: Inventory Viewer & Target Setup</h2>
        <p style={{ color: "#d8dee9" }}>
          Review inventory, toggle role tags, choose design, and reorder items
          (first item prints at the top).
        </p>
      </div>

      <div style={styles.twoColumn}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "20px",
          }}
        >
          {/* Left Column: Full Readable Inventory */}
          <div>
            {/* Target Role Tag Matrix */}
            <section style={styles.card}>
              <h3>1. Active Target Role Tags</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {data.availableTags.map((tag) => {
                  const active = config.activeTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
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
            </section>

            {/* Readable Master Inventory with Item Reordering */}
            <section style={styles.card}>
              <h3>2. Reorder Items for Print</h3>

              {/* Education (Mandatory - Always Shown) */}
              <h4>Education (Mandatory)</h4>
              {(data.education || []).map((edu, idx) => (
                <div key={edu.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>
                    <strong>{edu.institution}</strong> — {edu.degree} (
                    {edu.period})
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("education", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === (data.education || []).length - 1}
                      onClick={() => moveItem("education", idx, "down")}
                      style={buttonStyle(
                        idx === (data.education || []).length - 1,
                      )}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Work Experiences */}
              <h4 style={{ marginTop: "16px" }}>Work Experience</h4>
              {data.experiences.map((exp, idx) => (
                <div key={exp.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>
                    <strong>{exp.role}</strong> — {exp.company} ({exp.period})
                    <div style={{ fontSize: "0.75rem", color: "#88c0d0" }}>
                      Tags: {exp.tags ? exp.tags.join(", ") : "None"}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("experiences", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === data.experiences.length - 1}
                      onClick={() => moveItem("experiences", idx, "down")}
                      style={buttonStyle(idx === data.experiences.length - 1)}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Certificates Section */}
              <h4 style={{ marginTop: "16px" }}>Certificates</h4>
              {(data.certificates || []).map((cert, idx) => (
                <div key={cert.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>
                    <strong>{cert.title}</strong> — {cert.issuer} ({cert.date})
                    <div style={{ fontSize: "0.75rem", color: "#88c0d0" }}>
                      Tags: {cert.tags ? cert.tags.join(", ") : "None"}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("certificates", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === (data.certificates || []).length - 1}
                      onClick={() => moveItem("certificates", idx, "down")}
                      style={buttonStyle(
                        idx === (data.certificates || []).length - 1,
                      )}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Projects */}
              <h4 style={{ marginTop: "16px" }}>Projects</h4>
              {(data.projects || []).map((proj, idx) => (
                <div key={proj.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>
                    <strong>{proj.title}</strong> — {proj.category}
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("projects", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === (data.projects || []).length - 1}
                      onClick={() => moveItem("projects", idx, "down")}
                      style={buttonStyle(
                        idx === (data.projects || []).length - 1,
                      )}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Languages (Mandatory) */}
              <h4 style={{ marginTop: "16px" }}>Languages (Mandatory)</h4>
              {(data.languages || []).map((lang, idx) => (
                <div key={lang.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>
                    <strong>{lang.name}</strong> — {lang.details}
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("languages", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === (data.languages || []).length - 1}
                      onClick={() => moveItem("languages", idx, "down")}
                      style={buttonStyle(
                        idx === (data.languages || []).length - 1,
                      )}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Interests (Mandatory) */}
              <h4 style={{ marginTop: "16px" }}>Interests (Mandatory)</h4>
              {(data.interests || []).map((item, idx) => (
                <div key={item.id} style={styles.inventoryRow}>
                  <div style={{ flexGrow: 1 }}>• {item.name}</div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      disabled={idx === 0}
                      onClick={() => moveItem("interests", idx, "up")}
                      style={buttonStyle(idx === 0)}
                    >
                      <ArrowBigUp size={16} />
                    </button>
                    <button
                      disabled={idx === (data.interests || []).length - 1}
                      onClick={() => moveItem("interests", idx, "down")}
                      style={buttonStyle(
                        idx === (data.interests || []).length - 1,
                      )}
                    >
                      <ArrowBigDown size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Right Column: Photo & Design Template Chooser */}
          <div>
            <section style={styles.card}>
              <h3>3. Selected Photo</h3>
              <select
                style={{ ...styles.input, width: "100%" }}
                value={config.selectedImageId || ""}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    selectedImageId: e.target.value || undefined,
                  })
                }
              >
                <option value="">No Photo</option>
                {data.profile.images.map((img) => (
                  <option key={img.id} value={img.id}>
                    {img.label}
                  </option>
                ))}
              </select>
            </section>

            <section style={styles.card}>
              <h3>4. CV Design Template</h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {[
                  {
                    id: "modern",
                    name: "Modern Minimalist",
                    desc: "Clean dual-column with accent borders",
                  },
                  {
                    id: "executive",
                    name: "Executive / Classic",
                    desc: "Serif typography and centered classic header",
                  },
                  {
                    id: "tech",
                    name: "Tech High-Density",
                    desc: "Monospace compact layout built for engineering",
                  },
                ].map((tmpl) => (
                  <div
                    key={tmpl.id}
                    onClick={() => selectTemplate(tmpl.id as TemplateId)}
                    style={{
                      ...styles.templateCard,
                      borderColor:
                        config.selectedTemplate === tmpl.id
                          ? "#88c0d0"
                          : "#434c5e",
                    }}
                  >
                    <strong>{tmpl.name}</strong>
                    <div style={{ fontSize: "0.75rem", color: "#d8dee9" }}>
                      {tmpl.desc}
                    </div>
                  </div>
                ))}
              </div>

              <button
                style={{
                  ...styles.btn,
                  width: "100%",
                  marginTop: "20px",
                  backgroundColor: "#a3be8c",
                  color: "#2e3440",
                }}
                onClick={onProceedToPrint}
              >
                Proceed to Print View ➔
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

const buttonStyle = (isDisabled: boolean): React.CSSProperties => ({
  backgroundColor: "#4c566a",
  color: "#d8dee9",
  border: "none",
  padding: "4px 6px",
  borderRadius: "4px",
  cursor: isDisabled ? "not-allowed" : "pointer",
  opacity: isDisabled ? 0.3 : 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
