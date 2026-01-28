const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');

const isWatch = process.argv.includes('--watch');

// Ensure dist directories exist
const dirs = ['dist', 'dist/popup', 'dist/content', 'dist/background', 'dist/icons'];
dirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Copy static files
function copyStaticFiles() {
  // Copy manifest.json
  fs.copyFileSync(
    path.join(__dirname, 'manifest.json'),
    path.join(__dirname, 'dist', 'manifest.json')
  );

  // Copy popup HTML
  fs.copyFileSync(
    path.join(__dirname, 'src', 'popup', 'index.html'),
    path.join(__dirname, 'dist', 'popup', 'index.html')
  );

  // Copy content styles
  if (fs.existsSync(path.join(__dirname, 'src', 'content', 'styles.css'))) {
    fs.copyFileSync(
      path.join(__dirname, 'src', 'content', 'styles.css'),
      path.join(__dirname, 'dist', 'content', 'styles.css')
    );
  }

  // Copy icons if they exist
  const iconsDir = path.join(__dirname, 'icons');
  if (fs.existsSync(iconsDir)) {
    fs.readdirSync(iconsDir).forEach(file => {
      fs.copyFileSync(
        path.join(iconsDir, file),
        path.join(__dirname, 'dist', 'icons', file)
      );
    });
  }

  console.log('✓ Static files copied');
}

// Build configuration
const buildOptions = {
  entryPoints: [
    'src/popup/main.tsx',
    'src/content/index.ts',
    'src/background/worker.ts',
  ],
  bundle: true,
  outdir: 'dist',
  outbase: 'src',
  format: 'esm',
  target: 'chrome100',
  minify: !isWatch,
  sourcemap: isWatch,
  loader: {
    '.tsx': 'tsx',
    '.ts': 'ts',
  },
  define: {
    'process.env.NODE_ENV': isWatch ? '"development"' : '"production"',
    'process.env.API_URL': '"http://localhost:3000"',
  },
};

async function build() {
  try {
    if (isWatch) {
      const ctx = await esbuild.context(buildOptions);
      await ctx.watch();
      copyStaticFiles();
      console.log('👀 Watching for changes...');
    } else {
      await esbuild.build(buildOptions);
      copyStaticFiles();
      console.log('✅ Build complete!');
    }
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

build();
