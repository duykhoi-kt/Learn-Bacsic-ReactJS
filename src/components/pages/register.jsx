import { Button, Col, Divider, Form, Input, notification, Row } from "antd"
import { registerUserAPI } from "../services/apiService";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [form] = Form.useForm();
    // Khởi tạo useNavigate để điều hướng sau khi đăng ký thành công
    const navigate = useNavigate();
    // hàm onFinish sẽ được gọi khi người dùng submit form và dữ liệu hợp lệ
    // lấy dữ liệu từ form và in ra console
    const onFinish = async (values) => {
        console.log('Received values of form: ', values);
        // Gọi API để đăng ký người dùngvalues.
        const res = await registerUserAPI(
            values.fullName,
            values.email,
            values.password,
            values.phone);
        if (res && res.data) {
            // gọi antd message để hiển thị thông báo thành công
            notification.success({
                message: 'Register successfully',
                description: 'You have registered successfully. Please login to continue.',
            });
            // điều hướng đến trang login sau khi đăng ký thành công
            navigate('/login');
        }
        else {
            notification.error({
                message: 'Register failed',
                description: 'An error occurred while registering. Please try again.',
            });
        }
    };

    return (
        <Form
            form={form}
            name="register"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            style={{ margin: "30px" }}
        >
            <h3 style={{ textAlign: "center" }}>Đăng ký tài khoản</h3>
            <Row
                justify="center"
                style={{
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >

                <Col xs={24} style={{ maxWidth: "400px", width: "100%" }}>
                    <Form.Item label="Full Name" name="fullName"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your full name!',
                            }
                        ]}
                    >
                        <Input placeholder="Enter your full name" />
                    </Form.Item>
                </Col>

                <Col xs={24} style={{ maxWidth: "400px", width: "100%" }}>
                    <Form.Item label="Email" name="email"

                        rules={[
                            {
                                required: true,
                                message: 'Please input your full email!',
                            }
                        ]}
                    >
                        <Input placeholder="Enter your email" />
                    </Form.Item>
                </Col>
                <Col xs={24} style={{ maxWidth: "400px", width: "100%" }}>
                    <Form.Item label="Password" name="password"
                        rules={[{ required: true, message: 'Please add a password' }
                        ]}
                    >
                        <Input.Password placeholder="Enter your password" />
                    </Form.Item>
                </Col>
                <Col xs={24} style={{ maxWidth: "400px", width: "100%" }}>
                    <Form.Item label="Phone number" name="phone"
                        rules={[
                            {
                                required: true,
                                pattern: new RegExp(/\d+/g),
                                message: "Wrong format!"
                            }

                        ]}
                    >
                        <Input placeholder="Enter your phone number" />
                    </Form.Item>
                </Col>
                <div>
                    <Button onClick={() => form.submit()}>
                        Register
                    </Button>
                </div>
                <Divider />
                <div>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></div>

            </Row>

        </Form>
    )
}

export default RegisterPage