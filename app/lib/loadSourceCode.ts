import fs from "fs";
import path from "path";

export interface SourceFile {
  name: string;
  language: string;
  content: string;
}

export function loadSourceCode(challengeId: string, slug: string): SourceFile[] {
  const baseDir = path.join(process.cwd(), "public", "demo", `${challengeId}-${slug}`);
  const files: SourceFile[] = [];

  const tryRead = (relPath: string, name: string, language: string) => {
    const fullPath = path.join(baseDir, relPath);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, "utf-8");
      files.push({ name, language, content });
    }
  };

  tryRead("index.html", "index.html", "html");
  tryRead("css/style.css", "style.css", "css");
  tryRead("js/script.js", "script.js", "javascript");

  return files;
}
