import * as crypto from 'crypto';

export interface S3Config {
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  publicBase: string;
}

export function getS3Config(): S3Config | null {
  const bucket = process.env.AWS_S3_BUCKET?.trim();
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY?.trim();
  const region = (process.env.AWS_REGION || 'eu-north-1').trim();
  const publicBase = process.env.AWS_S3_PUBLIC_URL?.trim();

  if (!bucket || !accessKeyId || !secretAccessKey) {
    return null;
  }

  return {
    bucket,
    accessKeyId,
    secretAccessKey,
    region,
    publicBase:
      publicBase?.replace(/\/$/, '') ||
      `https://${bucket}.s3.${region}.amazonaws.com`,
  };
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data).digest();
}

export async function signedS3Request(
  method: 'PUT' | 'DELETE',
  objectKey: string,
  body?: Buffer,
  contentType?: string,
): Promise<{ ok: boolean; status: number; publicUrl: string; errorText?: string }> {
  const cfg = getS3Config();
  if (!cfg) {
    return { ok: false, status: 500, publicUrl: '', errorText: 'S3 not configured' };
  }

  const host = `${cfg.bucket}.s3.${cfg.region}.amazonaws.com`;
  const encodedKey = objectKey
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  const canonicalUri = `/${encodedKey}`;
  const url = `https://${host}${canonicalUri}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);

  const payloadHash = sha256Hex(body ?? Buffer.alloc(0));

  const canonicalHeaders =
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';

  const canonicalRequest = [
    method,
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${cfg.region}/s3/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, cfg.region);
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = hmacSha256(kSigning, stringToSign).toString('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const headers: Record<string, string> = {
    'x-amz-date': amzDate,
    'x-amz-content-sha256': payloadHash,
    Authorization: authorization,
  };

  if (method === 'PUT' && contentType) {
    headers['Content-Type'] = contentType;
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  }

  const res = await fetch(url, {
    method,
    headers,
    body: method === 'PUT' && body ? new Uint8Array(body) : undefined,
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    return { ok: false, status: res.status, publicUrl: '', errorText };
  }

  return {
    ok: true,
    status: res.status,
    publicUrl: `${cfg.publicBase}/${encodedKey}`,
  };
}
