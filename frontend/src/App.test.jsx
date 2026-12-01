import { beforeEach, expect, it, vi } from "vitest";
import {act, render, screen } from '@testing-library/react'
import userEvent from "@testing-library/user-event";
import App from "./App";
import { createTransaction, deleteCategory, getBudgets, getCategories, getMonthlyCategorySpending, getTransactions, updateBudget, updateTransaction } from "./api/transactions";

vi.mock('./api/transactions', () => ({
    getTransactions: vi.fn().mockResolvedValue([]),
    deleteTransaction: vi.fn(),
    updateTransaction: vi.fn(),
    getCategories: vi.fn().mockResolvedValue([]),
    deleteCategory: vi.fn(),
    createCategory: vi.fn(),
    createTransaction: vi.fn(),
    getMonthlyCategorySpending: vi.fn().mockResolvedValue([]),
    getBudgets: vi.fn().mockResolvedValue([]),
    createBudget: vi.fn(),
    updateBudget: vi.fn()
}))

beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
})

it('logs out and removes the saved token', async () => {
    const user = userEvent.setup()
    sessionStorage.setItem('access_token', 'test-token')

    render(<App/>)

    await user.click(await screen.findByRole('button', { name: /log out/i }))

    expect(sessionStorage.getItem('access_token')).toBeNull()
    expect(screen.getByRole('heading', { name: /log in/i })).toBeInTheDocument()
})

it('returns to the login form when auth:logout is dispatched', () => {
    sessionStorage.setItem('access_token', 'test-token')
    render(<App />)
    act(() => {
        window.dispatchEvent(new Event('auth:logout'))
    })
    expect(
        screen.getByRole('heading', { name: /log in/i })
    ).toBeInTheDocument()
})