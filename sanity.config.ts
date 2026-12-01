import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./sanity/schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "19umjbg2";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "language-albayt-studio",
  title: "لوحة إدارة مقالات لغة البيت",
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("إدارة المحتوى")
          .items([
            S.documentTypeListItem("post").title("المقالات"),
          ]),
    }),
  ],
});