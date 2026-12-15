const buildDir = `${process.cwd().replaceAll('\\', '/')}/dist`

export default {
  server: {
    watch: { ignored: [buildDir, `${buildDir}/**`] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.figma/**', `${buildDir}/**`] },
  },
}
