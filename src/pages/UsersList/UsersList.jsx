import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { loadUsers, updateUser, deleteUser} from "../../store/slices/usersSlice"
import { Table, Input, Button, Typography, Space, Modal, Form } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Search } = Input;

export const UsersList = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { list, loading } = useSelector(state => state.users);
    const [searchInput, setSearchInput] = useState('');
    const [editingUser, setEditingUser] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();


    useEffect(() => {
        dispatch(loadUsers());
    }, [dispatch]);

    const filteredUsers = list.filter(
        (user) => user.name.toLowerCase().includes(searchInput.toLowerCase()) ||
            user.email.toLowerCase().includes(searchInput.toLowerCase())
    )

    const showEditModal = (user) => {
        setEditingUser(user);
        form.setFieldsValue({
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
            company: user.company.name,
        });
        setIsModalVisible(true);
    };

    const handleSubmit = () => {
        form.validateFields().then(values => {
            dispatch(updateUser({
                ...editingUser,
                name: values.name,
                username: values.username,
                email: values.email,
                phone: values.phone,
                website: values.website,
                company: { ...editingUser.company, name: values.company },
            }));
            setIsModalVisible(false);
            setEditingUser(null);
            form.resetFields();
        });
    };

    const handleDelete = (user) => {
        Modal.confirm({
            title: `Do you want to delete ${user.name}?`,
            content: 'This action cannot be undone.',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: () => dispatch(deleteUser(user.id)),
        });
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
            title: 'Username',
            dataIndex: 'username',
            key: 'username',
            sorter: (a, b) => a.username.localeCompare(b.username),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            sorter: (a, b) => a.email.localeCompare(b.email),
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Website',
            dataIndex: 'website',
            key: 'website',
        },
        {
            title: 'Company',
            dataIndex: ['company', 'name'],
            key: 'company',
            sorter: (a, b) => a.company.name.localeCompare(b.company.name),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button icon={<EditOutlined />}
                        onClick={(e) => {
                            e.stopPropagation();
                            showEditModal(record);
                        }} />
                    <Button icon={<DeleteOutlined />} danger
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(record);
                        }} />
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: 24 }}>
            <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }}>
                <Title level={2}>Users List</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/add-user')}>
                    Add User
                </Button>
            </Space>

            <Search
                placeholder="Search by name or email"
                onChange={(e) => setSearchInput(e.target.value)}
                style={{ marginBotton: 16, maxWidth: 400 }}
            />

            <Table
                rowKey='id'
                loading={loading}
                dataSource={filteredUsers}
                columns={columns}
                onRow={(record) => ({
                    onClick: () => navigate(`/users/${record.id}`),
                    style: { cursor: 'pointer' },
                })}
            />
            <Modal
                title="Edit User"
                open={isModalVisible}
                onOk={handleSubmit}
                onCancel={() => {
                    setIsModalVisible(false);
                    setEditingUser(null);
                    form.resetFields();
                }}
                okText="Save"
            >
                <Form form={form} layout="vertical">
                    <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Name is required' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label="Username" name="username">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Email" name="email" rules={[
                        { required: true, message: 'Email is required' },
                        { type: 'email', message: 'Please enter a valid email' },
                    ]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label="Phone" name="phone">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Website" name="website">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Company" name="company">
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    )
}