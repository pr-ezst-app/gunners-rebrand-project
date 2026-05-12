"""Profile: get and update user profile data including links, badges, background, music."""
import json, os
import psycopg2
import psycopg2.extras

CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-User-Id',
}

def get_conn():
    return psycopg2.connect(os.environ['DATABASE_URL'])

def handler(event: dict, context) -> dict:
    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': CORS, 'body': ''}

    schema = os.environ.get('MAIN_DB_SCHEMA', 'public')
    method = event.get('httpMethod', 'GET')
    params = event.get('queryStringParameters') or {}
    username = params.get('username', '').strip().lower()

    conn = get_conn()
    cur = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)

    try:
        if method == 'GET':
            if not username:
                return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'username required'})}

            cur.execute(f'SELECT id FROM "{schema}".users WHERE username = %s', (username,))
            user = cur.fetchone()
            if not user:
                return {'statusCode': 404, 'headers': CORS, 'body': json.dumps({'error': 'User not found'})}

            cur.execute(f'SELECT * FROM "{schema}".profiles WHERE user_id = %s', (user['id'],))
            profile = cur.fetchone()
            if not profile:
                return {'statusCode': 404, 'headers': CORS, 'body': json.dumps({'error': 'Profile not found'})}

            cur.execute(
                f'SELECT platform, url, display_order FROM "{schema}".social_links WHERE profile_id = %s ORDER BY display_order',
                (profile['id'],)
            )
            links = cur.fetchall()

            return {
                'statusCode': 200,
                'headers': CORS,
                'body': json.dumps({
                    'username': username,
                    'display_name': profile['display_name'],
                    'bio': profile['bio'],
                    'avatar_url': profile['avatar_url'],
                    'background_type': profile['background_type'],
                    'background_value': profile['background_value'],
                    'music_url': profile['music_url'],
                    'music_title': profile['music_title'],
                    'badges': profile['badges'] or [],
                    'view_count': profile['view_count'],
                    'links': [dict(l) for l in links],
                })
            }

        elif method == 'POST':
            user_id = (event.get('headers') or {}).get('X-User-Id', '')
            if not user_id:
                return {'statusCode': 401, 'headers': CORS, 'body': json.dumps({'error': 'Unauthorized'})}

            body = json.loads(event.get('body') or '{}')

            cur.execute(f'SELECT id FROM "{schema}".profiles WHERE user_id = %s', (user_id,))
            prof = cur.fetchone()
            if not prof:
                return {'statusCode': 404, 'headers': CORS, 'body': json.dumps({'error': 'Profile not found'})}

            profile_id = str(prof['id'])

            cur.execute(f'''
                UPDATE "{schema}".profiles SET
                    display_name = %s,
                    bio = %s,
                    avatar_url = %s,
                    background_type = %s,
                    background_value = %s,
                    music_url = %s,
                    music_title = %s,
                    badges = %s,
                    updated_at = NOW()
                WHERE user_id = %s
            ''', (
                body.get('display_name'),
                body.get('bio'),
                body.get('avatar_url'),
                body.get('background_type', 'color'),
                body.get('background_value', '#0a0a0a'),
                body.get('music_url'),
                body.get('music_title'),
                body.get('badges', []),
                user_id
            ))

            if 'links' in body:
                cur.execute(f'DELETE FROM "{schema}".social_links WHERE profile_id = %s', (profile_id,))
                for i, link in enumerate(body['links']):
                    cur.execute(
                        f'INSERT INTO "{schema}".social_links (profile_id, platform, url, display_order) VALUES (%s, %s, %s, %s)',
                        (profile_id, link['platform'], link['url'], i)
                    )

            conn.commit()
            return {'statusCode': 200, 'headers': CORS, 'body': json.dumps({'ok': True})}

        else:
            return {'statusCode': 405, 'headers': CORS, 'body': json.dumps({'error': 'Method not allowed'})}

    finally:
        cur.close()
        conn.close()