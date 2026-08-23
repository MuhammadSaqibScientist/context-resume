import { useState, useEffect } from "react";
import { MasterResumeData, BuildConfiguration } from "./types/resume";
import { loadMasterData, saveMasterData } from "./services/storage";
import { MasterDataEditor } from "./components/MasterDataEditor";
import { BuildSelector } from "./components/BuildSelector";
import { PrintView } from "./components/PrintView";
import { styles } from "./styles/theme";
import "./App.css";

export function App() {
  const [masterData, setMasterData] =
    useState<MasterResumeData>(loadMasterData);
  const [activePage, setActivePage] = useState<"editor" | "selector" | "print">(
    "editor",
  );

  const [buildConfig, setBuildConfig] = useState<BuildConfiguration>({
    selectedTemplate: "tech",
    selectedImageId: undefined,
    activeTags: [],
    manualIncludedIds: [],
    excludedIds: [],
  });

  // Automatically persist master data changes
  useEffect(() => {
    saveMasterData(masterData);
  }, [masterData]);

  const handleDataSave = (updatedData: MasterResumeData) => {
    setMasterData(updatedData);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#2e3440" }}>
      {/* Top Application Navigation (Hidden during actual print) */}
      <header className="no-print" style={styles.printTopBar}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <h1 style={{ margin: 0, fontSize: "1.2rem", color: "#88c0d0" }}>
            Context Resume
          </h1>
          <span
            style={{
              fontSize: "0.8rem",
              color: "#d8dee9",
              backgroundColor: "#3b4252",
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            Local-First Studio
          </span>
        </div>

        <nav style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setActivePage("editor")}
            style={{
              ...styles.btn,
              backgroundColor: activePage === "editor" ? "#88c0d0" : "#3b4252",
              color: activePage === "editor" ? "#2e3440" : "#eceff4",
              fontWeight: activePage === "editor" ? "bold" : "normal",
            }}
          >
            1. Master Data CRUD
          </button>

          <button
            onClick={() => setActivePage("selector")}
            style={{
              ...styles.btn,
              backgroundColor:
                activePage === "selector" ? "#88c0d0" : "#3b4252",
              color: activePage === "selector" ? "#2e3440" : "#eceff4",
              fontWeight: activePage === "selector" ? "bold" : "normal",
            }}
          >
            2. Target & Design Setup
          </button>

          <button
            onClick={() => setActivePage("print")}
            style={{
              ...styles.btn,
              backgroundColor: activePage === "print" ? "#a3be8c" : "#3b4252",
              color: activePage === "print" ? "#2e3440" : "#eceff4",
              fontWeight: activePage === "print" ? "bold" : "normal",
            }}
          >
            3. Print Preview
          </button>
        </nav>
      </header>

      {/* Page Routing */}
      <main>
        {activePage === "editor" && (
          <MasterDataEditor data={masterData} onSave={handleDataSave} />
        )}

        {activePage === "selector" && (
          <BuildSelector
            data={masterData}
            config={buildConfig}
            onChangeConfig={setBuildConfig}
            onChangeData={handleDataSave}
            onProceedToPrint={() => setActivePage("print")}
          />
        )}

        {activePage === "print" && (
          <PrintView
            data={masterData}
            config={buildConfig}
            onBack={() => setActivePage("selector")}
          />
        )}
      </main>
    </div>
  );
}

export default App;
