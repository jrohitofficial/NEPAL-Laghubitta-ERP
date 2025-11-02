import React, { useState } from 'react';
import { 
  FiMenu, 
  FiBell, 
  FiUser, 
  FiSettings, 
  FiLogOut,
  FiChevronDown 
} from 'react-icons/fi';
import './Header.css';

const Header = ({ onToggleSidebar, onLogout }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const user = JSON.parse(localStorage.getItem('user') || '{"name": "Admin User", "role": "System Administrator"}');

  const notifications = [
    { id: 1, message: 'New loan application received', time: '5 min ago', unread: true },
    { id: 2, message: 'KYC verification pending for 3 customers', time: '1 hour ago', unread: true },
    { id: 3, message: 'Monthly report generated', time: '2 hours ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="header no-print">
      <div className="header-left">
        <button className="header-menu-btn" onClick={onToggleSidebar}>
          <FiMenu />
        </button>
        <div className="header-breadcrumb">
          <span className="text-gray-600">Calquix ERP - NMB Microfinance</span>
        </div>
      </div>

      <div className="header-right">
        {/* Notifications */}
        <div className="header-notifications">
          <button 
            className="header-icon-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FiBell />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>
          
          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notifications-header">
                <h4>Notifications</h4>
                <button className="btn-link">Mark all as read</button>
              </div>
              <div className="notifications-list">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${notification.unread ? 'unread' : ''}`}
                  >
                    <p>{notification.message}</p>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                ))}
              </div>
              <div className="notifications-footer">
                <button className="btn-link">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="header-profile">
          <button 
            className="profile-btn" 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="profile-avatar">
              <FiUser />
            </div>
            <div className="profile-info">
              <span className="profile-name">{user.name}</span>
              <span className="profile-role">{user.role}</span>
            </div>
            <FiChevronDown />
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <a href="/profile" className="dropdown-item">
                <FiUser /> My Profile
              </a>
              <a href="/settings" className="dropdown-item">
                <FiSettings /> Settings
              </a>
              <hr />
              <button className="dropdown-item" onClick={onLogout}>
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
