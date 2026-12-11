const dns = require('dns').promises;
const net = require('net');

function measureTcpLatency(host, port, timeoutMs = 2500) {
  return new Promise((resolve) => {
    const start = performance.now();
    const socket = net.createConnection({ host, port });
    let settled = false;

    const done = (val) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(val);
    };

    socket.setTimeout(timeoutMs);
    socket.on('connect', () => {
      const elapsed = Math.round((performance.now() - start) * 100) / 100;
      done(elapsed);
    });
    socket.on('timeout', () => done(-1));
    socket.on('error', () => done(-1));
  });
}

function isPrivateOrBlockedHost(hostname) {
  const lower = hostname.toLowerCase();
  if (lower === 'localhost' || lower.endsWith('.local') || lower.endsWith('.internal')) return true;
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.|::1|fc|fd|fe80)/i.test(lower)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(lower)) return true;
  return false;
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Metode tidak didukung.' });
  }

  const rawInput = req.method === 'POST'
    ? (req.body && typeof req.body === 'object' ? req.body.url : '')
    : (req.query && req.query.url ? req.query.url : '');

  let targetUrl = String(rawInput || '').trim();
  if (!targetUrl) {
    return res.status(400).json({ error: 'Masukkan domain atau URL target terlebih dahulu.' });
  }
  if (!/^https?:\/\//i.test(targetUrl)) {
    targetUrl = 'https://' + targetUrl;
  }

  let parsed;
  try {
    parsed = new URL(targetUrl);
  } catch {
    return res.status(400).json({ error: 'Format URL tidak valid.' });
  }

  const domain = parsed.hostname;
  if (!domain || !domain.includes('.') || isPrivateOrBlockedHost(domain)) {
    return res.status(400).json({ error: 'Domain tidak valid atau termasuk alamat jaringan lokal.' });
  }

  try {
    const lookup = await dns.lookup(domain);
    const ip = lookup.address;
    if (isPrivateOrBlockedHost(ip)) {
      return res.status(400).json({ error: 'Alamat IP target termasuk jaringan privat.' });
    }

    const port = parsed.protocol === 'https:' ? 443 : 80;
    const latency = await measureTcpLatency(ip, port, 2500);

    let httpCode = 0;
    let serverSoftware = 'Unknown / Hidden';
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 4500);
      const headRes = await fetch(parsed.toString(), {
        method: 'HEAD',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MultimediaNetworkScanner/1.0)' }
      });
      clearTimeout(t);
      httpCode = headRes.status;
      const srv = headRes.headers.get('server');
      if (srv) serverSoftware = srv.trim();
    } catch {
      httpCode = 0;
    }

    let aiScore = 100;
    let predictedHardware = 'Standard Cloud Instance (2 vCPU, 4GB RAM)';
    let networkQuality = 'Excellent';

    if (latency > 300 || latency === -1) {
      aiScore = 40;
      networkQuality = 'Poor / High Congestion';
    } else if (latency > 150) {
      aiScore = 70;
      networkQuality = 'Moderate / Average';
    }

    const lowerSrv = serverSoftware.toLowerCase();
    if (lowerSrv.includes('cloudflare')) {
      predictedHardware = 'Edge CDN Network (Distributed Proxy)';
    } else if (lowerSrv.includes('nginx') && latency > -1 && latency < 90) {
      predictedHardware = 'High-Performance Dedicated Server (SSD, Optimized RAM)';
    } else if (lowerSrv.includes('vercel')) {
      predictedHardware = 'Serverless Edge Network (Global Anycast)';
    } else if (httpCode >= 400 || httpCode === 0) {
      aiScore = 30;
      predictedHardware = 'Server Down / Restricted Access';
    }

    return res.status(200).json({
      domain,
      ip,
      port,
      latency,
      http_code: httpCode,
      server_software: serverSoftware,
      ai_score: aiScore,
      network_quality: networkQuality,
      predicted_hardware: predictedHardware
    });
  } catch (err) {
    return res.status(502).json({ error: 'Gagal meresolusi domain target: ' + (err.message || 'DNS error') });
  }
};
