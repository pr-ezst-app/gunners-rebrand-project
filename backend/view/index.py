"""View counter: increment view count for a profile."""
import json, os
import psycopg2

CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
}

def get_conn():
    return psycopg2.connect(os.environ['DATABASE_URL'])

def handler(event: dict, context) -> dict:
    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': CORS, 'body': ''}

    schema = os.environ.get('MAIN_DB_SCHEMA', 'public')
    body = json.loads(event.get('body') or '{}')
    username = (body.get('username') or '').strip().lower()

    if not username:
        return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'username required'})}

    conn = get_conn()
    cur = conn.cursor()

    try:
        cur.execute(f'''
            UPDATE "{schema}".profiles SET view_count = view_count + 1
            WHERE user_id = (SELECT id FROM "{schema}".users WHERE username = %s)
            RETURNING view_count
        ''', (username,))
        row = cur.fetchone()
        conn.commit()
        if not row:
            return {'statusCode': 404, 'headers': CORS, 'body': json.dumps({'error': 'Not found'})}
        return {'statusCode': 200, 'headers': CORS, 'body': json.dumps({'view_count': row[0]})}
    finally:
        cur.close()
        conn.close()