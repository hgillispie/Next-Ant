export interface Report {
  key: string;
  title: string;
  client: string;
  type: string;
  status: "draft" | "review" | "final" | "archived";
  progress: number;
  author: string;
  authorInitial: string;
  date: string;
  fileType: "pdf" | "xlsx" | "docx";
  pages: number;
}

export const reports: Report[] = [
  { key: "1", title: "Acme Corp — Fair Market Valuation", client: "Acme Corporation", type: "Valuation", status: "final", progress: 100, author: "Sarah Chen", authorInitial: "S", date: "2026-03-28", fileType: "pdf", pages: 42 },
  { key: "2", title: "Globex Industries — Purchase Price Allocation", client: "Globex Industries", type: "Transaction Advisory", status: "review", progress: 85, author: "James Miller", authorInitial: "J", date: "2026-03-25", fileType: "pdf", pages: 38 },
  { key: "3", title: "Q1 2026 Market Analysis — Industrial Sector", client: "Internal", type: "Market Research", status: "final", progress: 100, author: "Emily Park", authorInitial: "E", date: "2026-03-22", fileType: "pdf", pages: 24 },
  { key: "4", title: "Wayne Enterprises — Goodwill Impairment Test", client: "Wayne Enterprises", type: "Valuation", status: "draft", progress: 45, author: "David Kim", authorInitial: "D", date: "2026-03-20", fileType: "docx", pages: 18 },
  { key: "5", title: "Initech LLC — Solvency Opinion", client: "Initech LLC", type: "Dispute Advisory", status: "review", progress: 72, author: "Sarah Chen", authorInitial: "S", date: "2026-03-18", fileType: "pdf", pages: 31 },
  { key: "6", title: "Umbrella Corp — Financial Due Diligence", client: "Umbrella Corp", type: "Transaction Advisory", status: "draft", progress: 30, author: "James Miller", authorInitial: "J", date: "2026-03-15", fileType: "xlsx", pages: 56 },
  { key: "7", title: "Oscorp — Intangible Asset Valuation", client: "Oscorp", type: "Valuation", status: "archived", progress: 100, author: "Emily Park", authorInitial: "E", date: "2026-02-28", fileType: "pdf", pages: 35 },
  { key: "8", title: "Stark Industries — Preliminary Engagement Letter", client: "Stark Industries", type: "M&A Advisory", status: "draft", progress: 15, author: "David Kim", authorInitial: "D", date: "2026-03-30", fileType: "docx", pages: 8 },
];

export const statusConfig: Record<string, { color: string; label: string }> = {
  draft: { color: "default", label: "Draft" },
  review: { color: "processing", label: "In Review" },
  final: { color: "success", label: "Final" },
  archived: { color: "warning", label: "Archived" },
};

export const reportTypeOptions = [
  { label: "All Types", value: "all" },
  { label: "Valuation", value: "Valuation" },
  { label: "Transaction Advisory", value: "Transaction Advisory" },
  { label: "Dispute Advisory", value: "Dispute Advisory" },
  { label: "M&A Advisory", value: "M&A Advisory" },
  { label: "Market Research", value: "Market Research" },
];
