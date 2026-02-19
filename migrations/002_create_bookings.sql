CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pod_id INTEGER NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    subject TEXT NOT NULL,
    booker_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pod_id) REFERENCES pods(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_bookings_pod_id ON bookings(pod_id);
CREATE INDEX IF NOT EXISTS idx_bookings_start_time ON bookings(start_time);
