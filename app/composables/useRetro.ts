export function useRetro() {
  const { locale } = useI18n();
  const nl = computed(() => locale.value === "nl");
  const skin = useState("retro-skin", () => "blue");
  const t = (en: string, dutch: string) => (nl.value ? dutch : en);
  const menu = computed(
    () =>
      [
        ["Home", "/"],
        [t("Projects", "Projecten"), "/projects/"],
        ["Weblog", "/blog/"],
        [t("About me", "Over mij"), "/about/"],
        ["Contact", "/contact/"],
      ] as const,
  );
  return { nl, skin, t, menu };
}
