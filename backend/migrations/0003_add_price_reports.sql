-- What visitors said they paid, as JSON, for example
-- {"people": 128, "ranges": [{"from": 1000, "to": 2000, "share": 27}]}.
-- "share" is a percentage of the people. NULL means "unknown".
ALTER TABLE cafes ADD COLUMN price_reports TEXT CHECK (json_valid(price_reports));
