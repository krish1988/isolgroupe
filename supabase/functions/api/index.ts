import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'npm:@supabase/supabase-js@2.49.1';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Authorization, apikey, x-admin-email, x-admin-pass',
};

const ALLOWED_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json',
    },
  });
}

function getSupabaseAdmin() {
  const url = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function verifyAdmin(email?: string | null, password?: string | null): boolean {
  const expectedEmail = (Deno.env.get('ADMIN_EMAIL') || 'contact@isolgroupe.fr')
    .trim()
    .toLowerCase();
  const expectedPassword = Deno.env.get('ADMIN_PASSWORD') || 'isol2026';
  const providedEmail = (email || '').trim().toLowerCase();
  return Boolean(
    providedEmail &&
      password &&
      providedEmail === expectedEmail &&
      password === expectedPassword,
  );
}

// =====================================================================
// ZERO-DEPENDENCY AWS S3 SIGNATURE V4 (Web Crypto) — eu-north-1 default
// =====================================================================
function toHex(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(data: Uint8Array | string): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return toHex(hash);
}

async function hmacSha256(
  key: Uint8Array | string,
  data: string,
): Promise<Uint8Array> {
  const keyBytes =
    typeof key === 'string' ? new TextEncoder().encode(key) : key;
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign(
    'HMAC',
    cryptoKey,
    new TextEncoder().encode(data),
  );
  return new Uint8Array(sig);
}

function getS3Config() {
  const bucket = Deno.env.get('AWS_S3_BUCKET')?.trim();
  const accessKeyId = Deno.env.get('AWS_ACCESS_KEY_ID')?.trim();
  const secretAccessKey = Deno.env.get('AWS_SECRET_ACCESS_KEY')?.trim();
  const region = (Deno.env.get('AWS_REGION') || 'eu-north-1').trim();
  const publicBase = Deno.env.get('AWS_S3_PUBLIC_URL')?.trim();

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

async function signedS3Request(
  method: 'PUT' | 'DELETE',
  objectKey: string,
  body?: Uint8Array,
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

  const payloadHash = await sha256Hex(body ?? new Uint8Array(0));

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
    await sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = await hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = await hmacSha256(kDate, cfg.region);
  const kService = await hmacSha256(kRegion, 's3');
  const kSigning = await hmacSha256(kService, 'aws4_request');
  const signature = toHex(await hmacSha256(kSigning, stringToSign));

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
    body: method === 'PUT' ? body : undefined,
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

function decodeBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function mapGalleryRow(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    location: row.location,
    description: row.description,
    imageUrl: row.image_url,
    fileName: row.storage_key || undefined,
    storageProvider: row.storage_provider,
    featured: Boolean(row.featured),
    createdAt: row.created_at,
  };
}

function mapQuoteRow(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    address: row.address,
    postalCode: row.postal_code,
    city: row.city,
    serviceType: row.service_type,
    propertyType: row.property_type,
    surfaceArea: Number(row.surface_area || 0),
    budgetRange: row.budget_range,
    projectDetails: row.project_details,
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapContactRow(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(req.url);
  // Strip /functions/v1/api or /api prefix cleanly
  const route = url.pathname
    .replace(/^\/functions\/v1\/api/, '')
    .replace(/^\/api/, '')
    .replace(/\/+$/, '') || '/';

  const supabase = getSupabaseAdmin();

  try {
    // -----------------------------------------------------------------
    // GET /health
    // -----------------------------------------------------------------
    if (req.method === 'GET' && (route === '/health' || route === '/')) {
      const s3Configured = Boolean(getS3Config());
      return jsonResponse({
        status: 'ok',
        service: 'ISOL GROUPE Supabase Backend API',
        database: 'supabase-postgres',
        storage: s3Configured
          ? `aws-s3 (${Deno.env.get('AWS_REGION') || 'eu-north-1'})`
          : 'supabase-storage-fallback',
        timestamp: new Date().toISOString(),
      });
    }

    // -----------------------------------------------------------------
    // POST /gallery/auth
    // -----------------------------------------------------------------
    if (req.method === 'POST' && route === '/gallery/auth') {
      const body = await req.json().catch(() => ({}));
      const valid = verifyAdmin(body?.email, body?.password);
      return jsonResponse({ valid });
    }

    // -----------------------------------------------------------------
    // GET /gallery
    // -----------------------------------------------------------------
    if (req.method === 'GET' && route === '/gallery') {
      const category = url.searchParams.get('category');
      let query = supabase
        .from('gallery_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (category && category !== 'Tous') {
        query = query.eq('category', category);
      }

      const { data, error } = await query;
      if (error) return jsonResponse({ message: error.message }, 500);
      return jsonResponse((data || []).map(mapGalleryRow));
    }

    // -----------------------------------------------------------------
    // POST /gallery (Upload to AWS S3 eu-north-1 or Supabase Storage fallback)
    // -----------------------------------------------------------------
    if (req.method === 'POST' && route === '/gallery') {
      const adminEmail = req.headers.get('x-admin-email');
      const adminPass = req.headers.get('x-admin-pass');
      if (!verifyAdmin(adminEmail, adminPass)) {
        return jsonResponse(
          { message: 'Identifiants administrateur invalides.' },
          401,
        );
      }

      const body = await req.json();
      const title = String(body.title || '').trim();
      const category = String(body.category || '').trim();
      if (!title || !category) {
        return jsonResponse(
          { message: 'Le titre et la catégorie sont requis.' },
          400,
        );
      }

      const id =
        'GAL-' +
        Date.now() +
        '-' +
        Math.random().toString(36).substring(2, 6).toUpperCase();

      let finalImageUrl = String(body.imageUrl || '').trim();
      let storageKey: string | null = null;
      let storageProvider = 'static';

      if (typeof body.imageData === 'string' && body.imageData.length > 0) {
        const match = body.imageData.match(
          /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/,
        );
        if (!match) {
          return jsonResponse(
            { message: 'Format d’image invalide (JPG, PNG, WEBP, GIF).' },
            400,
          );
        }

        const mimeType = match[1].toLowerCase();
        const ext = ALLOWED_MIME_EXTENSIONS[mimeType];
        if (!ext) {
          return jsonResponse(
            { message: 'Type de fichier non supporté (JPG, PNG, WEBP, GIF).' },
            400,
          );
        }

        const bytes = decodeBase64(match[2]);
        if (bytes.byteLength > 15 * 1024 * 1024) {
          return jsonResponse(
            { message: 'L’image dépasse la limite de 15 Mo.' },
            400,
          );
        }

        const objectKey = `gallery/${id}.${ext}`;
        const s3Cfg = getS3Config();

        if (s3Cfg) {
          const uploadRes = await signedS3Request('PUT', objectKey, bytes, mimeType);
          if (!uploadRes.ok) {
            return jsonResponse(
              {
                message: `Erreur AWS S3 (${uploadRes.status}): ${uploadRes.errorText || 'Upload refusé'}`,
              },
              502,
            );
          }
          finalImageUrl = uploadRes.publicUrl;
          storageKey = objectKey;
          storageProvider = 's3';
        } else {
          // Fallback to Supabase Storage public bucket 'gallery' until AWS S3 secrets are added
          const filePath = `${id}.${ext}`;
          const { error: uploadErr } = await supabase.storage
            .from('gallery')
            .upload(filePath, bytes, {
              contentType: mimeType,
              upsert: true,
            });
          if (uploadErr) {
            return jsonResponse(
              { message: `Erreur stockage : ${uploadErr.message}` },
              500,
            );
          }
          const { data: pubData } = supabase.storage
            .from('gallery')
            .getPublicUrl(filePath);
          finalImageUrl = pubData.publicUrl;
          storageKey = filePath;
          storageProvider = 'supabase';
        }
      }

      if (!finalImageUrl) {
        return jsonResponse(
          { message: 'Veuillez fournir une photo à téléverser.' },
          400,
        );
      }

      const { data, error } = await supabase
        .from('gallery_items')
        .insert({
          id,
          title,
          category,
          location: String(body.location || 'Huningue (68330)').trim(),
          description: String(body.description || '').trim(),
          image_url: finalImageUrl,
          storage_key: storageKey,
          storage_provider: storageProvider,
          featured: Boolean(body.featured),
        })
        .select('*')
        .single();

      if (error) return jsonResponse({ message: error.message }, 500);

      return jsonResponse(
        {
          success: true,
          message: 'Photo ajoutée à la galerie ISOL GROUPE.',
          storageProvider,
          item: mapGalleryRow(data),
        },
        201,
      );
    }

    // -----------------------------------------------------------------
    // PATCH /gallery/:id & DELETE /gallery/:id
    // -----------------------------------------------------------------
    const galleryIdMatch = route.match(/^\/gallery\/([^/]+)$/);
    if (galleryIdMatch) {
      const id = decodeURIComponent(galleryIdMatch[1]);
      const adminEmail = req.headers.get('x-admin-email');
      const adminPass = req.headers.get('x-admin-pass');
      if (!verifyAdmin(adminEmail, adminPass)) {
        return jsonResponse(
          { message: 'Identifiants administrateur invalides.' },
          401,
        );
      }

      if (req.method === 'PATCH') {
        const body = await req.json();
        const updates: Record<string, unknown> = {};
        if (body.title !== undefined) updates.title = String(body.title).trim();
        if (body.category !== undefined) updates.category = String(body.category).trim();
        if (body.location !== undefined) updates.location = String(body.location).trim();
        if (body.description !== undefined) updates.description = String(body.description).trim();
        if (body.featured !== undefined) updates.featured = Boolean(body.featured);

        const { data, error } = await supabase
          .from('gallery_items')
          .update(updates)
          .eq('id', id)
          .select('*')
          .single();

        if (error || !data) {
          return jsonResponse({ message: 'Photo introuvable.' }, 404);
        }

        return jsonResponse({
          success: true,
          message: 'Photo mise à jour avec succès.',
          item: mapGalleryRow(data),
        });
      }

      if (req.method === 'DELETE') {
        const { data: existing, error: fetchErr } = await supabase
          .from('gallery_items')
          .select('*')
          .eq('id', id)
          .single();

        if (fetchErr || !existing) {
          return jsonResponse({ message: 'Photo introuvable.' }, 404);
        }

        const { error: delErr } = await supabase
          .from('gallery_items')
          .delete()
          .eq('id', id);
        if (delErr) return jsonResponse({ message: delErr.message }, 500);

        if (existing.storage_key) {
          if (existing.storage_provider === 's3') {
            await signedS3Request('DELETE', existing.storage_key).catch(() => {});
          } else if (existing.storage_provider === 'supabase') {
            await supabase.storage
              .from('gallery')
              .remove([existing.storage_key])
              .catch(() => {});
          }
        }

        return jsonResponse({
          success: true,
          message: 'Photo supprimée de la galerie.',
          id,
        });
      }
    }

    // -----------------------------------------------------------------
    // QUOTES: POST /quotes (public) & GET /quotes (admin)
    // -----------------------------------------------------------------
    if (route === '/quotes') {
      if (req.method === 'POST') {
        const body = await req.json();
        const id =
          'QUOTE-' +
          Date.now() +
          '-' +
          Math.random().toString(36).substring(2, 7).toUpperCase();

        const { data, error } = await supabase
          .from('quotes')
          .insert({
            id,
            name: String(body.name || '').trim(),
            email: String(body.email || '').trim(),
            phone: String(body.phone || '').trim(),
            address: String(body.address || '').trim(),
            postal_code: String(body.postalCode || '').trim(),
            city: String(body.city || '').trim(),
            service_type: String(body.serviceType || 'Isolation Thermique (ITE)').trim(),
            property_type: String(body.propertyType || 'Maison individuelle').trim(),
            surface_area: Number(body.surfaceArea || 0),
            budget_range: String(body.budgetRange || 'Non spécifié').trim(),
            project_details: String(body.projectDetails || '').trim(),
            status: 'NOUVEAU',
          })
          .select('*')
          .single();

        if (error) return jsonResponse({ message: error.message }, 500);

        return jsonResponse(
          {
            success: true,
            message:
              "Votre dossier a été transmis à notre bureau d'études à Huningue. Réponse sous 24h ouvrées.",
            quote: mapQuoteRow(data),
          },
          201,
        );
      }

      if (req.method === 'GET') {
        const adminEmail = req.headers.get('x-admin-email');
        const adminPass = req.headers.get('x-admin-pass');
        if (!verifyAdmin(adminEmail, adminPass)) {
          return jsonResponse({ message: 'Accès administrateur requis.' }, 401);
        }

        const { data, error } = await supabase
          .from('quotes')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) return jsonResponse({ message: error.message }, 500);
        return jsonResponse((data || []).map(mapQuoteRow));
      }
    }

    // -----------------------------------------------------------------
    // CONTACT: POST /contact (public) & GET /contact (admin)
    // -----------------------------------------------------------------
    if (route === '/contact') {
      if (req.method === 'POST') {
        const body = await req.json();
        const id =
          'MSG-' +
          Date.now() +
          '-' +
          Math.random().toString(36).substring(2, 7).toUpperCase();

        const { data, error } = await supabase
          .from('contacts')
          .insert({
            id,
            name: String(body.name || '').trim(),
            email: String(body.email || '').trim(),
            phone: String(body.phone || '').trim(),
            subject: String(body.subject || 'Demande de renseignement').trim(),
            message: String(body.message || '').trim(),
            status: 'NON_LU',
          })
          .select('*')
          .single();

        if (error) return jsonResponse({ message: error.message }, 500);

        return jsonResponse(
          {
            success: true,
            message:
              'Merci ! Votre message a bien été enregistré. Notre équipe à Huningue vous répondra sous 24h ouvrées.',
            contact: mapContactRow(data),
          },
          201,
        );
      }

      if (req.method === 'GET') {
        const adminEmail = req.headers.get('x-admin-email');
        const adminPass = req.headers.get('x-admin-pass');
        if (!verifyAdmin(adminEmail, adminPass)) {
          return jsonResponse({ message: 'Accès administrateur requis.' }, 401);
        }

        const { data, error } = await supabase
          .from('contacts')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) return jsonResponse({ message: error.message }, 500);
        return jsonResponse((data || []).map(mapContactRow));
      }
    }

    return jsonResponse({ message: `Route introuvable: ${route}` }, 404);
  } catch (err) {
    return jsonResponse(
      { message: (err as Error).message || 'Erreur serveur interne.' },
      500,
    );
  }
});
