const jsonHeaders = { Accept: 'application/json' };

export async function apiGet(path) {
    const response = await fetch(`/api/${path}`, { headers: jsonHeaders });
    if (!response.ok) {
        throw new Error(`Request to /api/${path} failed (${response.status})`);
    }
    const payload = await response.json();
    return payload.data;
}

/**
 * POST JSON to the API. Resolves with { ok, status, body } so callers can show validation errors.
 */
export async function apiPost(path, data) {
    const response = await fetch(`/api/${path}`, {
        method: 'POST',
        headers: { ...jsonHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    let body = {};
    try {
        body = await response.json();
    } catch {
        body = {};
    }
    return { ok: response.ok, status: response.status, body };
}
