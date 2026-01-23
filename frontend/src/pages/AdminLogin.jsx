import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import API from '../services/api' 
import { adminLoginSuccess } from '../features/auth/authSlice'
import '../App.css'

const AdminLogin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [validationErrors, setValidationErrors] = useState({
        email: '',
        password: ''
    })
    const [touched, setTouched] = useState({
        email: false,
        password: false
    })
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // Validate email and password whenever they change
    useEffect(() => {
        const errors = {}
        
        if (touched.email) {
            if (!email) {
                errors.email = 'Email is required'
            } else if (!/\S+@\S+\.\S+/.test(email)) {
                errors.email = 'Email is invalid'
            } else {
                errors.email = ''
            }
        }
        
        if (touched.password) {
            if (!password) {
                errors.password = 'Password is required'
            } else {
                errors.password = ''
            }
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValidationErrors(errors)
    }, [email, password, touched])

    const handleBlur = (field) => {
        setTouched({
            ...touched,
            [field]: true
        })
    }

    const handleLogin = async(e) => {
        e.preventDefault()
        
        // Check if there are any validation errors
        if (validationErrors.email || validationErrors.password) {
            return
        }
        
        setIsLoading(true)
        setError('')
        
        try {
            const res = await API.post('/auth/admin/login', { email, password })
            dispatch(adminLoginSuccess(res.data))
            localStorage.setItem('adminToken', res.data.token)
            navigate('/admin', { replace: true })
        } catch (error) {
            setError(error.response?.data?.message || "Login failed")
            setIsLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Admin Portal</h1>
                    <p>Enter your credentials to access the dashboard</p>
                </div>
                
                {error && (
                    <div className="error-message">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        <span>{error}</span>
                    </div>
                )}
                
                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                            id="email"
                            type="email" 
                            placeholder="Enter your email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            onBlur={() => handleBlur('email')}
                            className={validationErrors.email && touched.email ? 'input-error' : ''}
                            required 
                        />
                        {touched.email && validationErrors.email && (
                            <div className="validation-message">{validationErrors.email}</div>
                        )}
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            id="password"
                            type="password" 
                            placeholder="Enter your password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            onBlur={() => handleBlur('password')}
                            className={validationErrors.password && touched.password ? 'input-error' : ''}
                            required 
                        />
                        {touched.password && validationErrors.password && (
                            <div className="validation-message">{validationErrors.password}</div>
                        )}
                    </div>
                    
                    <button 
                        type="submit" 
                        className="login-button"
                        disabled={isLoading || validationErrors.email || validationErrors.password}
                    >
                        {isLoading ? 'Logging in...' : 'Login to Dashboard'}
                    </button>
                </form>
                
                <div className="login-footer">
                    <p>Secure Admin Access Only</p>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin