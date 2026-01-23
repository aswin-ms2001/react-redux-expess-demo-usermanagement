import {useDispatch,useSelector} from "react-redux";
import {useNavigate, Link} from "react-router-dom";
import { userLogOut } from "../features/auth/authSlice";
import "../styles/Navbar.css";
import { useState } from "react";

const Navbar = ()=>{
    const {user} = useSelector((state)=>state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isMenuOpen,setIsMenuOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const handleLogoutClick = ()=>{
        setShowLogoutConfirm(true);
    }

    const handleLogoutConfirm = ()=>{
        dispatch(userLogOut())
        setShowLogoutConfirm(false);
        navigate("/login")
    };

    const handleLogoutCancel = ()=>{
        setShowLogoutConfirm(false)
    }

    const toggleMenu = ()=>{
        setIsMenuOpen(!isMenuOpen)
    };

    return(
        <nav className="navbar" >
            <div className="navbar-container" >
                <Link to='/' className="navbar-logo" >
                    <span className="logo-text" >User Management</span>
                </Link>

                <div className="menu-icon" onClick={toggleMenu} >
                     <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
                </div>

                <ul className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                            Home
                        </Link>
                    </li>
                    {user ? (
                        <>
                            <li className="nav-item">
                                <Link to="/profile" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                                    Profile
                                </Link>
                            </li>
                            
                            
                            
                            <li className="nav-item">
                                <button onClick={handleLogoutClick} className="logout-button">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                                    Login
                                </Link>
                            </li>
                            
                            <li className="nav-item">
                                <Link to="/register" className="nav-link register-link" onClick={() => setIsMenuOpen(false)}>
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>

            </div>

            {showLogoutConfirm && (
                <div className="logout-confirm-overlay">
                    <div className="logout-confirm-modal">
                        <h3>Confirm Logout</h3>
                        <p>Are you sure you want to logout?</p>
                        <div className="logout-confirm-buttons">
                            <button onClick={handleLogoutCancel} className="logout-cancel-button">
                                Cancel
                            </button>
                            <button onClick={handleLogoutConfirm} className="logout-confirm-button">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar