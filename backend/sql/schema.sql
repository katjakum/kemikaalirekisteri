-- Kemikaalirekisterin tietokantarakenne (MySQL / MariaDB)

CREATE DATABASE IF NOT EXISTS kemikaalirekisteri
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SET NAMES utf8mb4;
USE kemikaalirekisteri;

DROP TABLE IF EXISTS kemikaali_turvalauseke;
DROP TABLE IF EXISTS kemikaali_vaaralauseke;
DROP TABLE IF EXISTS kemikaali_varoitusmerkki;
DROP TABLE IF EXISTS turvalauseke;
DROP TABLE IF EXISTS vaaralauseke;
DROP TABLE IF EXISTS varoitusmerkki;
DROP TABLE IF EXISTS kemikaali;

CREATE TABLE kemikaali (
  kemikaali_id       INT AUTO_INCREMENT PRIMARY KEY,
  tuotenimi          VARCHAR(255) NOT NULL,
  ainesosa           TEXT,
  kayttotarkoitus    TEXT,
  sailytys           TEXT,
  ufi                VARCHAR(32),
  clp_luokitus       TEXT,
  ensiaputoimeet     TEXT,
  kayttoturvatiedote VARCHAR(255),
  ktt_versio         DATE,
  INDEX idx_tuotenimi (tuotenimi)
);

-- GHS-varoitusmerkit (GHS01–GHS09)
CREATE TABLE varoitusmerkki (
  merkki_id     INT AUTO_INCREMENT PRIMARY KEY,
  symboli_koodi VARCHAR(10) NOT NULL UNIQUE,
  kuvake_polku  VARCHAR(255),
  selite        VARCHAR(255)
);

CREATE TABLE kemikaali_varoitusmerkki (
  kemikaali_id INT NOT NULL,
  merkki_id    INT NOT NULL,
  PRIMARY KEY (kemikaali_id, merkki_id),
  FOREIGN KEY (kemikaali_id) REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  FOREIGN KEY (merkki_id)    REFERENCES varoitusmerkki(merkki_id) ON DELETE CASCADE
);

-- H-lausekkeet (vaaralausekkeet) ja P-lausekkeet (turvalausekkeet)
CREATE TABLE vaaralauseke (
  lauseke_id INT AUTO_INCREMENT PRIMARY KEY,
  koodi      VARCHAR(20) NOT NULL UNIQUE,
  teksti     TEXT
);

CREATE TABLE turvalauseke (
  lauseke_id INT AUTO_INCREMENT PRIMARY KEY,
  koodi      VARCHAR(20) NOT NULL UNIQUE,
  teksti     TEXT
);

CREATE TABLE kemikaali_vaaralauseke (
  kemikaali_id INT NOT NULL,
  lauseke_id   INT NOT NULL,
  PRIMARY KEY (kemikaali_id, lauseke_id),
  FOREIGN KEY (kemikaali_id) REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  FOREIGN KEY (lauseke_id)   REFERENCES vaaralauseke(lauseke_id) ON DELETE CASCADE
);

CREATE TABLE kemikaali_turvalauseke (
  kemikaali_id INT NOT NULL,
  lauseke_id   INT NOT NULL,
  PRIMARY KEY (kemikaali_id, lauseke_id),
  FOREIGN KEY (kemikaali_id) REFERENCES kemikaali(kemikaali_id) ON DELETE CASCADE,
  FOREIGN KEY (lauseke_id)   REFERENCES turvalauseke(lauseke_id) ON DELETE CASCADE
);
