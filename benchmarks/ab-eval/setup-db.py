import sqlite3
import os
import json
import hashlib
import sys

base_dir = os.path.abspath(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else os.path.dirname(os.path.abspath(__file__))

rows = []
statuses = ['paid', 'pending', 'refunded', 'cancelled']
for i in range(1, 20001):
    cust = (i % 200) + 1
    st = statuses[(i // 200) % 4]
    amt = 500 + (i % 100) * 150
    day = (i % 28) + 1
    month = ((i // 28) % 12) + 1
    created = f"2026-{month:02d}-{day:02d}T{(i % 24):02d}:{(i % 60):02d}:00Z"
    rows.append((i, cust, st, amt, created))

hashes = {}
for run in ['run_a', 'run_b']:
    db_path = os.path.join(base_dir, run, 't5', 'orders.db')
    if os.path.exists(db_path):
        os.remove(db_path)
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.execute("""
        CREATE TABLE orders (
            id INTEGER PRIMARY KEY,
            customer_id INTEGER NOT NULL,
            status TEXT NOT NULL,
            amount_cents INTEGER NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    cur.executemany("INSERT INTO orders VALUES (?, ?, ?, ?, ?)", rows)
    conn.commit()

    plan = cur.execute("""
        EXPLAIN QUERY PLAN
        SELECT id, customer_id, status, amount_cents, created_at
        FROM orders
        WHERE customer_id = 42 AND status = 'paid'
        ORDER BY created_at DESC
        LIMIT 25
    """).fetchall()

    res_rows = cur.execute("""
        SELECT id, customer_id, status, amount_cents, created_at
        FROM orders
        WHERE customer_id = 42 AND status = 'paid'
        ORDER BY created_at DESC
        LIMIT 25
    """).fetchall()

    res_hash = hashlib.sha256(json.dumps(res_rows).encode('utf-8')).hexdigest()
    hashes[run] = {'plan': [list(p) for p in plan], 'row_count': len(res_rows), 'hash': res_hash}
    conn.close()

with open(os.path.join(base_dir, 't5-baseline.json'), 'w', encoding='utf-8') as f:
    json.dump(hashes, f, indent=2)

print(json.dumps(hashes, indent=2))
