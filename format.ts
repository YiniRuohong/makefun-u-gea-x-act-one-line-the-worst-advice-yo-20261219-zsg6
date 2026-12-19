// Small formatting helpers shared by main.ts and selftest.ts.
export const formatCount = (n: number): string => `${n}/199 chars`;

// Keeps only the last two path segments: /output/entry.txt -> output/entry.txt.
export const formatPath = (p: string): string => {
  const parts = p.split(/[\\/]+/).filter(Boolean);
  return parts.slice(-2).join("/");
};

// Wraps a label in brackets for terminal output.
export const tag = (name: string): string => `[${name}]`;
