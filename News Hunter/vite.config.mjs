import { loadEnv } from 'vite';

export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_API_KEY', 'REACT_APP_API_KEY']);
  return {
    define: {
      'import.meta.env.VITE_API_KEY': JSON.stringify(env.VITE_API_KEY ?? env.REACT_APP_API_KEY ?? ''),
    },
  };
};
