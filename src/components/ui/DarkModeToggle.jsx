import React from 'react';

const DarkModeToggle = ({ isDark, toggle }) => {
    return (
        <button
            onClick={toggle}
            style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 1000,
                background: isDark ? '#ffffff' : 'rgba(15, 23, 42, 0.8)',
                color: isDark ? '#000000' : '#fbbf24',
                border: '2px solid #fbbf24',
                borderRadius: '30px',
                padding: '12px 24px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backdropFilter: 'blur(5px)'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(251, 191, 36, 0.4)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.5)';
            }}
        >
            <span style={{ fontSize: '18px' }}>{isDark ? '☀️' : '🌑'}</span>
            {isDark ? 'Light Mode' : 'Dark Universe'}
        </button>
    );
};

export default DarkModeToggle;
