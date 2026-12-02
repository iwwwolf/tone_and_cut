export function asset(file) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(file)) return file;
  return (
    import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + file.replace(/^\//, "")
  );
}
