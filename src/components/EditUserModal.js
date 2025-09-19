import React, { useEffect } from 'react';
import { 
  Modal, 
  Form, 
  Input, 
  Button, 
  Row, 
  Col, 
  message 
} from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  GlobalOutlined, 
  BankOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';

const EditUserModal = ({ user, visible, onClose, onSave }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user && visible) {
      form.setFieldsValue({
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
        companyName: user.company.name,
        street: user.address.street,
        suite: user.address.suite,
        city: user.address.city,
        zipcode: user.address.zipcode,
      });
    }
  }, [user, visible, form]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      
      const updatedUser = {
        ...user,
        name: values.name,
        username: values.username,
        email: values.email,
        phone: values.phone,
        website: values.website,
        company: {
          ...user.company,
          name: values.companyName,
        },
        address: {
          ...user.address,
          street: values.street,
          suite: values.suite,
          city: values.city,
          zipcode: values.zipcode,
        }
      };

      onSave(updatedUser);
      message.success('User updated successfully!');
      onClose();
    } catch (error) {
      message.error('Please fill in all required fields');
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Edit User"
      open={visible}
      onCancel={handleCancel}
      width={700}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleSave}>
          Save Changes
        </Button>
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        name="editUser"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please enter full name' }]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Enter full name"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please enter username' }]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Enter username"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please enter email' },
                { type: 'email', message: 'Please enter valid email' }
              ]}
            >
              <Input 
                prefix={<MailOutlined />} 
                placeholder="Enter email"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ required: true, message: 'Please enter phone number' }]}
            >
              <Input 
                prefix={<PhoneOutlined />} 
                placeholder="Enter phone number"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="website"
              label="Website"
              rules={[{ required: true, message: 'Please enter website' }]}
            >
              <Input 
                prefix={<GlobalOutlined />} 
                placeholder="Enter website"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="companyName"
              label="Company Name"
              rules={[{ required: true, message: 'Please enter company name' }]}
            >
              <Input 
                prefix={<BankOutlined />} 
                placeholder="Enter company name"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="street"
              label="Street"
              rules={[{ required: true, message: 'Please enter street' }]}
            >
              <Input 
                prefix={<EnvironmentOutlined />} 
                placeholder="Enter street"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="suite"
              label="Suite"
              rules={[{ required: true, message: 'Please enter suite' }]}
            >
              <Input 
                prefix={<EnvironmentOutlined />} 
                placeholder="Enter suite"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="city"
              label="City"
              rules={[{ required: true, message: 'Please enter city' }]}
            >
              <Input 
                prefix={<EnvironmentOutlined />} 
                placeholder="Enter city"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="zipcode"
              label="Zipcode"
              rules={[{ required: true, message: 'Please enter zipcode' }]}
            >
              <Input 
                prefix={<EnvironmentOutlined />} 
                placeholder="Enter zipcode"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default EditUserModal;
