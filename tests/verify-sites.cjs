// Run manually after the two production deployments have finished.
const fs = require('node:fs');
const {execFile} = require('node:child_process');
const {promisify} = require('node:util');
const curl = promisify(execFile);
const files = ['index.html','guide.html','development.html','plugins.html','404.html','assets/icon.png','assets/wordmark.svg','favicon.ico','home.css','style.css','tokens.css'];
async function verify(host) {
  const mismatches = [];
  for (const file of files) {
    const path = file === 'index.html' ? '' : file;
    try {
      const {stdout} = await curl('curl',['-fsSL','--max-time','20','--retry','1',`https://${host}/${path}`],{encoding:'buffer'});
      if (!stdout.equals(fs.readFileSync(file))) mismatches.push(file);
    } catch { mismatches.push(file+' (unavailable)'); }
  }
  console.log(host, mismatches.length ? mismatches : 'all pages and brand assets match');
  if (mismatches.length) process.exitCode = 1;
}
Promise.all(['linvell.fuluwa.top','linvell.huluxiaohuowa.cn'].map(verify));
