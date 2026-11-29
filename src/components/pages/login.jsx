import { ArrowRightOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Card, Col, Divider, Form, Input, message, notification, Row, Typography } from "antd"
import { Link, useNavigate } from "react-router-dom";
import { loginAPI } from "../services/apiService";
import { useContext, useState } from "react";
import { AuthContext } from "../context/auth.context";

const { Text, Title } = Typography;

const LoginPage = () => {
    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useContext(AuthContext);
    const Onfinish = async (values) => {
        setIsLoading(true);
        const res = await loginAPI(values.email, values.password);
        if (res && res.data) {
            message.success("Đăng nhập thành công");
            localStorage.setItem("access_token", res.data.accessToken);
            setUser(res.data.user);
            navigate("/");
        }
        else {
            notification.error({
                message: 'Login failed',
                description: JSON.stringify(res.message)
            });
        }
        setIsLoading(false);
    }

    return (
        <Row
            align="middle"
            justify="center"
            style={{
                minHeight: "calc(100vh - 64px)",
                padding: "32px 16px",
                background: "linear-gradient(135deg, #eef4ff 0%, #f8fbff 52%, #e8f7f5 100%)",
            }}
        >
            <Col xs={24} sm={20} md={14} lg={9} xl={7}>
                <Card

                    style={{
                        borderRadius: 20,
                        boxShadow: "0 18px 45px rgba(31, 56, 100, 0.14)",
                    }}
                >
                    <div style={{ marginBottom: 28, textAlign: "center" }}>
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 56,
                                height: 56,
                                marginBottom: 16,
                                borderRadius: "50%",
                                color: "#fff",
                                background: "linear-gradient(135deg, #1677ff, #36cfc9)",
                                fontSize: 24,
                            }}
                        >
                            <LockOutlined />
                        </div>
                        <Title level={2} style={{ margin: 0 }}>Đăng Nhập</Title>
                    </div>

                    <Form
                        form={form}
                        name="login"
                        layout="vertical"
                        onFinish={Onfinish}
                        autoComplete="on"
                    >
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: 'Vui lòng nhập email!',
                                },
                                {
                                    type: 'email',
                                    message: 'Email không đúng định dạng!',
                                }
                            ]}
                        >
                            <Input
                                prefix={<MailOutlined />}
                                placeholder="Nhập địa chỉ email"
                                size="large"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Mật khẩu"
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: 'Vui lòng nhập mật khẩu!',
                                }
                            ]}
                        >
                            <Input.Password
                                prefix={<LockOutlined />}
                                placeholder="Nhập mật khẩu"
                                size="large"
                            />
                        </Form.Item>
                        <Form.Item style={{ marginBottom: 12 }}>
                            <Button type="primary" htmlType="submit" block size="large" loading={isLoading}>
                                Đăng nhập
                            </Button>
                        </Form.Item>
                    </Form>
                    <Divider />
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 14 }}>
                        <Link to="/">Về trang chủ <ArrowRightOutlined /></Link>
                        <span>
                            Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
                        </span>
                    </div>
                </Card>
            </Col>
        </Row>
    )
}

export default LoginPage