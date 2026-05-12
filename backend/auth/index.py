"""Auth: register and login users. Returns session token."""
import json, os, uuid, hashlib, secrets
import psycopg2
import psycopg2.errors

CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Session-Token',
}

def get_conn():
    return psycopg2.connect(os.environ['DATABASE_URL'])

def hash_password(pw: str) -> str:
    return hashlib.sha256(pw.encode()).hexdigest()

def handler(event: dict, context) -> dict:
    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': CORS, 'body': ''}

    body = json.loads(event.get('body') or '{}')
    action = body.get('action')
    email = (body.get('email') or '').strip().lower()
    password = body.get('password') or ''
    username = (body.get('username') or '').strip().lower()
    schema = os.environ.get('MAIN_DB_SCHEMA', 'public')

    if not email or not password:
        return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Email and password required'})}

    conn = get_conn()
    cur = conn.cursor()

    try:
        if action == 'register':
            if not username:
                return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Username required'})}
            if not all(c.isalnum() or c in '_-' for c in username):
                return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Username can only contain letters, numbers, _ and -'})}
            if len(username) < 2 or len(username) > 30:
                return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Username must be 2-30 chars'})}

            pw_hash = hash_password(password)
            user_id = str(uuid.uuid4())
            token = secrets.token_hex(32)

            cur.execute(
                f'INSERT INTO "{schema}".users (id, email, password_hash, username) VALUES (%s, %s, %s, %s)',
                (user_id, email, pw_hash, username)
            )
            cur.execute(
                f'INSERT INTO "{schema}".profiles (user_id, display_name) VALUES (%s, %s)',
                (user_id, username)
            )
            conn.commit()

            return {
                'statusCode': 200,
                'headers': CORS,
                'body': json.dumps({'token': token, 'user_id': user_id, 'username': username})
            }

        elif action == 'login':
            pw_hash = hash_password(password)
            cur.execute(
                f'SELECT id, username FROM "{schema}".users WHERE email = %s AND password_hash = %s',
                (email, pw_hash)
            )
            row = cur.fetchone()
            if not row:
                return {'statusCode': 401, 'headers': CORS, 'body': json.dumps({'error': 'Invalid email or password'})}

            user_id, uname = row
            token = secrets.token_hex(32)

            return {
                'statusCode': 200,
                'headers': CORS,
                'body': json.dumps({'token': token, 'user_id': str(user_id), 'username': uname})
            }

        else:
            return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Invalid action'})}

    except Exception as e:
        conn.rollback()
        if 'unique' in str(e).lower() or 'duplicate' in str(e).lower():
            return {'statusCode': 409, 'headers': CORS, 'body': json.dumps({'error': 'Email or username already taken'})}
        raise
    finally:
        cur.close()
        conn.close()