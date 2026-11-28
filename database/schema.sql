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


CREATE TABLE IF NOT EXISTS transport_bookings (
 id BIGSERIAL PRIMARY KEY,
 crop_name VARCHAR(160) NOT NULL,
 requester_name VARCHAR(160) NOT NULL,
 pickup_location VARCHAR(220) NOT NULL,
 delivery_location VARCHAR(220) NOT NULL,
 quantity INTEGER NOT NULL CHECK(quantity > 0),
 vehicle_type VARCHAR(100) DEFAULT 'Any suitable vehicle',
 transporter_name VARCHAR(160),
 transport_cost NUMERIC(12,2) CHECK(transport_cost IS NULL OR transport_cost >= 0),
 status VARCHAR(40) NOT NULL DEFAULT 'Requested',
 tracking_note VARCHAR(500),
 created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_transport_status ON transport_bookings(status);
CREATE INDEX IF NOT EXISTS idx_transport_created ON transport_bookings(created_at DESC);
