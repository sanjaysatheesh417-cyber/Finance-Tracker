import { useState } from "react";
import { loginUser, registerUser } from "../api/auth";

export function AuthForm({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setIsSubmitting(true)

        try{
            if(isRegistering) {
                await registerUser({username, password})
            }

            const result = await loginUser({ username, password })
            sessionStorage.setItem('access_token', result.access_token)
            onLogin()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Authentication failed')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section>
            <h1>{isRegistering ? 'create account' : 'log in'}</h1>

            <form onSubmit={handleSubmit}>
                <label>
                    username
                    <input
                    value={username}
                    onChange={event => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                    />
                </label>

                <label>
                    password
                    <input
                    type="password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    required
                    />
                </label>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Please wait...' : isRegistering ? 'Create account' : 'Log in'}
                </button>
            </form>

            <button
            type="button"
            onClick={() => {
                setIsRegistering(value => !value)
                setError('')
            }}
            >
                {isRegistering ? 'Already have an account? Log in' : 'Need an account? Create one'}
            </button>
        </section>
    )
}