export const place = (env: { TMPDIR?: string; TEMP?: string }, name: string) => {
  const tmp = env.TMPDIR ?? env.TEMP ?? "/tmp";
  const path = `${tmp.replace(/[\\/]+$/, "")}/mermaid/${name}.svg`;
  return { path, url: new URL(`file:///${path.replaceAll("\\", "/").replace(/^\/+/, "")}`).href };
};
