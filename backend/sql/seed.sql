-- Esimerkkidata demokäyttöä varten.
-- HUOM: tiedot ovat havainnollistavia. Tarkista aina ajantasaiset tiedot
-- toimittajan käyttöturvatiedotteesta.

SET NAMES utf8mb4;
USE kemikaalirekisteri;

INSERT INTO varoitusmerkki (symboli_koodi, kuvake_polku, selite) VALUES
  ('GHS01', '/varoituskuvakkeet/rajahtava.jpg',          'Räjähtävä'),
  ('GHS02', '/varoituskuvakkeet/syttyva.jpg',            'Syttyvä'),
  ('GHS03', '/varoituskuvakkeet/hapettava.jpg',          'Hapettava'),
  ('GHS04', '/varoituskuvakkeet/painekaasu.jpg',         'Paineen alainen kaasu'),
  ('GHS05', '/varoituskuvakkeet/syovyttava.jpg',         'Syövyttävä'),
  ('GHS06', '/varoituskuvakkeet/myrkyllinen.jpg',        'Välitön myrkyllisyys'),
  ('GHS07', '/varoituskuvakkeet/terveysvaara.jpg',       'Terveysvaara'),
  ('GHS08', '/varoituskuvakkeet/vakavaterveysvaara.jpg', 'Vakava terveysvaara'),
  ('GHS09', '/varoituskuvakkeet/ymparisto.jpg',          'Ympäristövaara');

INSERT INTO kemikaali (tuotenimi, ainesosa, kayttotarkoitus, sailytys, clp_luokitus, ensiaputoimeet, kayttoturvatiedote, ktt_versio) VALUES
('Etanoli 96 %', 'Etanoli (CAS 64-17-5)', 'Liuotin ja desinfiointi laboratoriossa',
 'Tiiviisti suljetussa astiassa viileässä, hyvin ilmastoidussa tilassa. Pidettävä erillään sytytyslähteistä.',
 'Flam. Liq. 2, H225; Eye Irrit. 2, H319',
 'Silmät: huuhtele runsaalla vedellä vähintään 15 minuuttia, poista piilolinssit. Hengitys: siirrä raittiiseen ilmaan. Nieleminen: huuhtele suu, juo vettä. Hakeudu lääkäriin, jos oireita ilmenee.',
 'Toimittajan KTT', '2025-03-12'),
('Asetoni', 'Asetoni (CAS 67-64-1)', 'Liuotin ja välineiden puhdistus',
 'Palamattomassa kaapissa, viileässä. Säiliö pidettävä tiiviisti suljettuna.',
 'Flam. Liq. 2, H225; Eye Irrit. 2, H319; STOT SE 3, H336',
 'Silmät: huuhtele vedellä useiden minuuttien ajan. Hengitys: siirrä raittiiseen ilmaan ja pidä levossa. Iho: pese vedellä ja saippualla.',
 'Toimittajan KTT', '2024-11-04'),
('Isopropanoli 70 %', 'Propan-2-oli (CAS 67-63-0)', 'Pintojen desinfiointi',
 'Viileässä, hyvin ilmastoidussa tilassa. Ei avotulta.',
 'Flam. Liq. 2, H225; Eye Irrit. 2, H319; STOT SE 3, H336',
 'Silmät: huuhtele runsaalla vedellä. Hengitys: raitista ilmaa. Huimauksen jatkuessa ota yhteys lääkäriin.',
 'Toimittajan KTT', '2025-01-20'),
('Natriumhydroksidi 1 M', 'Natriumhydroksidi (CAS 1310-73-2)', 'pH:n säätö ja titraukset',
 'Muoviastiassa, erillään hapoista. Säilytettävä lukitussa tilassa.',
 'Met. Corr. 1, H290; Skin Corr. 1A, H314',
 'Silmät: huuhtele HETI runsaalla vedellä vähintään 15 minuuttia ja soita 112. Iho: riisu saastunut vaatetus, huuhtele vedellä pitkään. Nieleminen: huuhtele suu, ÄLÄ oksennuta.',
 'Toimittajan KTT', '2024-09-30'),
('Rikkihappo 96 %', 'Rikkihappo (CAS 7664-93-9)', 'Analyysikemikaali',
 'Happokaapissa, erillään emäksistä ja orgaanisista aineista.',
 'Met. Corr. 1, H290; Skin Corr. 1A, H314',
 'Silmät ja iho: huuhtele HETI runsaalla vedellä vähintään 15 minuuttia, soita 112. Nieleminen: huuhtele suu, ÄLÄ oksennuta. Kuljeta lääkäriin.',
 'Toimittajan KTT', '2025-02-18'),
