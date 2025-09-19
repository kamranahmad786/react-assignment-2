import React from 'react';
import { Modal, Descriptions, Avatar, Button, Typography, Row, Col, Divider } from 'antd';
import { 
  MailOutlined, 
  PhoneOutlined, 
  GlobalOutlined, 
  BankOutlined,
  EnvironmentOutlined,
  UserOutlined
} from '@ant-design/icons';

const { Title, Text, Link } = Typography;

const UserModal = ({ user, visible, onClose }) => {
  if (!user) return null;

  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Modal
      title={null}
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key="close" type="primary" onClick={onClose}>
          Close
        </Button>
      ]}
      width={600}
    >
      <Row gutter={[24, 24]} align="middle">
        <Col span={8} style={{ textAlign: 'center' }}>
          <Avatar 
            size={120} 
            src={avatarUrl}
            style={{ border: '4px solid #f0f0f0', marginBottom: 16 }}
          />
          <Title level={4} style={{ margin: 0 }}>{user.name}</Title>
          <Text type="secondary">@{user.username}</Text>
        </Col>
        
        <Col span={16}>
          <Descriptions column={1} size="small">
            <Descriptions.Item 
              label={<><MailOutlined style={{ marginRight: 8, color: '#1890ff' }} />Email</>}
            >
              <Link href={`mailto:${user.email}`}>{user.email}</Link>
            </Descriptions.Item>
            
            <Descriptions.Item 
              label={<><PhoneOutlined style={{ marginRight: 8, color: '#52c41a' }} />Phone</>}
            >
              <Link href={`tel:${user.phone}`}>{user.phone}</Link>
            </Descriptions.Item>
            
            <Descriptions.Item 
              label={<><GlobalOutlined style={{ marginRight: 8, color: '#722ed1' }} />Website</>}
            >
              <Link href={`http://${user.website}`} target="_blank">
                {user.website}
              </Link>
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>

      <Divider />

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <Title level={5}>
            <BankOutlined style={{ marginRight: 8, color: '#fa8c16' }} />
            Company Information
          </Title>
          <Descriptions column={1} size="small">
            <Descriptions.Item label="Company Name">
              {user.company.name}
            </Descriptions.Item>
            <Descriptions.Item label="Catch Phrase">
              <Text italic>"{user.company.catchPhrase}"</Text>
            </Descriptions.Item>
          </Descriptions>
        </Col>
        
        <Col span={12}>
          <Title level={5}>
            <EnvironmentOutlined style={{ marginRight: 8, color: '#eb2f96' }} />
            Address
          </Title>
          <Descriptions column={1} size="small">
            <Descriptions.Item label="Street">
              {user.address.street}, {user.address.suite}
            </Descriptions.Item>
            <Descriptions.Item label="City">
              {user.address.city}
            </Descriptions.Item>
            <Descriptions.Item label="Zipcode">
              {user.address.zipcode}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </Modal>
  );
};

export default UserModal;
