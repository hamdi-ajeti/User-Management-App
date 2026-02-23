import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { Typography, Card, Button, Descriptions, Space } from "antd";
import { ArrowLeftOutlined } from '@ant-design/icons';

const { Title } = Typography;

export const UserDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const user = useSelector(state => state.users.list.find((u) => u.id === Number(id)));

    if (!user) {
        return (
            <div style={{ padding: 24 }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/')}>
                    Back
                </Button>
                <Title level={2} style={{ marginTop: 16 }}>User Not Found</Title>
            </div>
        );
    }

    return (
        <div style={{ padding: 24, maxWidth: 700, margin: '0 auto' }}>
            <Space style={{ marginBottom: 16 }} >
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/')}>
                    Back
                </Button>
            </Space>

            <Card>
                <Descriptions>
                    <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
                    <Descriptions.Item label="Phone">{user.phone}</Descriptions.Item>
                    <Descriptions.Item label="Website">{user.website}</Descriptions.Item>
                    <Descriptions.Item label="Address">
                        {`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}
                    </Descriptions.Item>
                    <Descriptions.Item label="Company">{user.company.name}</Descriptions.Item>
                </Descriptions>
            </Card>
        </div>
    )
}