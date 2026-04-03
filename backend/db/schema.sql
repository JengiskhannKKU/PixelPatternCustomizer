-- Pixel Pattern Customizer — PostgreSQL Schema
-- Run via: node db/seed.js  (seed.js calls this automatically)

CREATE TABLE IF NOT EXISTS communities (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  name_en       TEXT,
  province      TEXT,
  province_en   TEXT,
  description   TEXT,
  description_en TEXT,
  established   TEXT,
  members       INTEGER DEFAULT 0,
  image         TEXT,
  color         TEXT
);

CREATE TABLE IF NOT EXISTS patterns (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  name_en         TEXT,
  community_id    TEXT REFERENCES communities(id) ON DELETE SET NULL,
  community       TEXT,
  tags            TEXT[]    DEFAULT '{}',
  pixel_grid      TEXT,
  colors_natural  TEXT[]    DEFAULT '{}',
  story           JSONB     DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS palettes (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  colors      TEXT[]  DEFAULT '{}',
  description TEXT
);
