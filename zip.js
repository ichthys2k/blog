const fs = require('fs');
const archiver = require('archiver');
const path = require('path');

const output = fs.createWriteStream(path.join(__dirname, 'out.zip'));
const { ZipArchive } = require('archiver');
const archive = new ZipArchive({ zlib: { level: 9 } });

output.on('close', function() {
  console.log(archive.pointer() + ' total bytes');
  console.log('archiver has been finalized and the output file descriptor has closed.');
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);

// append files from out directory, setting the destpath to the relative path with forward slashes
const addDirectory = (dirPath, relativePath = '') => {
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const newRelativePath = relativePath ? `${relativePath}/${file}` : file;
    if (fs.statSync(fullPath).isDirectory()) {
      addDirectory(fullPath, newRelativePath);
    } else {
      archive.file(fullPath, { name: newRelativePath });
    }
  }
};

addDirectory(path.join(__dirname, 'out'));
archive.finalize();
