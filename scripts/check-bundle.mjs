
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = 'dist/assets';

const BUDGETS = {
  js: 300 * 1024,
  css: 50 * 1024,
};

async function checkBundle() {
  const files = await readdir(DIST_DIR);

  let failed = false;

  for (const file of files) {
    const extension = path.extname(file).slice(1);

    if (!Object.hasOwn(BUDGETS, extension)) {
      continue;
    }

    const filePath = path.join(DIST_DIR, file);
    const { size } = await stat(filePath);
    const budget = BUDGETS[extension];

    console.log(
      `${file}: ${(size / 1024).toFixed(2)} KB / ${(budget / 1024).toFixed(0)} KB`
    );

    if (size > budget) {
      console.error(`BUNDLE BUDGET EXCEEDED: ${file}`);
      failed = true;
    }
  }

  if (failed) {
    process.exit(1);
  }

  console.log('Bundle size checks passed.');
}

checkBundle().catch(error => {
  console.error(error);
  process.exit(1);
});
