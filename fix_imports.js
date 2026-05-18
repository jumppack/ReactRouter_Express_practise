const fs = require('fs');

const dir = 'frontend/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
for (const file of files) {
  const path = `${dir}/${file}`;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/\.\.\/\.\.\/contexts\//g, '../contexts/');
  content = content.replace(/\.\.\/\.\.\/hooks\//g, '../hooks/');
  content = content.replace(/\.\.\/common\//g, '../components/common/');
  content = content.replace(/\.\.\/layout\//g, '../components/layout/');
  
  // also fix implicit anys
  content = content.replace(/onChange={\(e\)/g, 'onChange={(e: any)');
  content = content.replace(/projects\.filter\(p =>/g, 'projects.filter((p: any) =>');
  content = content.replace(/projects\?\.map\(project =>/g, 'projects?.map((project: any) =>');
  content = content.replace(/render: \(item\) =>/g, 'render: (item: any) =>');
  content = content.replace(/keyExtractor={\(item\) =>/g, 'keyExtractor={(item: any) =>');
  
  fs.writeFileSync(path, content);
}
