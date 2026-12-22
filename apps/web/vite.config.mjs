import tailwind from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
const root = new URL("../../engineering-playbook/", import.meta.url);
const roles = [
  "technical-architect",
  "software-engineer",
  "project-manager",
  "qa-code-reviewer",
  "devops-engineer",
];
export default {
  plugins: [tailwind()],
  define: {
    __roles__: JSON.stringify(
      roles.map((file) => ({
        file,
        text: readFileSync(new URL("agents/" + file + ".md", root), "utf8"),
      })).concat({
        file: "captain/about",
        text: readFileSync(new URL("../captain/about.md", root), "utf8")
          .replace(/^# /, "## "),
      }),
    ),
  },
};
