import React, { useState, useEffect } from 'react'
import API from '../services/api'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../features/auth/authSlice'
import '../App.css'

const Register = () => {
    const [form, setForm] = useState({ username: '', email: '', password: '' })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [validationErrors, setValidationErrors] = useState({
        username: '',
        email: '',
        password: ''
    })
    const [touched, setTouched] = useState({
        username: false,
        email: false,
        password: false
    })
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Validate form fields whenever they change
    useEffect(() => {
        const errors = {}
        
        if (touched.username) {
            if (!form.username) {
                errors.username = 'Username is required'
            } else if (form.username.length < 3) {
                errors.username = 'Username must be at least 3 characters'
            } else {
                errors.username = ''
            }
        }
        
        if (touched.email) {
            if (!form.email) {
                errors.email = 'Email is required'
            } else if (!/\S+@\S+\.\S+/.test(form.email)) {
                errors.email = 'Email is invalid'
            } else {
                errors.email = ''
            }
        }
        
        if (touched.password) {
            if (!form.password) {
                errors.password = 'Password is required'
            } else if (form.password.length < 6) {
                errors.password = 'Password must be at least 6 characters'
            } else {
                errors.password = ''
            }
        }
        
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValidationErrors(errors)
    }, [form, touched])

    const handleBlur = (field) => {
        setTouched({
            ...touched,
            [field]: true
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        // Check if there are any validation errors
        if (validationErrors.username || validationErrors.email || validationErrors.password) {
            return
        }
        
        setIsLoading(true)
        setError('')
        
        try {
            await API.post('/auth/register', form)
            

            const loginRes = await API.post('/auth/login', { email: form.email, password: form.password })
            dispatch(loginSuccess(loginRes.data))
            
            setIsLoading(false)
            setSuccess(true)
            

            setTimeout(() => {
                navigate('/', { replace: true })
            }, 1000)
        } catch (error) {
            setError(error.response?.data?.message || 'Registration failed. Please try again.')
            setIsLoading(false)
        }
    }

    return (
        <div className="user-login-container">
            <div className="user-login-card">
                <div className="user-login-header">
                    <h1>Create Account</h1>
                    <p>Sign up to get started</p>
                </div>
                
                {error && (
                    <div className="user-error-message">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        <span>{error}</span>
                    </div>
                )}
                
                {success && (
                    <div className="user-success-message">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <span>Registration successful! Redirecting to login...</span>
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="user-login-form">
                    <div className="user-form-group">
                        <label htmlFor="username">Username</label>
                        <input 
                            id="username"
                            type="text" 
                            placeholder="Choose a username" 
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            onBlur={() => handleBlur('username')}
                            className={validationErrors.username && touched.username ? 'input-error' : ''}
                            required 
                            disabled={success}
                        />
                        {touched.username && validationErrors.username && (
                            <div className="validation-message">{validationErrors.username}</div>
                        )}
                    </div>
                    
                    <div className="user-form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                            id="email"
                            type="email" 
                            placeholder="Enter your email" 
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            onBlur={() => handleBlur('email')}
                            className={validationErrors.email && touched.email ? 'input-error' : ''}
                            required 
                            disabled={success}
                        />
                        {touched.email && validationErrors.email && (
                            <div className="validation-message">{validationErrors.email}</div>
                        )}
                    </div>
                    
                    <div className="user-form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            id="password"
                            type="password" 
                            placeholder="Create a password" 
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            onBlur={() => handleBlur('password')}
                            className={validationErrors.password && touched.password ? 'input-error' : ''}
                            required 
                            disabled={success}
                        />
                        {touched.password && validationErrors.password && (
                            <div className="validation-message">{validationErrors.password}</div>
                        )}
                    </div>
                    
                    <button 
                        type="submit" 
                        className="user-login-button"
                        disabled={isLoading || success || validationErrors.username || validationErrors.email || validationErrors.password}
                    >
                        {isLoading ? 'Creating Account...' : success ? 'Account Created!' : 'Create Account'}
                    </button>
                </form>
                
                <div className="user-login-footer">
                    <p>Already have an account? <Link to="/login">Sign in</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Register
