export const names = [
  "Technical Architect",
  "Software Engineer",
  "Project Manager",
  "QA / Code Reviewer",
  "DevOps Engineer",
  "Captain",
];
export function search(query: string, role: number) {
  const words =
    query
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.filter(
        (w) =>
          w.length > 2 &&
          ![
            "the",
            "who",
            "what",
            "how",
            "does",
            "are",
            "for",
            "and",
            "can",
            "about",
            "with",
            "which",
            "why",
            "this",
            "has",
            "you",
          ].includes(w),
      ) ?? [];
  return __roles__
    .flatMap(({ file, text }, i) => {
      if (role !== -1 && i !== role) return [];
      const named = query.toLowerCase().includes(names[i].toLowerCase());
      return text
        .split(/^## /m)
        .slice(1)
        .flatMap((section) => {
          const [heading, ...lines] = section.split(/\r?\n/);
          return lines
            .filter((line) => line.trim() && !line.startsWith("Read ["))
            .map((line) => {
              const excerpt = line
                .replace(/^(- |\d+\. )/, "")
                .replaceAll("**", "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
              const score =
                words.filter((word) => excerpt.toLowerCase().includes(word))
                  .length + (named && heading === "Purpose" ? 5 : 0);
              return { score, excerpt, heading, file, i };
            });
        });
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
