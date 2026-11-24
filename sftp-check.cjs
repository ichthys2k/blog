// Prüft, wo der SFTP-Zugang landet und unter welcher Web-Adresse das sichtbar ist.
// Aufruf: node --env-file=.env sftp-check.cjs
const Client = require('ssh2-sftp-client');
const https = require('https');
const sftp = new Client();
const get = (u) => new Promise((r) => https.get(u, (res) => { res.resume(); r(res.statusCode); }).on('error', (e) => r('Fehler: ' + e.message)));
(async () => {
  try {
    await sftp.connect({ host: process.env.SFTP_HOST, port: 22, username: process.env.SFTP_USER, password: process.env.SFTP_PASSWORD });
    console.log('Arbeitsverzeichnis:', await sftp.cwd());
    const list = await sftp.list('/');
    console.log('Inhalt von / :', list.map((f) => (f.type === 'd' ? f.name + '/' : f.name)).sort().join('  '));
    const name = '__pfadtest_' + Date.now() + '.txt';
    await sftp.put(Buffer.from('test'), '/' + name);
    for (const u of ['https://www.lipponer.de/blog/' + name, 'https://www.lipponer.de/' + name, 'https://lipponer.de/blog/' + name]) {
      console.log(await get(u), u);
    }
    await sftp.delete('/' + name);
  } catch (e) { console.error('Fehler:', e.message); process.exitCode = 1; }
  finally { sftp.end(); }
})();
