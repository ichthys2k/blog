const Client = require('ssh2-sftp-client');
const sftp = new Client();
const path = require('path');
const https = require('https');

function triggerUnzip() {
  return new Promise((resolve, reject) => {
    https.get('https://www.lipponer.de/blog/unzip.php', (res) => {
      let data = '';
      res.on('data', (d) => { data += d.toString(); });
      res.on('end', () => { resolve(data); });
    }).on('error', (e) => {
      reject(e);
    });
  });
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
    
    console.log('Uploading out.zip and unzip.php...');
    await sftp.fastPut(zipLocal, '/out.zip');
    await sftp.fastPut(phpLocal, '/unzip.php');
    
    console.log('Upload complete! Triggering unzip...');
    const response = await triggerUnzip();
    console.log('Unzip response:', response);
    if (String(response).trim() !== 'ok') {
      console.error('Entpacken auf dem Server fehlgeschlagen (erwartet: ok).');
      process.exitCode = 1;
    }

    console.log('Cleaning up remote unzip.php and out.zip...');
    if (await sftp.exists('/unzip.php')) {
      await sftp.delete('/unzip.php');
    }
    if (await sftp.exists('/out.zip')) {
      await sftp.delete('/out.zip');
    }
    console.log('Cleanup complete! Server is clean and secure.');
  } catch (err) {
    console.error('Error during deployment:', err);
    process.exitCode = 1;
  } finally {
    sftp.end();
  }
}
main();
