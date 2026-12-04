import { defineConfig } from 'vite';
import { readdirSync, readFileSync } from 'node:fs';

export default defineConfig({
  plugins: [{
    name: 'rig-component-styles',
    generateBundle() {
      const combined = [];
      for (const entry of readdirSync('src', { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === 'internal') continue;
        const fileName = entry.name + '/style.css';
        const source = readFileSync('src/' + fileName, 'utf8');
        this.emitFile({ type: 'asset', fileName, source });
        combined.push(source);
      }
      this.emitFile({ type: 'asset', fileName: 'style.css', source: combined.join('\n') });
    }
  }],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'] },
    rollupOptions: {
      external: id => id === 'react' || id === 'react/jsx-runtime' || id.endsWith('.css'),
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' }
    }
  }
});
