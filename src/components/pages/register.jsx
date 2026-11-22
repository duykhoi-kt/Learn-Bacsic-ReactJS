import { Button, Form, Input } from "antd"

const RegisterPage = () => {
    const [form] = Form.useForm();
    const onFinish = (values) => {
        console.log('Received values of form: ', values);
    };
    return (
        <Form
            form={form}
            name="register"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
        >
            <div style={{ margin: "50px" }}>

                <Form.Item label="Full Name" name="fullName">
                    <Input placeholder="Enter your full name" />
                </Form.Item>
                <Form.Item label="Email" name="email">
                    <Input placeholder="Enter your email" />
                </Form.Item>
                <Form.Item label="Password" name="password">
                    <Input.Password placeholder="Enter your password" />
                </Form.Item>
                <Form.Item label="Phone number" name="phone">
                    <Input placeholder="Enter your phone number" />
                </Form.Item>
                <div>
                    <Button onClick={() => form.submit()}>
                        Register
                    </Button>
                </div>


            </div>

        </Form>
    )
}

export default RegisterPage