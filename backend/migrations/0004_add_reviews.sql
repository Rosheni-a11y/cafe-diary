-- Visitors write these. The checks here are the last safety net: the API
-- checks everything first and gives a friendlier answer.
CREATE TABLE reviews (
    id INTEGER PRIMARY KEY,
    cafe_id INTEGER NOT NULL REFERENCES cafes (id),
    nickname TEXT NOT NULL CHECK (length(nickname) BETWEEN 1 AND 30),
    stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
    comment TEXT NOT NULL CHECK (length(comment) BETWEEN 1 AND 500),
    -- 0 = waiting, 1 = everybody can see it. I change this in the dashboard.
    approved INTEGER NOT NULL DEFAULT 0 CHECK (approved IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX reviews_by_cafe ON reviews (cafe_id, approved);

ALTER TABLE cafes ADD COLUMN google_reviews_url TEXT;
