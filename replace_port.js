const fs = require('fs');
const dir = 'frontend/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
for (const file of files) {
  const path = `${dir}/${file}`;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/localhost:5000/g, 'localhost:5001');
  fs.writeFileSync(path, content);
}
