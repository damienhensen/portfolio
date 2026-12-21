import { stories } from "~/constants/projects";

export function useProjectText() {
  const { nl, t } = useRetro();
  const language = computed(() => (nl.value ? "nl" : "en"));
  const paths = Object.keys(stories);
  function describe(project: {
    path: string;
    description: string;
    title: string;
  }) {
    const story = stories[project.path];
    const lang = language.value;
    return {
      order: story ? paths.indexOf(project.path) : paths.length,
      initials: story?.initials ?? project.title.slice(0, 2),
      color: story?.color ?? "#1954a3",
      summary: story?.summary[lang] ?? project.description,
      paragraphs: story?.paragraphs.map((p) => p[lang]) ?? [],
      results: story?.results?.map((row) => ({
        scenario: row.scenario[lang],
        outcome: row.outcome[lang],
      })),
      caption: (image: { src: string; alt: string }) =>
        story?.captions[image.src.split("/").pop()!]?.[lang] ?? image.alt,
    };
  }
  function projectType(type: string) {
    if (type === "School Assignment")
      return t("Course project", "Studieproject");
    if (type === "Personal Project")
      return t("Personal project", "Eigen project");
    return type;
  }
  return { describe, projectType };
}
