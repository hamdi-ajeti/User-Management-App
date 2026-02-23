import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { addUser } from '../../store/slices/usersSlice';

const { Title } = Typography;

export const AddUser = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const onFinish = (values) => {
        const newUser = {
            id: Date.now(),
            name: values.name,
            username: values.username || '',
            email: values.email,
            phone: values.phone || '',
            website: values.website || '',
            address: {
                street: values.street || '',
                suite: '',
                city: values.city || '',
                zipcode: '',
            },
            company: {
                name: values.company || '',
            },
        };

        dispatch(addUser(newUser));
        navigate('/');
    };

    return (
        <div style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
            <Space style={{ marginBottom: 16 }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/')}>
                    Back
                </Button>
            </Space>

            <Card>
                <Title level={3}>Add New User</Title>
                <Form form={form} layout="vertical" onFinish={onFinish}>

                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: 'Name is required' }]}
                    >
                        <Input placeholder="Enter full name" />
                    </Form.Item>

                    <Form.Item label="Username" name="username">
                        <Input placeholder="Enter username" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Email is required' },
                            { type: 'email', message: 'Please enter a valid email' },
                        ]}
                    >
                        <Input placeholder="Enter email" />
                    </Form.Item>

                    <Form.Item label="Phone" name="phone">
                        <Input placeholder="Enter phone number" />
                    </Form.Item>

                    <Form.Item label="Website" name="website">
                        <Input placeholder="Enter website" />
                    </Form.Item>

                    <Form.Item label="Company" name="company">
                        <Input placeholder="Enter company name" />
                    </Form.Item>

                    <Form.Item label="Street" name="street">
                        <Input placeholder="Enter street" />
                    </Form.Item>

                    <Form.Item label="City" name="city">
                        <Input placeholder="Enter city" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Add User
                        </Button>
                    </Form.Item>

                </Form>
            </Card>
        </div>
    );
};