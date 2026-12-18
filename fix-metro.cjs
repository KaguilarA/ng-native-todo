// Metro requires a literal dynamic import. The TypeScript helper leaves this bare package name unchanged.
const fs = require('node:fs');
const file = 'node_modules/@ng-native/web-compat/dist/file-input.js';
const source = fs.readFileSync(file, 'utf8');
const fixed = source.replace("import(__rewriteRelativeImportExtension('expo-document-picker'))",
                             "import('expo-document-picker')");
if (source !== fixed) fs.writeFileSync(file, fixed);
