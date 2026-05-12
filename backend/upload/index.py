"""Upload avatar image to S3 and return CDN URL."""
import json, os, base64, uuid
import boto3
import psycopg2

CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-User-Id',
}

def handler(event: dict, context) -> dict:
    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': CORS, 'body': ''}

    user_id = (event.get('headers') or {}).get('X-User-Id', '')
    if not user_id:
        return {'statusCode': 401, 'headers': CORS, 'body': json.dumps({'error': 'Unauthorized'})}

    body = json.loads(event.get('body') or '{}')
    data_url = body.get('data_url', '')

    if not data_url.startswith('data:image/'):
        return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Invalid image data'})}

    header, encoded = data_url.split(',', 1)
    ext = header.split('/')[1].split(';')[0]
    if ext not in ('jpeg', 'jpg', 'png', 'gif', 'webp'):
        return {'statusCode': 400, 'headers': CORS, 'body': json.dumps({'error': 'Unsupported format'})}

    img_bytes = base64.b64decode(encoded)
    key = f'avatars/{user_id}/{uuid.uuid4()}.{ext}'

    s3 = boto3.client(
        's3',
        endpoint_url='https://bucket.ezst.app',
        aws_access_key_id=os.environ['AWS_ACCESS_KEY_ID'],
        aws_secret_access_key=os.environ['AWS_SECRET_ACCESS_KEY'],
    )
    s3.put_object(Bucket='files', Key=key, Body=img_bytes, ContentType=f'image/{ext}')

    cdn_url = f"https://cdn.ezst.app/projects/{os.environ['AWS_ACCESS_KEY_ID']}/bucket/{key}"
    return {'statusCode': 200, 'headers': CORS, 'body': json.dumps({'url': cdn_url})}
