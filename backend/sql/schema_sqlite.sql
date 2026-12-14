-- Kemikaalirekisterin tietokantarakenne SQLitelle (paikallinen kokeilukäyttö).
-- Vastaa rakenteeltaan MySQL-versiota (schema.sql).

PRAGMA foreign_keys = ON;

CREATE TABLE kemikaali (
  kemikaali_id       INTEGER PRIMARY KEY AUTOINCREMENT,
  tuotenimi          TEXT NOT NULL,
  ainesosa           TEXT,
  kayttotarkoitus    TEXT,
  sailytys           TEXT,
  ufi                TEXT,
  clp_luokitus       TEXT,
  ensiaputoimeet     TEXT,
  kayttoturvatiedote TEXT,
  ktt_versio         TEXT
);
CREATE INDEX idx_tuotenimi ON kemikaali (tuotenimi);

CREATE TABLE varoitusmerkki (
  merkki_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  symboli_koodi TEXT NOT NULL UNIQUE,
  kuvake_polku  TEXT,
  selite        TEXT
);

CREATE TABLE kemikaali_varoitusmerkki (
  kemikaali_id INTEGER NOT NULL REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  merkki_id    INTEGER NOT NULL REFERENCES varoitusmerkki(merkki_id) ON DELETE CASCADE,
  PRIMARY KEY (kemikaali_id, merkki_id)
);

CREATE TABLE vaaralauseke (
  lauseke_id INTEGER PRIMARY KEY AUTOINCREMENT,
  koodi      TEXT NOT NULL UNIQUE,
  teksti     TEXT
);

CREATE TABLE turvalauseke (
  lauseke_id INTEGER PRIMARY KEY AUTOINCREMENT,
  koodi      TEXT NOT NULL UNIQUE,
  teksti     TEXT
);

CREATE TABLE kemikaali_vaaralauseke (
  kemikaali_id INTEGER NOT NULL REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  lauseke_id   INTEGER NOT NULL REFERENCES vaaralauseke(lauseke_id) ON DELETE CASCADE,
  PRIMARY KEY (kemikaali_id, lauseke_id)
);

CREATE TABLE kemikaali_turvalauseke (
  kemikaali_id INTEGER NOT NULL REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  lauseke_id   INTEGER NOT NULL REFERENCES turvalauseke(lauseke_id) ON DELETE CASCADE,
  PRIMARY KEY (kemikaali_id, lauseke_id)
);
