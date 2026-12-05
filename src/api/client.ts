export type GetIdToken = () => Promise<string | null>

export interface ApiContext {
    getIdToken: GetIdToken
    signal?: AbortSignal
}

export class ApiError extends Error {
    readonly status: number

    constructor(status: number) {
        super(`Request failed with status ${status}`)
        this.name = 'ApiError'
        this.status = status
    }
}

export async function apiFetch(path: string, { getIdToken, signal }: ApiContext): Promise<Response> {
    const token = await getIdToken()
    const response = await fetch(path, {
        ...(signal ? { signal } : {}),
        headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    if (!response.ok) {
        throw new ApiError(response.status)
    }
    return response
}

export async function apiJson<T>(path: string, api: ApiContext): Promise<T> {
    const response = await apiFetch(path, api)
    return response.json() as Promise<T>
}
