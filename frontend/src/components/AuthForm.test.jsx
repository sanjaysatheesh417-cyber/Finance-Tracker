import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import {userEvent} from '@testing-library/user-event'
import { loginUser, registerUser } from '../api/auth'
import { AuthForm } from './AuthForm'

vi.mock('../api/auth', () => ({
    loginUser: vi.fn(),
    registerUser: vi.fn()
}))

beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
})

describe('AuthForm', () => {
    it('logs in and saves the access token', async () => {
        const user = userEvent.setup()
        const onLogin = vi.fn()

        loginUser.mockResolvedValue({ access_token: 'test-token' })

        render(<AuthForm onLogin={onLogin}/>)

        await user.type(screen.getByLabelText(/username/i), 'testuser')
        await user.type(screen.getByLabelText(/password/i), 'Password123!')
        await user.click(screen.getByRole('button', { name: /log in/i }))

        expect(loginUser).toHaveBeenCalledWith({
            username: 'testuser',
            password: 'Password123!'
        })
        expect(sessionStorage.getItem('access_token')).toBe('test-token')
        expect(onLogin).toHaveBeenCalled()
    })

    it('registers, then logs in and saves the access token', async () => {
        const user = userEvent.setup()
        const onLogin = vi.fn()

        registerUser.mockResolvedValue({})
        loginUser.mockResolvedValue({ access_token: 'new-test-token' })

        render(<AuthForm onLogin={onLogin}/>)

        await user.click(
            screen.getByRole('button', { name: /need an account/i })
        )
        await user.type(screen.getByLabelText(/username/i), 'newuser')
        await user.type(screen.getByLabelText(/password/i), 'Password123!')
        await user.click(
            screen.getByRole('button', {name: /create account/i })
        )

        expect(registerUser).toHaveBeenCalledWith({
            username: 'newuser',
            password: 'Password123!'
        })
        expect(loginUser).toHaveBeenCalledWith({
            username: 'newuser',
            password: 'Password123!'
        })
        expect(sessionStorage.getItem('access_token')).toBe('new-test-token')
        expect(onLogin).toHaveBeenCalled()
    })
})