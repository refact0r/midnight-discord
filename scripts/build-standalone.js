const fs = require('fs');
const path = require('path');
const { buildCombinedTheme, root } = require('./build');

const theme = buildCombinedTheme().replace(/^[\t ]+(?=\r?$)/gm, '');
fs.writeFileSync(path.join(root, 'build', 'midnight.theme.css'), theme);
