// One place that maps a verdict / risk level to colours + label, used everywhere.
export const verdictStyle = {
  LEGIT:      { label: "Legit",      text: "text-success",     soft: "bg-success/10 text-success border-success/30",             stroke: "var(--success)" },
  SUSPICIOUS: { label: "Suspicious", text: "text-warning",     soft: "bg-warning/10 text-warning border-warning/30",             stroke: "var(--warning)" },
  SCAM:       { label: "Scam",       text: "text-destructive", soft: "bg-destructive/10 text-destructive border-destructive/30", stroke: "var(--destructive)" },
};

export const riskStyle = {
  LOW:               { ...verdictStyle.LEGIT,      label: "Low risk" },
  MODERATE:          { ...verdictStyle.SUSPICIOUS, label: "Moderate risk" },
  HIGH:              { ...verdictStyle.SCAM,       label: "High risk" },
  INSUFFICIENT_DATA: { label: "Not enough data", text: "text-muted-foreground", soft: "bg-muted text-muted-foreground border-border", stroke: "var(--muted-foreground)" },
};
