CREATE TABLE IF NOT EXISTS crop_listings (
 id BIGSERIAL PRIMARY KEY, crop_name VARCHAR(120) NOT NULL, variety VARCHAR(160),
 quantity INTEGER NOT NULL CHECK(quantity > 0), unit VARCHAR(30) DEFAULT 'quintals',
 price NUMERIC(12,2) NOT NULL CHECK(price > 0), location VARCHAR(180),
 harvest_date VARCHAR(30), category VARCHAR(60), status VARCHAR(30) DEFAULT 'Available'
);
CREATE INDEX IF NOT EXISTS idx_crop_listings_name ON crop_listings(crop_name);
CREATE INDEX IF NOT EXISTS idx_crop_listings_location ON crop_listings(location);
CREATE TABLE IF NOT EXISTS buyer_offers (
 id BIGSERIAL PRIMARY KEY, crop_name VARCHAR(120), buyer_name VARCHAR(160),
 quantity INTEGER CHECK(quantity > 0), price NUMERIC(12,2) CHECK(price > 0),
 status VARCHAR(30) DEFAULT 'Pending'
);
