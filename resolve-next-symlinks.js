// resolve-next-symlinks.js
// Resolves symlinks in .next/node_modules/ that Amplify's bundler cannot handle.
// Only needed if Amplify build fails with EEXIST symlink error.
// See: https://github.com/aws-amplify/amplify-hosting/issues/4074
const fs = require('fs');
const path = require('path');

function resolveSymlinks(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) {
      try {
        const realPath = fs.realpathSync(fullPath);
        fs.unlinkSync(fullPath);
        fs.cpSync(realPath, fullPath, { recursive: true });
      } catch (err) {
        console.warn(`Warning: failed to resolve symlink ${fullPath}: ${err.message}`);
      }
    } else if (entry.isDirectory()) {
      resolveSymlinks(fullPath);
    }
  }
}

resolveSymlinks(path.join(__dirname, '.next', 'node_modules'));
