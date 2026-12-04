CREATE TABLE people (
    id VARCHAR(16) PRIMARY KEY,
    kind VARCHAR(16) NOT NULL CHECK(kind IN ('mentor', 'volunteer')),
    name VARCHAR(120) NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    trained BOOLEAN NOT NULL DEFAULT FALSE,
    training_date DATE,
    active BOOLEAN NOT NULL DEFAULT TRUE
);