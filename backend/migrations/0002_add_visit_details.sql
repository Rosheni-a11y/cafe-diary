-- How to find and contact a cafe. NULL means "unknown", as in the first file.
ALTER TABLE cafes ADD COLUMN address TEXT;
ALTER TABLE cafes ADD COLUMN map_url TEXT;
ALTER TABLE cafes ADD COLUMN menu_url TEXT;
ALTER TABLE cafes ADD COLUMN phone TEXT;
ALTER TABLE cafes ADD COLUMN instagram_url TEXT;
ALTER TABLE cafes ADD COLUMN tiktok_url TEXT;
-- A JSON object, for example {"Monday": "Closed", "Tuesday": "9 AM–7 PM"}.
ALTER TABLE cafes ADD COLUMN opening_hours TEXT CHECK (json_valid(opening_hours));
