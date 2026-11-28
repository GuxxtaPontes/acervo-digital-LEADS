
export async function localizarIP(ip) {
  try {
    if (
      !ip ||
      ip === '::1' ||
      ip === '127.0.0.1' ||
      ip.startsWith('::ffff:127.')
    ) {
      return null;
    }

    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (!data.success) {
      return null;
    }

    return {
      city: data.city || null,
      region: data.region || null,
      country: data.country || null
    };

  } catch (error) {
    console.error('Erro ao localizar IP:', error);
    return null;
  }
}