import React, { useState, useEffect } from 'react';
import { Layout, Row, Spin, Alert, Typography, ConfigProvider, message, Switch, Space } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import axios from 'axios';
import AppHeader from './components/Header';
import UserCard from './components/UserCard';
import UserModal from './components/UserModal';
import EditUserModal from './components/EditUserModal';
import './App.css';

const { Content } = Layout;
const { Title } = Typography;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [favorites, setFavorites] = useState(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    fetchUsers();
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('userFavorites');
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('userFavorites', JSON.stringify([...favorites]));
  }, [favorites]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedUser(null);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditModalVisible(true);
  };

  const handleCloseEditModal = () => {
    setEditModalVisible(false);
    setEditingUser(null);
  };

  const handleSaveUser = (updatedUser) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    message.success('User updated successfully!');
  };

  const handleDeleteUser = (userId) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      newFavorites.delete(userId);
      return newFavorites;
    });
    message.success('User deleted successfully!');
  };

  const handleToggleFavorite = (userId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(userId)) {
        newFavorites.delete(userId);
        message.info('Removed from favorites');
      } else {
        newFavorites.add(userId);
        message.success('Added to favorites');
      }
      return newFavorites;
    });
  };

  const filteredUsers = showFavoritesOnly 
    ? users.filter(user => favorites.has(user.id))
    : users;

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Layout className="app-layout">
        <AppHeader 
          onRefresh={fetchUsers} 
          favoriteCount={favorites.size}
          totalUsers={users.length}
        />
        
        <Content className="app-content">
          <div className="content-container">
            {loading ? (
              <div className="loading-container">
                <Spin size="large" />
                <Title level={4} style={{ marginTop: 16, color: '#666' }}>
                  Loading users...
                </Title>
              </div>
            ) : error ? (
              <div className="error-container">
                <Alert
                  message="Error"
                  description={error}
                  type="error"
                  showIcon
                  style={{ maxWidth: 500, margin: '0 auto' }}
                />
              </div>
            ) : (
              <>
                <div className="page-header">
                  <Title level={3} style={{ textAlign: 'center', marginBottom: 8 }}>
                    Meet Our Team
                  </Title>
                  <p style={{ textAlign: 'center', color: '#666', marginBottom: 24 }}>
                    Discover profiles of our talented team members
                  </p>
                  
                  <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <Space>
                      <HeartOutlined style={{ color: '#ff4d4f' }} />
                      <span style={{ color: 'white' }}>Show Favorites Only:</span>
                      <Switch 
                        checked={showFavoritesOnly}
                        onChange={setShowFavoritesOnly}
                        style={{ backgroundColor: showFavoritesOnly ? '#ff4d4f' : undefined }}
                      />
                    </Space>
                  </div>
                </div>
                
                {filteredUsers.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '50px 0' }}>
                    <Title level={4} style={{ color: 'white' }}>
                      {showFavoritesOnly ? 'No favorite users found' : 'No users available'}
                    </Title>
                    <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {showFavoritesOnly 
                        ? 'Add some users to favorites to see them here'
                        : 'Try refreshing the page'
                      }
                    </p>
                  </div>
                ) : (
                  <Row gutter={[24, 24]}>
                    {filteredUsers.map(user => (
                      <UserCard 
                        key={user.id} 
                        user={user} 
                        onViewDetails={handleViewDetails}
                        onToggleFavorite={handleToggleFavorite}
                        onEditUser={handleEditUser}
                        onDeleteUser={handleDeleteUser}
                        isFavorite={favorites.has(user.id)}
                      />
                    ))}
                  </Row>
                )}
              </>
            )}
          </div>
        </Content>

        <UserModal 
          user={selectedUser}
          visible={modalVisible}
          onClose={handleCloseModal}
        />

        <EditUserModal
          user={editingUser}
          visible={editModalVisible}
          onClose={handleCloseEditModal}
          onSave={handleSaveUser}
        />
      </Layout>
    </ConfigProvider>
  );
}

export default App;
