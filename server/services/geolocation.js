export async function localizarIP(ip) {
  try {
    if (!ip) {
      return null;
    }

    // Remove o prefixo IPv6-mapped (::ffff:) para obter o IPv4 limpo
    const cleanIp = ip.replace(/^::ffff:/i, '').trim();

    if (
      !cleanIp ||
      cleanIp === '::1' ||
      cleanIp === '127.0.0.1' ||
      cleanIp.startsWith('127.')
    ) {
      return null;
    }

    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(cleanIp)}`
    );

    if (!response.ok) {
      console.error('Falha HTTP na geolocalização:', response.status);
      return null;
    }

    const data = await response.json();

    if (!data.success) {
      console.warn('ipwho.is não localizou o IP:', cleanIp, data.message);
      return null;
    }

    return {
      city: data.city || null,
      region: data.region || null,
      country: data.country || null,
    };
  } catch (error) {
    console.error('Erro ao localizar IP:', error);
    return null;
  }
}