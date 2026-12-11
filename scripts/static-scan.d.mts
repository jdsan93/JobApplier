export interface Finding {
  file: string;
  line: number;
  pattern: string;
}

export function scanDirs(dirs: string[]): Finding[];
