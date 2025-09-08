import {defineConfig} from 'vite';


// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: ['.expose.myworkon.cloud'],
    },
  });
