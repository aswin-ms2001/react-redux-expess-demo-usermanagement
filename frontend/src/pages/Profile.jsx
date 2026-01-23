import React, { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import '../styles/Profile.css'

const Profile = () => {
    const [user, setUser] = useState(null)
    const [image, setImage] = useState(null)
    const [loading, setLoading] = useState(false)
    const [previewUrl, setPreviewUrl] = useState(null)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [username, setUsername] = useState('')

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await API.get('/users/profile')
                setUser(res.data)
                setUsername(res.data.username)
            } catch (err) {
                console.error('Error fetching profile:', err)
            }
        }
        fetchProfile()
    }, [])

    useEffect(() => {
        // Create preview URL for selected image
        if (image) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreviewUrl(reader.result)
            }
            reader.readAsDataURL(image)
        } else {
            setPreviewUrl(null)
        }
    }, [image])

    const handleUpload = async (e) => {
        e.preventDefault()
        if (!image) {
            setError("Please select an image first.")
            return
        }
        
        try {
            setLoading(true)
            setError('')
            const formData = new FormData()
            formData.append('profileImage', image)
    
            const res = await API.put('/users/upload', formData)
            setUser(res.data.user)
            setSuccess(true)
            setImage(null)
            setPreviewUrl(null)
            
            // Clear success message after 3 seconds
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
        } catch (error) {
            setError("Upload failed. Please try again.")
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file && file.type.substr(0, 5) === 'image') {
            setImage(file)
            setError('')
        } else {
            setImage(null)
            setError('Please select an image file')
        }
    }

    const handleCancel = () => {
        setImage(null)
        setPreviewUrl(null)
        setError('')
    }

    const handleUsernameEdit = () => {
        setIsEditing(true)
    }

    const handleUsernameCancel = () => {
        setUsername(user.username)
        setIsEditing(false)
    }

    const handleUsernameSave = async () => {
        try {
            setLoading(true)
            setError('')
            
            const res = await API.put('/users/username', { username })
            setUser(res.data.user)
            setIsEditing(false)
            setSuccess(true)
            
            // Clear success message after 3 seconds
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
        } catch (error) {
            setError("Username update failed. Please try again.")
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="profile-container">
            <Navbar />
            
            <div className="profile-content">
                <div className="profile-card">
                    <div className="profile-header">
                        <h1>My Profile</h1>
                        <p>Manage your personal information</p>
                    </div>
                    
                    {success && (
                        <div className="profile-success-message">
                            Profile updated successfully!
                        </div>
                    )}
                    
                    {error && (
                        <div className="profile-error-message">
                            {error}
                        </div>
                    )}
                    
                    <div className="profile-info">
                        <div className="profile-image-container">
                            {previewUrl ? (
                                <img 
                                    src={previewUrl} 
                                    alt="Preview" 
                                    className="profile-image preview"
                                />
                            ) : user?.profileImage ? (
                                <img 
                                    src={user.profileImage} 
                                    alt="Profile" 
                                    className="profile-image"
                                />
                            ) : (
                                <div className="profile-image-placeholder">
                                    {user?.username?.charAt(0).toUpperCase() || '?'}
                                </div>
                            )}
                            
                            <div className="profile-image-overlay">
                                <label htmlFor="profile-image-upload" className="profile-image-upload-label">
                                    Change Photo
                                </label>
                            </div>
                        </div>
                        
                        <div className="profile-details">
                            <div className="profile-detail-item">
                                <span className="profile-detail-label">Username</span>
                                {isEditing ? (
                                    <div className="username-edit-container">
                                        <input 
                                            type="text" 
                                            value={username} 
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="username-edit-input"
                                        />
                                        <div className="username-edit-buttons">
                                            <button 
                                                onClick={handleUsernameCancel}
                                                className="username-cancel-button"
                                                type="button"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                onClick={handleUsernameSave}
                                                className="username-save-button"
                                                disabled={loading}
                                                type="button"
                                            >
                                                {loading ? 'Saving...' : 'Save'}
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="username-display">
                                        <span className="profile-detail-value">{user?.username}</span>
                                        <button 
                                            onClick={handleUsernameEdit}
                                            className="username-edit-button"
                                            type="button"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                )}
                            </div>
                            
                            <div className="profile-detail-item">
                                <span className="profile-detail-label">Email</span>
                                <span className="profile-detail-value">{user?.email}</span>
                            </div>
                            
                            <div className="profile-detail-item">
                                <span className="profile-detail-label">Role</span>
                                <span className="profile-detail-value">{user?.role || 'User'}</span>
                            </div>
                        </div>
                    </div>
                    
                    <form onSubmit={handleUpload} className="profile-image-form">
                        <input 
                            type="file" 
                            id="profile-image-upload"
                            accept="image/*" 
                            onChange={handleImageChange}
                            className="profile-image-input" 
                        />
                        
                        {image && (
                            <div className="profile-image-actions">
                                <button 
                                    type="button" 
                                    onClick={handleCancel}
                                    className="profile-cancel-button"
                                >
                                    Cancel
                                </button>
                                
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="profile-upload-button"
                                >
                                    {loading ? 'Uploading...' : 'Save Photo'}
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Profile
