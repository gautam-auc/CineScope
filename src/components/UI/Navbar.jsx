import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import './Navbar.css';

export const Navbar = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [theme, setTheme] = useState('dark');
    const [user, setUser] = useState({ name: 'A.GAUTAM'}); // Example user data

    useEffect(() => {
        const handleScroll = () => setIsSticky(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) {
            setTheme(storedTheme);
            document.documentElement.setAttribute('data-theme', storedTheme);
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <nav className={`navbar navbar-expand-lg shadow-sm custom-navbar ${isSticky ? 'sticky' : ''}`}>
            <div className="container-fluid">
                <NavLink className="navbar-brand d-flex align-items-center" to="/">
                    <img
                        src='/cinescope-logo.png'
                        alt="CineScope Logo"
                        style={{ height: '40px', marginRight: '10px' }}
                    />
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    {/* Search Form */}
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search movies..." aria-label="Search" />
                        <button className="btn btn-outline-light" type="submit">Search</button>
                    </form>

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/movies">Movies</NavLink></li>
                        {/* <li className="nav-item"><NavLink className="nav-link" to="/categories">Categories</NavLink></li> */}
                        <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
                    </ul>

                    {/* Theme Switch */}
                    <button className="btn btn-toggle-theme me-3" onClick={toggleTheme}>
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>

                    {/* Avatar Dropdown */}
                    <div className="dropdown">
                        <img
                            src={'/public/my photo for login.jpg'}
                            alt="User"
                            className="rounded-circle avatar"
                            id="userDropdown"
                            data-bs-toggle="dropdown"
                            style={{ cursor: 'pointer', width: '40px', height: '40px' }}
                        />
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                            <li className="dropdown-item"><strong>{user.name}</strong></li>
                            <li><hr className="dropdown-divider" /></li>
                            <li><a className="dropdown-item" href="#">Profile</a></li>
                            <li><a className="dropdown-item" href="#">Settings</a></li>
                            <li><a className="dropdown-item" href="#">Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};
