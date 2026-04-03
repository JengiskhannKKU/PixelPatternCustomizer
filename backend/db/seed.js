/**
 * db/seed.js — Seeds Render PostgreSQL with data from local JSON files.
 * Run once: node db/seed.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // External Render URL requires SSL; rejectUnauthorized=false accepts Render's self-signed cert
  ssl: { rejectUnauthorized: false },
});

const dataDir = path.join(__dirname, '../data');
const communities = JSON.parse(fs.readFileSync(path.join(dataDir, 'communities.json'), 'utf8'));
const patterns    = JSON.parse(fs.readFileSync(path.join(dataDir, 'patterns.json'), 'utf8'));
const palettes    = JSON.parse(fs.readFileSync(path.join(dataDir, 'palettes.json'), 'utf8'));

async function createTables(client) {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await client.query(schema);
  console.log('✅ Tables created (if not exist)');
}

async function seedCommunities(client) {
  for (const c of communities) {
    await client.query(
      `INSERT INTO communities
         (id, name, name_en, province, province_en, description, description_en, established, members, image, color)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, name_en=EXCLUDED.name_en,
         province=EXCLUDED.province, province_en=EXCLUDED.province_en,
         description=EXCLUDED.description, description_en=EXCLUDED.description_en,
         established=EXCLUDED.established, members=EXCLUDED.members,
         image=EXCLUDED.image, color=EXCLUDED.color`,
      [c.id, c.name, c.name_en, c.province, c.province_en,
       c.description, c.description_en, c.established, c.members, c.image, c.color]
    );
  }
  console.log(`✅ Seeded ${communities.length} communities`);
}

async function seedPatterns(client) {
  for (const p of patterns) {
    await client.query(
      `INSERT INTO patterns
         (id, name, name_en, community_id, community, tags, pixel_grid, colors_natural, story)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, name_en=EXCLUDED.name_en,
         community_id=EXCLUDED.community_id, community=EXCLUDED.community,
         tags=EXCLUDED.tags, pixel_grid=EXCLUDED.pixel_grid,
         colors_natural=EXCLUDED.colors_natural, story=EXCLUDED.story`,
      [p.id, p.name, p.name_en, p.community_id, p.community,
       p.tags, p.pixelGrid, p.colors_natural, JSON.stringify(p.story)]
    );
  }
  console.log(`✅ Seeded ${patterns.length} patterns`);
}

async function seedPalettes(client) {
  for (const pal of palettes) {
    await client.query(
      `INSERT INTO palettes (id, name, colors, description)
       VALUES ($1,$2,$3,$4)
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, colors=EXCLUDED.colors, description=EXCLUDED.description`,
      [pal.id, pal.name, pal.colors, pal.description]
    );
  }
  console.log(`✅ Seeded ${palettes.length} palettes`);
}

async function main() {
  const client = await pool.connect();
  try {
    console.log('🔌 Connected to Render PostgreSQL');
    await createTables(client);
    await seedCommunities(client);
    await seedPatterns(client);
    await seedPalettes(client);
    console.log('\n🎉 Database seeded successfully!');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
