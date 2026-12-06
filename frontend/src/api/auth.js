const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8007'

async function readResponse(response) {
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || 'Request failed')
    }

    return data
}

export async function registerUser(credentials) {
    const response = await fetch(`${API_BASE_URL}/Auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials) 
    })

    return readResponse(response)
}

export async function loginUser(credentials) {
    const response = await fetch(`${API_BASE_URL}/Auth/login`,{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(credentials)
    })

    return readResponse(response)
}