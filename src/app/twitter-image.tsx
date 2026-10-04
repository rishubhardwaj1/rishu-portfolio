export { default, size, contentType, alt } from "./opengraph-image";

// Must be a literal (not re-exported) for Next to recognize it — the Node
// entry of Next 14's bundled @vercel/og is broken on Windows, so edge only.
export const runtime = "edge";
