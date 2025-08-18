
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import CompanyContext from '../context/CompanyContext';

const AppShell = ({ children }) => {
  const { company } = useContext(CompanyContext);
  const userRole = localStorage.getItem('role');

  const getMenuItems = () => {
    switch (userRole) {
      case 'admin':
        return [
          { path: '/dashboard', name: 'Dashboard' },
          { path: '/leads', name: 'Leads' },
          { path: '/users', name: 'Users' },
          { path: '/invite', name: 'Invite User' },
          { path: '/accounts', name: 'Accounts' },
          { path: '/transport', name: 'Transport' },
          { path: '/reservations', name: 'Reservations' },
          { path: '/company-profile', name: 'Company Profile' },
        ];
      case 'sales':
        return [
          { path: '/dashboard', name: 'Dashboard' },
          { path: '/leads', name: 'Leads' },
        ];
      case 'accounts':
        return [
          { path: '/dashboard', name: 'Dashboard' },
          { path: '/accounts', name: 'Accounts' },
        ];
      case 'transport':
        return [
          { path: '/dashboard', name: 'Dashboard' },
          { path: '/transport', name: 'Transport' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ width: 200, borderRight: '1px solid #ccc', padding: '1rem' }}>
        {company && (
          <div style={{ marginBottom: '1rem' }}>
            <img src={company.logoUrl} alt={company.name} style={{ width: '100%' }} />
            <h2 style={{ color: 'var(--brand-color)' }}>{company.name}</h2>
          </div>
        )}
        <nav>
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <main style={{ flex: 1, padding: '1rem' }}>{children}</main>
    </div>
  );
};

export default AppShell;
