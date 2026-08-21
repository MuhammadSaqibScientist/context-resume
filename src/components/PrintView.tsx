import { MasterResumeData, BuildConfiguration } from "../types/resume";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";
import { TechTemplate } from "./templates/TechTemplate";
import { styles } from "../styles/theme";

interface Props {
  data: MasterResumeData;
  config: BuildConfiguration;
  onBack: () => void;
}

export function PrintView({ data, config, onBack }: Props) {
  const selectedImage = data.profile.images.find(
    (img) => img.id === config.selectedImageId,
  );

  // Filter items matching active tags
  const shouldInclude = (tags: string[]) => {
    if (config.activeTags.length === 0) return true;
    return tags.some((t) => config.activeTags.includes(t));
  };

  const filteredExperiences = data.experiences.filter((exp) =>
    shouldInclude(exp.tags),
  );
  const filteredProjects = data.projects.filter((proj) =>
    shouldInclude(proj.tags),
  );
  const filteredCertificates = data.certificates.filter((cert) =>
    shouldInclude(cert.tags),
  );
  const filteredSkills = data.skills.filter((sk) => shouldInclude(sk.tags));
  const filteredEducation = (data.education || []).filter((edu) =>
    shouldInclude(edu.tags || []),
  );
  const filteredLanguages = (data.languages || []).filter((item) =>
    shouldInclude(item.tags || []),
  );
  const filteredInterests = (data.interests || []).filter((item) =>
    shouldInclude(item.tags || []),
  );

  const renderTemplate = () => {
    const props = {
      profile: data.profile,
      photoUrl: selectedImage?.url,
      experiences: filteredExperiences,
      projects: filteredProjects,
      certificates: filteredCertificates,
      skills: filteredSkills,
      education: filteredEducation,
      languages: filteredLanguages,
      interests: filteredInterests,
    };

    switch (config.selectedTemplate) {
      case "executive":
        return <ExecutiveTemplate {...props} />;
      case "tech":
        return <TechTemplate {...props} />;
      case "modern":
      default:
        return <ModernTemplate {...props} />;
    }
  };

  return (
    <div>
      {/* Top Floating Bar - Hidden during actual print */}
      <div className="no-print" style={styles.printTopBar}>
        <button style={styles.btn} onClick={onBack}>
          ← Back to Selection
        </button>
        <div>
          <span>
            Design: <strong>{config.selectedTemplate.toUpperCase()}</strong>
          </span>
        </div>
        <button
          style={{
            ...styles.btn,
            backgroundColor: "#a3be8c",
            color: "#2e3440",
            fontWeight: "bold",
          }}
          onClick={() => window.print()}
        >
          Print / Save as PDF
        </button>
      </div>

      {/* Pure Render Output */}
      <div className="print-area">{renderTemplate()}</div>
    </div>
  );
}
