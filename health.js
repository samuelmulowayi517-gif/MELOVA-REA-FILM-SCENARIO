export async function onRequest({ env }) {
  const configured = Boolean(env.REA_PROVIDER_URL && env.REA_PROVIDER_API_KEY);
  return Response.json({
    ok: true,
    service: 'MELOVA REA FILM & SERIES',
    version: '08.3.0',
    deployment: 'cloudflare-pages-functions',
    providerConfigured: configured,
    capabilities: [
      'script', 'characters', 'locations', 'storyboard', 'scene-video',
      'animation-2d-3d', 'voice', 'lip-sync', 'dubbing', 'subtitles',
      'music', 'effects', 'assembly', 'render', 'quality'
    ],
    message: configured
      ? 'Passerelle Cloudflare active; fournisseur configuré. Tester les routes REA.'
      : 'Déploiement Cloudflare actif; fournisseur IA non configuré. Les fonctions locales restent disponibles.'
  }, { headers: { 'Cache-Control': 'no-store' } });
}
