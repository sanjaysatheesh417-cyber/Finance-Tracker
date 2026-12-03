import './App.css'
import { useState } from 'react';
import { useEffect } from 'react';
import { AuthForm } from './components/AuthForm';
import { getTransactions, deleteTransaction, updateTransaction, getCategories, deleteCategory } from './api/transactions';
import {TransactionsList} from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { CategoryForm } from './components/CategoryForm';
import { MonthlyCategorySummary } from './components/MonthlyCategorySummary';
import { MonthlyBudgetManager } from './components/MonthlyBudgetManager';


export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(Boolean(sessionStorage.getItem('access_token')))
    const [transactions, setTransaction] = useState([])
    const [filterType, setFilterType] = useState("all")
    const [categoryFilter, setCategoryFilter] = useState('all')
    const [transactionsLoading, setTransactionsLoading] = useState(true)
    const [transactionsError, setTransactionsError] = useState("")
    const [categoriesLoading, setCategoriesLoading] = useState(true)
    const [categoriesError, setCategoriesError] = useState("")
    const [deletingId, setDeletingId] = useState(null)
    const [deleteError, setDeleteError] = useState('')
    const [deletingCategoryId, setDeletingCategoryId] = useState(null)
    const [categoryDeleteError, setCategoryDeleteError] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [categories, setCategories] = useState([])
    const [selectedMonth, setSelectedMonth] = useState(() => {
        const today = new Date()
        const month = String(today.getMonth() + 1).padStart(2, '0')
        return `${today.getFullYear()}-${month}`
    })
    const [monthlySpending, setMonthlySpending] = useState([])
    const [reportRefreshKey, setReportRefreshKey] = useState(0)

    useEffect(() => {
        function handleAuthExpired() {
            setTransaction([])
            setCategories([])
            setMonthlySpending([])
            setEditingId(null)
            setTransactionsError('')
            setCategoriesError('')
            setDeleteError('')
            setCategoryDeleteError('')
            setIsLoggedIn(false)
        }

        window.addEventListener('auth:logout', handleAuthExpired)

        return () => {
            window.removeEventListener('auth:logout', handleAuthExpired)
        }
    }, [])

    useEffect(() => {
        if (!isLoggedIn) return

        let ignoreResult = false
        setTransactionsLoading(true)
        setTransactionsError('')

        async function loadTransactions() {
            try {
                const data = await getTransactions()
                
                if (!ignoreResult) {
                    setTransaction(data)
                }
            } catch (error) {
                if (!ignoreResult) {
                    setTransactionsError(
                    error instanceof Error ? error.message: "could not load transactions"
                )
                }
            } finally {
                if (!ignoreResult) {
                    setTransactionsLoading(false)
                }
            }
        }
        loadTransactions()

        return ()=>{
            ignoreResult = true
        }
    }, [isLoggedIn])

    useEffect(()=>{
        if (!isLoggedIn) return

        let ignoreResult = false
        setCategoriesLoading(true)
        setCategoriesError('')

        async function loadCategories() {
            try {
                const data = await getCategories()
                if (!ignoreResult) {
                    setCategories(data)
                } 
            } catch (error) {
                if (!ignoreResult) {
                    setCategoriesError( error instanceof Error ? error.message: 'could not load categories ')
                }
            } finally {
                if (!ignoreResult) {
                    setCategoriesLoading(false)
                }
            }
        }
        loadCategories()
        return () => {
            ignoreResult = true
        }
    }, [isLoggedIn])
    
    const transactionToEdit = transactions.find(transaction => transaction.id === editingId) ?? null
    const income = transactions.filter((transaction)=>transaction.mode === 'credited').reduce((total, transaction)=>total+transaction.amount, 0)
    const expenses = transactions.filter((transaction)=>transaction.mode === 'debited').reduce((total, transaction)=>total+transaction.amount, 0)
    const balance = income - expenses
    const visibleTransactions = transactions.filter(
        (transaction) => {
            const matchesType = filterType === 'all' || transaction.mode === filterType
            const matchesCategory = categoryFilter === 'all' || String(transaction.category_id) === categoryFilter
            return matchesType && matchesCategory
        }
    )

    function handleLogin() {
        setIsLoggedIn(true)
    }

    function handleLogout(){
        sessionStorage.removeItem('access_token')
        setTransaction([])
        setCategories([])
        setMonthlySpending([])
        setEditingId(null)
        setTransactionsError('')
        setCategoriesError('')
        setDeleteError('')
        setCategoryDeleteError('')
        setIsLoggedIn(false)
    }

    async function handleAdd(newTransaction) {
        setTransaction((current) => [...current, newTransaction])
        setReportRefreshKey(key => key + 1)
    }

    async function handleUpdate(updatedTransaction) {
        setTransaction(current => current.map(
            transaction => transaction.id === updatedTransaction.id ? updatedTransaction : transaction
        ))
        setEditingId(null)
        setReportRefreshKey(key => key + 1)
    }

    async function handleDelete(id) {
        if (!window.confirm('Delete this transaction?')) return

        setDeleteError('')
        setDeletingId(id)
        try {
            await deleteTransaction(id)
            setTransaction(current=>current.filter(transaction => transaction.id !== id))
        } catch (error) {
            setDeleteError(
                error instanceof Error ? error.message : 'Could not delete Transaction'
            )
        } finally {
            setDeletingId(null)
        }
        setReportRefreshKey(key => key + 1)
    }

    async function handleCategoryCreated(newCategory) {
        setCategories(current => [...current, newCategory])
    }

    async function handleDeleteCategory(id) {
        if (!window.confirm('Delete this category?')) return
        setCategoryDeleteError('')
        setDeletingCategoryId(id)

        try{
            await deleteCategory(id)
            setCategories(current => current.filter(category => category.id !== id))
        } catch (error) {
            setCategoryDeleteError(
                error instanceof Error ? error.message : 'Could not delete category'
            )
        } finally {
            setDeletingCategoryId(null)
        }
    }

    if (!isLoggedIn) {
            return <AuthForm onLogin={handleLogin} />
    }
    
    return (
        <>
        <button type='button' onClick={handleLogout}>
            Log out
        </button>
        <CategoryForm onCreated={handleCategoryCreated}/>
        <section>
            <h2>Categories</h2>
            {categories.map(category => (
                <p key={category.id}>
                    {category.name}{' '}
                    <button type='button' onClick={() => handleDeleteCategory(category.id)}
                    disabled={deletingCategoryId === category.id}>
                        {deletingCategoryId === category.id ? 'Deleting...' : 'Delete' }
                    </button>
                </p>
            ))}
            {categoryDeleteError && (<p role='alert'>{categoryDeleteError}</p>)}
        </section>
        <TransactionForm  
            key={editingId ?? 'new'}
            transaction={transactionToEdit}
            categories={categories}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onCancelEdit={()=>setEditingId(null)}
        />
        
        <section>
            <p>Income: {income}</p>
            <p>Expenses: {expenses}</p>
            <p>Balance: {balance}</p>
        </section>
        <MonthlyCategorySummary selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} onSummaryLoaded={setMonthlySpending} refreshKey={reportRefreshKey}/>
        <MonthlyBudgetManager categories={categories} selectedMonth={selectedMonth} spendingByCategory={monthlySpending}/>
        <select value={filterType} onChange={(e)=>setFilterType(e.target.value)}>
            <option value="all">All</option>
            <option value="debited">Expense</option>
            <option value="credited">Income</option>
        </select>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(category => (
                <option key={category.id} value={category.id}>
                    {category.name}
                </option>
            ))}
        </select>
        {transactionsError && <p role='alert'>{transactionsError}</p>}
        {categoriesError && <p role='alert'>{categoriesError}</p>}
        {deleteError && <p role='alert'>{deleteError}</p>}
        {transactionsLoading ? (
            <p>Loading transactions.....</p>
        ): (<TransactionsList transactions={visibleTransactions} categories={categories} onDelete={handleDelete} deletingId={deletingId} onEdit={setEditingId}/>)}
        </>
    )
}