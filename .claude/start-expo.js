// Wrapper to launch Expo CLI with correct Windows path handling
const { pathToFileURL } = require('url');
const path = require('path');

// Set working directory to project root
const projectRoot = path.resolve(__dirname, '..');
process.chdir(projectRoot);

// Load and run expo CLI
require(path.join(projectRoot, 'node_modules', 'expo', 'bin', 'cli'));
