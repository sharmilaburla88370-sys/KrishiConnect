INSERT INTO crop_listings(crop_name,variety,quantity,unit,price,location,harvest_date,category,status)
SELECT 'Premium Paddy','BPT rice · Grade A',120,'quintals',2380,'Nidadavole, AP','2026-12-05','Grains','Available'
WHERE NOT EXISTS (SELECT 1 FROM crop_listings WHERE crop_name='Premium Paddy');
INSERT INTO crop_listings(crop_name,variety,quantity,unit,price,location,harvest_date,category,status)
SELECT 'Red Chilli','Teja · Grade A',35,'quintals',12800,'Guntur, AP','2026-11-28','Spices','Available'
WHERE NOT EXISTS (SELECT 1 FROM crop_listings WHERE crop_name='Red Chilli');
INSERT INTO buyer_offers(crop_name,buyer_name,quantity,price,status)
SELECT 'Premium Paddy','Sri Lakshmi Foods',40,2460,'Pending'
WHERE NOT EXISTS (SELECT 1 FROM buyer_offers WHERE buyer_name='Sri Lakshmi Foods');
