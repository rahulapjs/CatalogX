import { useNavigate, Link } from 'react-router-dom';
import { LogOut, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { authService } from '../services';

export const Navbar = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <nav style={{
            backgroundColor: 'white',
            borderBottom: '1px solid var(--border)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ height: '72px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem' }}>
                    <ShoppingBag className="text-primary" size={28} />
                    Catalog<span style={{ color: 'var(--primary)' }}>X</span>
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'none', gap: '1rem', alignItems: 'center' }}>
                    {user ? (
                        <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <User size={18} />
                                <span>{user.email}</span>
                            </div>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                <LogOut size={16} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Sign Up</Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <style>{`
          @media (min-width: 768px) {
            nav > div > div:nth-of-type(1) { display: flex !important; }
            nav > div > button:nth-of-type(1) { display: none !important; }
          }
        `}</style>
            </div>

            {/* Mobile Menu Content */}
            {isOpen && (
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', backgroundColor: 'white' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {user ? (
                            <>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', color: 'var(--text-secondary)' }}>
                                    <User size={18} />
                                    <span>{user.email}</span>
                                </div>
                                <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
                                    <LogOut size={16} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Login</Link>
                                <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};
