//  Auto-run all tests across foldersimport fs from 'fs';
import path from 'path';
import { runTests } from '../utils/testRunner.js';

const rootFolders = ['easy', 'medium', 'hard'];

for (const folder of rootFolders) {
  const problems = fs.readdirSync(folder);
  for (const problem of problems) {
    const problemPath = path.join(folder, problem);
    const testFile = path.join(problemPath, 'test.js');
    if (fs.existsSync(testFile)) {
      console.log(`\nRunning tests for ${folder}/${problem}`);
      await import(`../${testFile}`);
    }
  }
}
