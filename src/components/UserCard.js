import React from 'react';
import { Card, Avatar, Button, Typography, Col, Popconfirm } from 'antd';
import { 
  MailOutlined, 
  PhoneOutlined, 
  BankOutlined,
  EnvironmentOutlined,
  EyeOutlined,
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined
} from '@ant-design/icons';

const { Text, Paragraph } = Typography;
const { Meta } = Card;

const UserCard = ({ 
  user, 
  onViewDetails, 
  onToggleFavorite, 
  onEditUser, 
  onDeleteUser,
  isFavorite = false 
}) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  const handleDelete = () => {
    onDeleteUser(user.id);
  };

  return (
    <Col xs={24} sm={12} lg={8} xl={6}>
      <Card
        hoverable
        style={{ marginBottom: 24 }}
        actions={[
          <Button 
            type="text" 
            icon={isFavorite ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
            onClick={() => onToggleFavorite(user.id)}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          />,
          <Button 
            type="text" 
            icon={<EditOutlined />}
            onClick={() => onEditUser(user)}
            title="Edit user"
          />,
          <Popconfirm
            title="Delete User"
            description="Are you sure you want to delete this user?"
            onConfirm={handleDelete}
            okText="Yes"
            cancelText="No"
            okType="danger"
          >
            <Button 
              type="text" 
              icon={<DeleteOutlined />}
              danger
              title="Delete user"
            />
          </Popconfirm>,
          <Button 
            type="primary" 
            icon={<EyeOutlined />}
            onClick={() => onViewDetails(user)}
            title="View details"
          >
            View
          </Button>
        ]}
        cover={
          <div style={{ textAlign: 'center', padding: '20px 0 10px' }}>
            <Avatar 
              size={100} 
              src={avatarUrl}
              style={{ border: '3px solid #f0f0f0' }}
            />
            {isFavorite && (
              <div style={{ 
                position: 'absolute', 
                top: 10, 
                right: 10, 
                background: '#ff4d4f', 
                borderRadius: '50%', 
                width: 24, 
                height: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <HeartFilled style={{ color: 'white', fontSize: 12 }} />
              </div>
            )}
          </div>
        }
      >
        <Meta
          title={<Text strong style={{ fontSize: '16px' }}>{user.name}</Text>}
          description={
            <div>
              <Paragraph ellipsis style={{ marginBottom: 8 }}>
                <MailOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                {user.email}
              </Paragraph>
              <Paragraph ellipsis style={{ marginBottom: 8 }}>
                <PhoneOutlined style={{ marginRight: 8, color: '#52c41a' }} />
                {user.phone}
              </Paragraph>
              <Paragraph ellipsis style={{ marginBottom: 8 }}>
                <BankOutlined style={{ marginRight: 8, color: '#fa8c16' }} />
                {user.company.name}
              </Paragraph>
              <Paragraph ellipsis style={{ marginBottom: 0 }}>
                <EnvironmentOutlined style={{ marginRight: 8, color: '#eb2f96' }} />
                {user.address.city}
              </Paragraph>
            </div>
          }
        />
      </Card>
    </Col>
  );
};

export default UserCard;
