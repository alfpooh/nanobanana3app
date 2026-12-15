export default {
  server: {
    watch: { ignored: ['**/dist', '**/dist/**'] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.figma/**', '**/dist/**'] },
  },
}
