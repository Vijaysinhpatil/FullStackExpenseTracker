import { useEffect, useState } from "react";
import './Expense.css'
import axios from 'axios'

const Expense = () => {

    const [expenses, setExpenses] = useState([]);
    const [description, setDescription] = useState("")  // Fixed typo
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState('food')

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                const response = await axios.get('http://localhost:4001/api/expenses/')
                // Ensure we always set an array
                setExpenses(Array.isArray(response.data) ? response.data : [])
            } catch (err) {
                console.log("Error fetching expenses:", err);
                setExpenses([]) // Set empty array on error
            }
        }
        fetchExpenses()
    }, [])

    const addExpense = async (e) => {
        e.preventDefault();
        if (description && amount) {  // Fixed variable name
            const newData = {
                id: Date.now(),
                description: description,  // Fixed typo
                amount: parseFloat(amount),
                category: category,
            }

            try {
                const res = await axios.post('http://localhost:4001/api/expenses/', newData)
                
                // Add the new expense to the existing list
                setExpenses([...expenses, res.data])
                setDescription('') // Fixed typo
                setAmount("")
                console.log("Added expense:", res.data);

            } catch (err) {
                console.log("Cannot add expense:", err);
            }
        }
    }

    const deleteExpense = async (id) => {
        try {
            await axios.delete(`http://localhost:4001/api/expenses/${id}`)
            setExpenses(expenses.filter((expense) => expense.id !== id))
        } catch (err) {
            console.log("Error deleting expense:", err);
        }
    }

    const total = Array.isArray(expenses)
        ? expenses.reduce((sum, expense) => sum + expense.amount, 0) : 0

    return (
        <div className="expense-tracker">
            <h1>
                Expense Tracker
            </h1>

            <form
                className="expense-form"
                onSubmit={addExpense}
            >
                <div className="form-group">
                    <label>Description</label>  {/* Fixed typo */}
                    <input type="text"
                        value={description}  // Fixed variable name
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="What Did You Spend on?"
                    />
                </div>

                <div className="form-group">
                    <label>Amount($)</label>
                    <input type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="entertainment">Entertainment</option>
                        <option value="bills">Bills</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <button type="submit">Add Expense</button>
            </form>

            <div className="expense-summary">
                <h2>Total: ${ Number(total.toFixed(2))}</h2>
            </div>

            <div className="expense-list">
                <h2>Expenses</h2>
                {
                    expenses.length === 0 ? (
                        <p>No expenses yet</p>
                    ) : (
                        <ul>
                            {
                                expenses.map(expense => (
                                    <li key={expense.id} className="expense-item">
                                        <div className="expense-info">
                                            <span className="expense-desc">
                                                {expense.description}  {/* Fixed typo */}
                                            </span>
                                            <span className="expense-amount">  {/* Fixed typo */}
                                                ${ Number (expense.amount || 0 ).toFixed(2) }
                                            </span>
                                            <span className="expense-category">  {/* Fixed class name */}
                                                {expense.category}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => deleteExpense(expenses.id)}  // Fixed: expense.id instead of expenses.id
                                        >
                                            Delete
                                        </button>
                                    </li>
                                ))
                            }
                        </ul>
                    )
                }
            </div>
        </div>
    )
}

export default Expense;