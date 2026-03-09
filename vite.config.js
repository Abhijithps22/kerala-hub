import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { exec } from 'child_process';

// Custom plugin to expose an API endpoint during dev to trigger scraper
const scraperPlugin = () => ({
  name: 'scraper-plugin',
  configureServer(server) {
    server.middlewares.use('/api/refresh', (req, res) => {
      // Only allow POST
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end('Method Not Allowed');
        return;
      }

      console.log('Triggering data scrape manually from frontend...');
      
      exec('npm run scrape', (error, stdout, stderr) => {
        if (error) {
          console.error(`Scrape Error: ${error.message}`);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Scrape failed', details: error.message }));
          return;
        }
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ success: true, message: 'Scrape completed successfully' }));
      });
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), scraperPlugin()],
});
