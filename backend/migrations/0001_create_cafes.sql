-- NULL means "unknown", so we never have to guess a cafe detail.
CREATE TABLE cafes (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    area TEXT,
    lat REAL CHECK (lat BETWEEN -90 AND 90),
    lng REAL CHECK (lng BETWEEN -180 AND 180),
    price_lkr INTEGER CHECK (price_lkr >= 0),
    -- A JSON list, for example ["study", "chill"].
    moods TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(moods)),
    wifi INTEGER CHECK (wifi IN (0, 1)),
    plugs INTEGER CHECK (plugs IN (0, 1)),
    quiet INTEGER CHECK (quiet IN (0, 1)),
    ac INTEGER CHECK (ac IN (0, 1)),
    indoor INTEGER CHECK (indoor IN (0, 1)),
    my_note TEXT
);