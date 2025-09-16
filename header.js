import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, clearToken } from '../utils/auth';


export default function Header(){
    const navigate = useNavigate();
    function logout(){ clearToken(); navigate('/login'); }


    return (
        <header className="site-header">
            <div className="header-inner">
                <div className="brand"><Link to="/">SkillPortfolio</Link></div>
                <nav className="nav-links">
                    <Link to="/search">Search</Link>
                    {isLoggedIn() ? (
                        <>
                            <Link to="/profile">My Profile</Link>
                            <Link to="/dashboard">Dashboard</Link>
                            <a onClick={logout} style={{cursor:'pointer', marginLeft:12}}>Logout</a>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}