const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'build', 'contracts');
const destDir = path.join(__dirname, '..', 'client', 'src', 'contracts');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const filesToCopy = ['Voting.json'];

filesToCopy.forEach((file) => {
  const srcFile = path.join(srcDir, file);
  const destFile = path.join(destDir, file);

  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, destFile);
    console.log(`[OK] Successfully copied ${file} -> client/src/contracts/${file}`);
  } else {
    console.warn(`[WARN] Source artifact not found at ${srcFile}. Make sure to run 'truffle compile' first.`);
  }
});
