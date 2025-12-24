const fs = require('fs');
const path = 'c:/MAMP/htdocs/vscode-clone/index.html';
const s = fs.readFileSync(path, 'utf8');
const open = s.indexOf('<script>');
const close = s.lastIndexOf('</script>');
if (open === -1 || close === -1 || close < open) {
    console.error('Could not find script block');
    process.exit(1);
}
const content = s.slice(open + 8, close);
console.log('--- Extracted script (first 400 chars) ---');
console.log(content.slice(0, 400));
try {
    new Function(content);
    console.log('OK: syntax valid');
} catch (e) {
    console.error('SYNTAX ERROR: ' + e.message);
    console.error(e.stack);
    process.exit(2);
}
