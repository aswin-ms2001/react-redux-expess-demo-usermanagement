import React, { useEffect, useState } from 'react'
import API from '../services/api'
// import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { adminLogout } from '../features/auth/authSlice'
import { useDispatch } from 'react-redux'
import '../App.css'

const AdminDashboard = () => {
    // const { user } = useSelector((state) => state.auth)
    const [users, setUsers] = useState([])
    const [filteredUsers, setFilteredUsers] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
    })
    const [editId, setEditId] = useState(null)
    const [showLogoutModal, setShowLogoutModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [userToDelete, setUserToDelete] = useState(null)
    const dispatch = useDispatch()
    const [editingRow, setEditingRow] = useState(null)
    const [editForm, setEditForm] = useState({
        username: '',
        email: '',
        password: '',
    })
    const [errors, setErrors] = useState({})
    const [editErrors, setEditErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState('')
    const navigate = useNavigate()

    const fetchUsers = async () => {
        try {
            const res = await API.get('/admin/users');
            setUsers(res.data);
            setFilteredUsers(res.data);
        } catch (error) {
            console.log('Error fetching users:', error.response?.data || error.message);
        }
    }

    useEffect(() => {
         // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers()
    }, [])

    // Filter users based on search term
    useEffect(() => {
        if (searchTerm.trim() === '') {
             // eslint-disable-next-line react-hooks/set-state-in-effect
            setFilteredUsers(users);
        } else {
            const filtered = users.filter(
                user => 
                    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredUsers(filtered);
        }
    }, [searchTerm, users]);



    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrors({})
        setSuccessMessage('')
        try {
            if (editId) {
                await API.put(`/admin/users/${editId}`, form)
                setSuccessMessage('User updated successfully!')
            } else {
                await API.post('/admin/users', form)
                setSuccessMessage('User created successfully!')
            }
            setForm({ username: '', email: '', password: '' })
            setEditId(null)
            setTimeout(() => setSuccessMessage(''), 3000)
            fetchUsers()
        } catch (error) {
            console.error('Error:', error)
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors)
            } else {
                setErrors({ general: error.response?.data?.message || 'An error occurred' })
            }
        }
    }

    const handleEdit = (user) => {
        setEditingRow(user._id)
        setEditForm({
            username: user.username,
            email: user.email,
            password: '',
        })
    }

    const handleCancelEdit = () => {
        setEditingRow(null)
    }

    const handleSaveEdit = async (id) => {
        try {
            // Validate edit form before submitting
            const validationErrors = validateEditForm();
            if (Object.keys(validationErrors).length > 0) {
                setEditErrors(validationErrors);
                return;
            }

            setEditErrors({})
            await API.put(`/admin/users/${id}`, editForm)
            setEditingRow(null)
            setSuccessMessage('User updated successfully!')
            setTimeout(() => setSuccessMessage(''), 3000)
            fetchUsers()
        } catch (error) {
            console.error('Error updating user:', error)
            if (error.response?.data?.errors) {
                setEditErrors(error.response.data.errors)
            } else {
                setEditErrors({ general: error.response?.data?.message || 'An error occurred' })
            }
        }
    }

    const handleDeleteClick = (user) => {
        setUserToDelete(user)
        setShowDeleteModal(true)
    }
    
    const confirmDelete = async () => {
        try {
            await API.delete(`/admin/users/${userToDelete._id}`)
            setShowDeleteModal(false)
            setUserToDelete(null)
            fetchUsers()
        } catch (error) {
            console.error('Error deleting user:', error)
        }
    }
    
    const handleLogout = () => {
        setShowLogoutModal(true)
    }
    
    const confirmLogout = () => {
        dispatch(adminLogout())
        setShowLogoutModal(false)
        navigate('/admin/login')
    }

    // Validation function for edit form
    const validateEditForm = () => {
        const newErrors = {};

        // Validate username/name
        if (!editForm.username || editForm.username.trim() === '') {
            newErrors.username = 'Name is required';
        } else if (editForm.username.trim().length < 3) {
            newErrors.username = 'Name must be at least 3 characters long';
        } else if (editForm.username.trim().length > 50) {
            newErrors.username = 'Name must not exceed 50 characters';
        }

        // Validate email
        if (!editForm.email || editForm.email.trim() === '') {
            newErrors.email = 'Email is required';
        } else if (!editForm.email.includes('@') || !editForm.email.includes('.')) {
            newErrors.email = 'Please enter a valid email address';
        } else if (editForm.email.trim().length > 100) {
            newErrors.email = 'Email must not exceed 100 characters';
        }

        // Verify Gmail if email ends with @gmail.com
        if (editForm.email && editForm.email.endsWith('@gmail.com')) {
            const gmailPattern = /^[a-zA-Z0-9._-]+@gmail\.com$/;
            if (!gmailPattern.test(editForm.email)) {
                newErrors.email = 'Invalid Gmail format';
            }
        }

        return newErrors;
    }

    return (
        <div className="dashboard-container">
            {showLogoutModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Confirm Logout</h3>
                        <p>Are you sure you want to logout?</p>
                        <div className="modal-buttons">
                            <button onClick={() => setShowLogoutModal(false)}>Cancel</button>
                            <button onClick={confirmLogout}>Logout</button>
                        </div>
                    </div>
                </div>
            )}
            
            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete user <strong>{userToDelete?.username}</strong>?</p>
                        <div className="modal-buttons">
                            <button onClick={() => setShowDeleteModal(false)}>Cancel</button>
                            <button onClick={confirmDelete}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
            
            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h2>Admin Dashboard</h2>
                    <button className="logout-button" onClick={handleLogout}>Logout</button>
                </div>

                <div className="user-form-container">
                    <form onSubmit={handleSubmit}>
                        {successMessage && (
                            <div style={{ color: 'green', marginBottom: '10px', fontWeight: 'bold' }}>
                                {successMessage}
                            </div>
                        )}
                        {errors.general && (
                            <div style={{ color: 'red', marginBottom: '10px', fontWeight: 'bold' }}>
                                {errors.general}
                            </div>
                        )}
                        <div className="user-form">
                            <div>
                                <input
                                    className="form-input"
                                    type="text"
                                    placeholder="Name"
                                    value={form.username}
                                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                                    style={errors.username ? { borderColor: 'red', borderWidth: '2px' } : {}}
                                />
                                {errors.username && (
                                    <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                                        {errors.username}
                                    </div>
                                )}
                            </div>
                            <div>
                                <input
                                    className="form-input"
                                    type="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    style={errors.email ? { borderColor: 'red', borderWidth: '2px' } : {}}
                                />
                                {errors.email && (
                                    <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                                        {errors.email}
                                    </div>
                                )}
                            </div>
                            <div>
                                <input
                                    className="form-input"
                                    type="password"
                                    placeholder="Password"
                                    value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    style={errors.password ? { borderColor: 'red', borderWidth: '2px' } : {}}
                                  
                                />
                                {errors.password && (
                                    <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                                        {errors.password}
                                    </div>
                                )}
                            </div>
                            <button className="submit-button" type="submit">
                                {editId ? 'Update User' : 'Create User'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="users-table-container">
                    <div className="table-header">
                        <h3>Users List</h3>
                        <div className="search-container">
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user._id}>
                                        <td>
                                            {editingRow === user._id ? (
                                                <div>
                                                    <input
                                                        type="text"
                                                        className="edit-input"
                                                        value={editForm.username}
                                                        onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                                                        style={editErrors.username ? { borderColor: 'red', borderWidth: '2px' } : {}}
                                                    />
                                                    {editErrors.username && (
                                                        <div style={{ color: 'red', fontSize: '12px', marginTop: '3px' }}>
                                                            {editErrors.username}
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                user.username
                                            )}
                                        </td>
                                        <td>
                                            {editingRow === user._id ? (
                                                <div>
                                                    <input
                                                        type="email"
                                                        className="edit-input"
                                                        value={editForm.email}
                                                        onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                                                        style={editErrors.email ? { borderColor: 'red', borderWidth: '2px' } : {}}
                                                    />
                                                    {editErrors.email && (
                                                        <div style={{ color: 'red', fontSize: '12px', marginTop: '3px' }}>
                                                            {editErrors.email}
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                user.email
                                            )}
                                        </td>
                                        <td>
                                            <div className="table-actions">
                                                {editingRow === user._id ? (
                                                    <>
                                                        <button 
                                                            className="cancel-edit-button"
                                                            onClick={handleCancelEdit}
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button 
                                                            className="save-button"
                                                            onClick={() => handleSaveEdit(user._id)}
                                                        >
                                                            Save
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button 
                                                            className="edit-button"
                                                            onClick={() => handleEdit(user)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button 
                                                            className="delete-button"
                                                            onClick={() => handleDeleteClick(user)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="no-results">
                                        No users found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
