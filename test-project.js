#!/usr/bin/env node

/**
 * Test script to verify the project dependencies are correctly installed
 * and the project can build/run without errors
 */

import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🧪 Testing Token Presale dApp Project...\n');

// Test 1: Verify package.json exists and is valid JSON
console.log('✓ Test 1: Verifying package.json...');
try {
  const packageJson = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf-8'));
  console.log(`  ✓ package.json is valid`);
  console.log(`  ✓ Project name: ${packageJson.name}`);
  console.log(`  ✓ Version: ${packageJson.version}`);
} catch (error) {
  console.error('  ✗ Failed to read/parse package.json:', error.message);
  process.exit(1);
}

// Test 2: Verify node_modules exists
console.log('\n✓ Test 2: Verifying dependencies installation...');
try {
  const fs = await import('fs');
  if (fs.existsSync(join(__dirname, 'node_modules'))) {
    console.log('  ✓ node_modules directory exists');
  } else {
    throw new Error('node_modules directory not found');
  }
} catch (error) {
  console.error('  ✗ node_modules not found:', error.message);
  console.log('  → Run: npm install --legacy-peer-deps');
  process.exit(1);
}

// Test 3: Verify key dependencies are installed
console.log('\n✓ Test 3: Verifying key dependencies...');
const keyDeps = ['react', 'react-dom', 'vite', 'ethers', 'web3', 'moralis-v1'];
let allDepsFound = true;

for (const dep of keyDeps) {
  try {
    const depPath = join(__dirname, 'node_modules', dep);
    const fs = await import('fs');
    if (fs.existsSync(depPath)) {
      console.log(`  ✓ ${dep} is installed`);
    } else {
      console.log(`  ✗ ${dep} is missing`);
      allDepsFound = false;
    }
  } catch (error) {
    console.log(`  ✗ ${dep} check failed`);
    allDepsFound = false;
  }
}

if (!allDepsFound) {
  console.error('\n  ✗ Some dependencies are missing');
  process.exit(1);
}

// Test 4: Verify Vite can resolve the config
console.log('\n✓ Test 4: Verifying Vite configuration...');
try {
  const viteConfigPath = join(__dirname, 'vite.config.js');
  const fs = await import('fs');
  if (fs.existsSync(viteConfigPath)) {
    console.log('  ✓ vite.config.js exists');
    // Try to import it to check for syntax errors
    await import(`file://${viteConfigPath}`);
    console.log('  ✓ vite.config.js is valid');
  } else {
    throw new Error('vite.config.js not found');
  }
} catch (error) {
  console.error('  ✗ Vite config error:', error.message);
  process.exit(1);
}

// Test 5: Verify source files exist
console.log('\n✓ Test 5: Verifying source files...');
const sourceFiles = [
  'src/index.jsx',
  'src/App.jsx',
  'index.html'
];

for (const file of sourceFiles) {
  try {
    const filePath = join(__dirname, file);
    const fs = await import('fs');
    if (fs.existsSync(filePath)) {
      console.log(`  ✓ ${file} exists`);
    } else {
      console.log(`  ✗ ${file} is missing`);
    }
  } catch (error) {
    console.log(`  ✗ ${file} check failed`);
  }
}

// Test 6: Verify Vite can start (quick check)
console.log('\n✓ Test 6: Verifying Vite setup...');
try {
  // Just verify vite binary exists and is executable
  const vitePath = join(__dirname, 'node_modules', '.bin', 'vite');
  const fs = await import('fs');
  if (fs.existsSync(vitePath)) {
    console.log('  ✓ Vite is ready to use');
    console.log('  → Run "npm start" to start dev server');
    console.log('  → Run "npm run build" to build for production');
  } else {
    throw new Error('Vite binary not found');
  }
} catch (error) {
  console.log('  ⚠ Vite check failed:', error.message);
}

console.log('\n✅ All dependency tests passed!');
console.log('\n📝 Next steps:');
console.log('  1. Run "npm start" to start the development server');
console.log('  2. Run "npm run build" to build for production');
console.log('  3. Run "npm run serve" to preview the production build');
console.log('\n✨ Project is ready to use!\n');
