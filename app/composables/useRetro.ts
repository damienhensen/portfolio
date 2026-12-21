export function useRetro() {
  const nl = useState("retro-nl", () => true);
  const skin = useState("retro-skin", () => "blue");
  const t = (en: string, dutch: string) => (nl.value ? dutch : en);
  const menu = computed(
    () =>
      [
        ["Home", "/"],
        [t("Projects", "Projecten"), "/projects"],
        ["Weblog", "/blog"],
        [t("About me", "Over mij"), "/about"],
        ["Contact", "mailto:damhen80@gmail.com"],
      ] as const,
  );
  return { nl, skin, t, menu };
}
