export default {
  async fetch(req, env) {
    const out = [];
    try { out.push('keys:' + Object.keys(env).join(',')); } catch (e) { out.push('keysERR:' + e.message); }
    try { const s = { ...env }; out.push('spread:ok KV=' + !!s.KV); } catch (e) { out.push('spreadERR:' + e.message); }
    try { const v = await env.KV.get('cfg', 'json'); out.push('kvget:' + JSON.stringify(v)); } catch (e) { out.push('kvERR:' + e.message); }
    try { const { connect } = await import('cloudflare:sockets'); out.push('sockets:' + typeof connect); } catch (e) { out.push('socketsERR:' + e.message); }
    return new Response(out.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  },
  async scheduled() {},
};
