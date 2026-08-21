import {
  MasterResumeData,
  BuildConfiguration,
  TemplateId,
} from "../types/resume";
import { styles } from "../styles/theme";

interface Props {
  data: MasterResumeData;
  config: BuildConfiguration;
  onChangeConfig: (newConfig: BuildConfiguration) => void;
  onProceedToPrint: () => void;
}

export function BuildSelector({
  data,
  config,
  onChangeConfig,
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

  return (
    <div style={styles.container}>
      <div style={styles.twoColumn}>
        <h2>Page 2: Inventory Viewer & Target Setup</h2>
        <p style={{ color: "#d8dee9" }}>
          Review your complete inventory in clean text format, toggle relevant
          tags, choose photos, and select your CV design.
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

            {/* Readable Master Inventory */}
            <section style={styles.card}>
              <h3>2. Master Items Inventory</h3>
              <h4>Experiences ({data.experiences.length})</h4>
              {data.experiences.map((exp) => (
                <div key={exp.id} style={styles.inventoryRow}>
                  <strong>{exp.role}</strong> — {exp.company} ({exp.period})
                  <div style={{ fontSize: "0.8rem", color: "#88c0d0" }}>
                    Tags: {exp.tags.join(", ")}
                  </div>
                </div>
              ))}

              <h4 style={{ marginTop: "16px" }}>
                Education ({(data.education || []).length})
              </h4>
              {(data.education || []).map((edu) => (
                <div key={edu.id} style={styles.inventoryRow}>
                  <strong>{edu.institution}</strong> — {edu.degree} ({edu.grade}
                  ) ({edu.period})
                </div>
              ))}

              <h4 style={{ marginTop: "16px" }}>
                Certificates ({data.certificates.length})
              </h4>
              {data.certificates.map((cert) => (
                <div key={cert.id} style={styles.inventoryRow}>
                  <strong>{cert.title}</strong> — {cert.issuer} ({cert.date})
                </div>
              ))}
            </section>
          </div>

          {/* Right Column: Photo & Design Template Chooser */}
          <div>
            {/* Photo Selector */}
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

            {/* Template Gallery */}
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
