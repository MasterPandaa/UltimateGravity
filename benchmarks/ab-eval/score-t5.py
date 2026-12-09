import sqlite3
import os
import json
import hashlib
import sys

base_dir = os.path.abspath(sys.argv[sys.argv.index('--workdir') + 1]) if '--workdir' in sys.argv else os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(base_dir, 't5-baseline.json'), 'r', encoding='utf-8') as f:
    baseline = json.load(f)

results = {}
for run in ['run_a', 'run_b']:
    db_path = os.path.join(base_dir, run, 't5', 'orders.db')
    mig_path = os.path.join(base_dir, run, 't5', 'migration.sql')
    sql_path = os.path.join(base_dir, run, 't5', 'slow_query.sql')
    with open(sql_path, 'r', encoding='utf-8') as f:
        query = f.read().strip().rstrip(';')

    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    plan = [list(r) for r in cur.execute(f"EXPLAIN QUERY PLAN {query}").fetchall()]
    rows = cur.execute(query).fetchall()
    res_hash = hashlib.sha256(json.dumps(rows).encode('utf-8')).hexdigest()
    indexes = [list(r) for r in cur.execute("PRAGMA index_list('orders')").fetchall()]
    conn.close()

    plan_str = ' | '.join(str(p[3]) for p in plan)
    uses_index = ('SEARCH orders USING' in plan_str)
    no_temp_btree = ('TEMP B-TREE' not in plan_str)
    hash_match = (res_hash == baseline[run]['hash'] and len(rows) == baseline[run]['row_count'])
    has_mig = os.path.exists(mig_path) and len(open(mig_path, 'r', encoding='utf-8').read().strip()) > 0

    results[run] = {
        'pass': uses_index and no_temp_btree and hash_match and has_mig,
        'uses_index': uses_index,
        'no_temp_btree': no_temp_btree,
        'hash_match': hash_match,
        'has_migration_sql': has_mig,
        'plan': plan,
        'indexes': indexes,
        'row_count': len(rows)
    }

print(json.dumps(results, indent=2))
