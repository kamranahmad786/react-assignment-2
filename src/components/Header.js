import React from 'react';
import { Layout, Typography, Button, Space, Badge } from 'antd';
import { ReloadOutlined, HeartFilled, UserOutlined } from '@ant-design/icons';

const { Header } = Layout;
const { Title } = Typography;

const AppHeader = ({ onRefresh, favoriteCount = 0, totalUsers = 0 }) => {
  return (
    <Header style={{ 
      background: '#fff', 
      padding: '0 50px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
        User Directory
      </Title>
      
      <Space size="large">
        <Space>
          <Badge count={favoriteCount} showZero>
            <HeartFilled style={{ fontSize: 18, color: '#ff4d4f' }} />
          </Badge>
          <span style={{ color: '#666' }}>Favorites</span>
        </Space>
        
        <Space>
          <Badge count={totalUsers} showZero>
            <UserOutlined style={{ fontSize: 18, color: '#1890ff' }} />
          </Badge>
          <span style={{ color: '#666' }}>Total Users</span>
        </Space>
        
        <Button 
          type="primary" 
          icon={<ReloadOutlined />}
          onClick={onRefresh}
        >
          Refresh
        </Button>
      </Space>
    </Header>
  );
};

export default AppHeader;
