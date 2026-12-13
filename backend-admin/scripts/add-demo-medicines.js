// Adds / updates the demo medicine catalog WITHOUT deleting anything (upsert by name).
// Use it only against a demo database.
// Usage: MONGODB_URI=... node scripts/add-demo-medicines.js
require('dotenv').config();
const { MongoClient } = require('mongodb');
const { CATEGORIES, buildDemoMedicines } = require('./demo-medicines');

// insertOnly: only add catalog medicines that are missing (never overwrite admin edits).
async function addDemoMedicines(db, { insertOnly = false } = {}) {
  for (const name of CATEGORIES) {
    await db.collection('categories').updateOne({ name }, { $setOnInsert: { name, __v: 0 } }, { upsert: true });
  }
  const ops = buildDemoMedicines().map((m) => {
    const { quantity, ...fields } = m;
    const update = insertOnly
      ? { $setOnInsert: { ...m, likes: [], __v: 0 } }
      : { $set: fields, $setOnInsert: { quantity, likes: [], __v: 0 } };
    return { updateOne: { filter: { name: m.name }, update, upsert: true } };
  });
  const r = await db.collection('medicines').bulkWrite(ops, { ordered: false });
  return { inserted: r.upsertedCount, updated: r.modifiedCount };
}

module.exports = addDemoMedicines;

if (require.main === module) {
  (async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('Set MONGODB_URI (demo database only)');
    const c = await MongoClient.connect(uri);
    try {
      const r = await addDemoMedicines(c.db(process.env.DB_NAME || undefined));
      console.log('Demo catalog:', r.inserted, 'inserted,', r.updated, 'updated');
    } finally { await c.close(); }
  })().catch((e) => { console.error(e); process.exit(1); });
}
