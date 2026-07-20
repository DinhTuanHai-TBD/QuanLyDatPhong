import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { useMutation } from '@tanstack/react-query'
import { Alert, Button, Card, Form, Input, Tabs, Typography, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { http } from '../../api/http'

interface AuthFormValues {
  email: string
  password: string
}

interface AuthResponse {
  accessToken: string
  expiresAtUtc: string
}

async function login(values: AuthFormValues) {
  const response = await http.post<AuthResponse>('/api/auth/login', values)
  return response.data
}

async function register(values: AuthFormValues) {
  const response = await http.post<AuthResponse>('/api/auth/register', values)
  return response.data
}

function LoginPage() {
  const navigate = useNavigate()

  const saveToken = (data: AuthResponse) => {
    localStorage.setItem('accessToken', data.accessToken)
    message.success('Dang nhap thanh cong')
    navigate('/rooms')
  }

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: saveToken,
  })

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: saveToken,
  })

  const renderForm = (mode: 'login' | 'register') => {
    const mutation = mode === 'login' ? loginMutation : registerMutation

    return (
      <Form layout="vertical" onFinish={(values) => mutation.mutate(values as AuthFormValues)}>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="admin@tbd.edu.vn" />
        </Form.Item>

        <Form.Item
          label="Mat khau"
          name="password"
          rules={[{ required: true, message: 'Nhập mật khẩu' }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Tối thiểu 6 ký tự" />
        </Form.Item>

        {mutation.isError && (
          <Alert
            showIcon
            type="error"
            message="Không thực hiện được"
            description="Kiểm tra API, database PostgreSQL hoặc thông tin đăng nhập."
            style={{ marginBottom: 16 }}
          />
        )}

        <Button type="primary" htmlType="submit" loading={mutation.isPending} block>
          {mode === 'login' ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN'}
        </Button>
      </Form>
    )
  }

  return (
    <main className="login-background">
      <div className="login-overlay" />
      <Card className="login-card">
        <img className="login-logo" src="/images/logo.png" alt="Logo Đại học Thái Bình Dương" />
        <Typography.Title level={3}>Chào mừng trở lại!</Typography.Title>
        <Typography.Paragraph className="login-subtitle">Đăng nhập để sử dụng hệ thống đặt phòng</Typography.Paragraph>
        <Tabs
          centered
          items={[
            {
              key: 'login',
              label: 'Đăng nhập',
              children: renderForm('login'),
            },
            {
              key: 'register',
              label: 'Đăng ký mới',
              children: renderForm('register'),
            },
          ]}
        />
      </Card>
    </main>
  )
}

export default LoginPage
