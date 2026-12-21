export function useBlogText() {
  const { nl } = useRetro();
  const { data: translations } = useAsyncData("blog-nl-titles", () =>
    queryCollection("blogNl").select("path", "title", "description").all(),
  );
  return (post: { path: string; title: string; description: string }) => {
    const translation = nl.value
      ? translations.value?.find((item) => item.path === "/nl" + post.path)
      : undefined;
    return translation ?? post;
  };
}
