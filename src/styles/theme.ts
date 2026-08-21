// src/styles/theme.ts
import React from "react";

export const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
    color: "#eceff4",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  },
  card: {
    backgroundColor: "#3b4252",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "16px",
    border: "1px solid #434c5e",
  },
  cardHeader: {
    backgroundColor: "#3b4252",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "16px",
    border: "1px solid #434c5e",
    gridColumn: "1 / -1",
  },
  twoColumn: {
    gridColumn: "1 / -1",
  },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
  input: {
    backgroundColor: "#2e3440",
    border: "1px solid #434c5e",
    color: "#fff",
    padding: "8px",
    borderRadius: "4px",
  },
  btn: {
    backgroundColor: "#4c566a",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  tagBadge: {
    backgroundColor: "#2e3440",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "0.8rem",
  },
  tagChip: {
    border: "none",
    padding: "6px 12px",
    borderRadius: "12px",
    fontSize: "0.8rem",
    cursor: "pointer",
  },
  inventoryRow: {
    padding: "8px",
    borderBottom: "1px solid #434c5e",
    fontSize: "0.9rem",
  },
  templateCard: {
    padding: "12px",
    border: "2px solid",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#2e3440",
  },
  printTopBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    backgroundColor: "#242933",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
};
