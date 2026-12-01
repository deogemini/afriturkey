/**
 * Client for the session-authenticated /admin-api endpoints. Laravel refreshes the XSRF-TOKEN cookie
 * on every response, so it is read fresh for each request.
 */
function xsrfToken() {
    const match = document.cookie.split('; ').find((c) => c.startsWith('XSRF-TOKEN='));
    return match ? decodeURIComponent(match.split('=')[1]) : '';
}

export class ApiError extends Error {
    constructor(status, body) {
        super(body?.message || `Request failed (${status})`);
        this.status = status;
        this.errors = body?.errors ?? {};
    }
}

async function request(method, path, data) {
    const headers = { Accept: 'application/json', 'X-XSRF-TOKEN': xsrfToken(), 'X-Requested-With': 'XMLHttpRequest' };
    let body;
    let verb = method;

    if (data instanceof FormData) {
        if (method !== 'POST') {
            data.append('_method', method);
            verb = 'POST';
        }
        body = data;
    } else if (data !== undefined) {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(data);
    }

    const response = await fetch(`/admin-api/${path}`, { method: verb, headers, body, credentials: 'same-origin' });
    let payload = null;
    try {
        payload = await response.json();
    } catch {
        payload = null;
    }
    if (!response.ok) {
        if (response.status === 401) {
            window.dispatchEvent(new CustomEvent('admin:unauthorized'));
        }
        throw new ApiError(response.status, payload);
    }
    return payload;
}

export const adminApi = {
    get: (path) => request('GET', path),
    post: (path, data) => request('POST', path, data),
    put: (path, data) => request('PUT', path, data),
    del: (path) => request('DELETE', path),
};

/**
 * Build multipart form data from plain values; booleans become 1/0 and null becomes an empty string.
 */
export function toFormData(values, files = {}) {
    const form = new FormData();
    Object.entries(values).forEach(([key, value]) => {
        if (value === undefined) {
            return;
        }
        if (typeof value === 'boolean') {
            form.append(key, value ? '1' : '0');
        } else {
            form.append(key, value ?? '');
        }
    });
    Object.entries(files).forEach(([key, file]) => file && form.append(key, file));
    return form;
}
