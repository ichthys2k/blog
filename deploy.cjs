const Client = require('ssh2-sftp-client');
const sftp = new Client();
const path = require('path');
const https = require('https');

// Zielordner auf dem Webspace (Ordner der Subdomain cornelius.lipponer.de)
const remoteDir = (process.env.SFTP_REMOTE_DIR || '/cornelius').replace(/\/+$/, '');

function request(protocol) {
  return new Promise((resolve, reject) => {
    require(protocol).get(`${protocol}://cornelius.lipponer.de/unzip.php`, (res) => {
      let data = '';
      res.on('data', (d) => { data += d.toString(); });
      res.on('end', () => { resolve(data); });
    }).on('error', reject);
  });
}

// Zuerst HTTPS; falls kein (gültiges) SSL-Zertifikat vorhanden ist, Fallback auf HTTP.
async function triggerUnzip() {
  try {
    return await request('https');
  } catch (e) {
    console.warn(`HTTPS fehlgeschlagen (${e.code || e.message}), versuche HTTP ...`);
    return await request('http');
  }
}

async function main() {
  if (!process.env.SFTP_HOST || !process.env.SFTP_USER || !process.env.SFTP_PASSWORD) {
    console.error('SFTP_HOST, SFTP_USER und SFTP_PASSWORD fehlen. Siehe .env.example (Start: node --env-file=.env deploy.cjs).');
    process.exit(1);
  }
  try {
    await sftp.connect({
      host: process.env.SFTP_HOST,
      port: 22,
      username: process.env.SFTP_USER,
      password: process.env.SFTP_PASSWORD
    });
    const zipLocal = path.join(__dirname, 'out.zip');
    const phpLocal = path.join(__dirname, 'unzip.php');
    
    console.log(`Uploading out.zip and unzip.php nach ${remoteDir} ...`);
    await sftp.fastPut(zipLocal, `${remoteDir}/out.zip`);
    await sftp.fastPut(phpLocal, `${remoteDir}/unzip.php`);
    
    console.log('Upload complete! Triggering unzip...');
    const response = await triggerUnzip();
    console.log('Unzip response:', response);

    console.log('Cleaning up remote unzip.php and out.zip...');
    if (await sftp.exists(`${remoteDir}/unzip.php`)) {
      await sftp.delete(`${remoteDir}/unzip.php`);
    }
    if (await sftp.exists(`${remoteDir}/out.zip`)) {
      await sftp.delete(`${remoteDir}/out.zip`);
    }
    console.log('Cleanup complete! Server is clean and secure.');
  } catch (err) {
    console.error('Error during deployment:', err);
  } finally {
    sftp.end();
  }
}
main();