('Vetyperoksidi 30 %', 'Vetyperoksidi (CAS 7722-84-1)', 'Hapetin ja desinfiointi',
 'Viileässä ja pimeässä, tuuletetussa astiassa. Erillään palavista aineista.',
 'Acute Tox. 4, H302; Eye Dam. 1, H318',
 'Silmät: huuhtele HETI vedellä vähintään 15 minuuttia ja hakeudu lääkäriin. Iho: pese runsaalla vedellä. Nieleminen: huuhtele suu, ota yhteys Myrkytystietokeskukseen.',
 'Toimittajan KTT', '2024-06-05'),
('Ammoniakkiliuos 25 %', 'Ammoniakki (CAS 1336-21-6)', 'Puhdistus ja analyysit',
 'Tiiviisti suljettuna viileässä, hyvin ilmastoidussa tilassa.',
 'Skin Corr. 1B, H314; STOT SE 3, H335; Aquatic Acute 1, H400',
 'Hengitys: siirrä raittiiseen ilmaan, pidä lämpimänä ja levossa. Silmät ja iho: huuhtele HETI runsaalla vedellä. Hakeudu lääkäriin.',
 'Toimittajan KTT', '2025-04-02'),
('Tolueeni', 'Tolueeni (CAS 108-88-3)', 'Liuotin',
 'Palamattomassa kaapissa, erillään sytytyslähteistä. Käytä vetokaapissa.',
 'Flam. Liq. 2, H225; Asp. Tox. 1, H304; Skin Irrit. 2, H315; STOT SE 3, H336; Repr. 2, H361d; STOT RE 2, H373',
 'Nieleminen: ÄLÄ oksennuta, ota heti yhteys lääkäriin tai Myrkytystietokeskukseen. Hengitys: raitista ilmaa. Iho: pese vedellä ja saippualla.',
 'Toimittajan KTT', '2024-12-10'),
('Natriumhypokloriitti 10 %', 'Natriumhypokloriitti (CAS 7681-52-9)', 'Desinfiointi ja valkaisu',
 'Viileässä ja pimeässä, erillään hapoista (vapauttaa myrkyllistä kaasua).',
 'Skin Corr. 1B, H314; Aquatic Acute 1, H400; EUH031',
 'Silmät: huuhtele HETI runsaalla vedellä vähintään 15 minuuttia. Hengitys: raitista ilmaa. Nieleminen: huuhtele suu, juo vettä, ÄLÄ oksennuta. Hakeudu lääkäriin.',
 'Toimittajan KTT', '2025-05-22'),
('Propaani', 'Propaani (CAS 74-98-6)', 'Polttokaasu (bunsenpoltin)',
 'Pystyasennossa, hyvin ilmastoidussa tilassa, suojassa auringonvalolta.',
 'Flam. Gas 1, H220; Press. Gas, H280',
 'Hengitys: siirrä raittiiseen ilmaan. Paleltuma: lämmitä haaleassa vedessä, älä hankaa. Hakeudu tarvittaessa lääkäriin.',
 'Toimittajan KTT', '2024-08-15');

INSERT INTO kemikaali_varoitusmerkki (kemikaali_id, merkki_id)
SELECT k.kemikaali_id, v.merkki_id
FROM kemikaali k
JOIN (
  SELECT 'Etanoli 96 %' AS nimi, 'GHS02' AS koodi UNION ALL
  SELECT 'Etanoli 96 %', 'GHS07' UNION ALL
  SELECT 'Asetoni', 'GHS02' UNION ALL
  SELECT 'Asetoni', 'GHS07' UNION ALL
  SELECT 'Isopropanoli 70 %', 'GHS02' UNION ALL
  SELECT 'Isopropanoli 70 %', 'GHS07' UNION ALL
  SELECT 'Natriumhydroksidi 1 M', 'GHS05' UNION ALL
  SELECT 'Rikkihappo 96 %', 'GHS05' UNION ALL
  SELECT 'Vetyperoksidi 30 %', 'GHS05' UNION ALL
  SELECT 'Vetyperoksidi 30 %', 'GHS07' UNION ALL
  SELECT 'Ammoniakkiliuos 25 %', 'GHS05' UNION ALL
  SELECT 'Ammoniakkiliuos 25 %', 'GHS07' UNION ALL
  SELECT 'Ammoniakkiliuos 25 %', 'GHS09' UNION ALL
  SELECT 'Tolueeni', 'GHS02' UNION ALL
  SELECT 'Tolueeni', 'GHS07' UNION ALL
  SELECT 'Tolueeni', 'GHS08' UNION ALL
  SELECT 'Natriumhypokloriitti 10 %', 'GHS05' UNION ALL
  SELECT 'Natriumhypokloriitti 10 %', 'GHS09' UNION ALL
  SELECT 'Propaani', 'GHS02' UNION ALL
  SELECT 'Propaani', 'GHS04'
) m ON m.nimi = k.tuotenimi
JOIN varoitusmerkki v ON v.symboli_koodi = m.koodi;
