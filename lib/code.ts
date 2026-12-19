import fs from 'fs';
import path from 'path';

export const extractCodeFromFilePath = (filePath: string) => {
  const absolutePath = path.join(process.cwd(), filePath);
  const source = fs.readFileSync(absolutePath, 'utf-8');
  // Keep studio previews DRY while giving visitors a standalone React file.
  const surfaceImport = /import\s*\{\s*useSurface\s*\}\s*from\s*['"]\.\/use-surface['"];?/;
  if (!surfaceImport.test(source)) return source;
  const hook = fs.readFileSync(path.join(path.dirname(absolutePath), 'use-surface.ts'), 'utf-8');
  return source.replace(surfaceImport, () => hook.trim());
};
