import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, role, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🎓</span>
                    <span className="logo-text">E-Learning</span>
                </Link>

                <div className="navbar-menu">
                    {isAuthenticated ? (
                        <>
                            <Link
                                to={role === 'student' ? '/student/dashboard' : '/teacher/dashboard'}
                                className="nav-link"
                            >
                                Dashboard
                            </Link>

                            {role === 'student' && (
                                <>
                                    <Link to="/student/courses" className="nav-link">
                                        Browse Courses
                                    </Link>
                                    <Link to="/student/my-courses" className="nav-link">
                                        My Courses
                                    </Link>
                                </>
                            )}

                            {role === 'teacher' && (
                                <>
                                    <Link to="/teacher/courses" className="nav-link">
                                        My Courses
                                    </Link>
                                    <Link to="/teacher/create-course" className="nav-link">
                                        Create Course
                                    </Link>
                                </>
                            )}

                            <div className="navbar-user">
                                <span className="user-name">
                                    {user?.firstName} {user?.lastName}
                                </span>
                                <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline btn-sm">
                                Login
                            </Link>
                            <Link to="/signup" className="btn btn-primary btn-sm">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
