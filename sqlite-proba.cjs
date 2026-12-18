const { DatabaseSync } = require('node:sqlite');
const { join } = require('node:path');

const db = new DatabaseSync(join(__dirname, 'forx_bookstore.db'));
try {
    const { version } = db.prepare('SELECT sqlite_version() AS version').get();
    console.log(`SQLite ${version}: a kapcsolat működik.`);
} finally {
    db.close();
}
