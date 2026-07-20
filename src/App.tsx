import {
  CalendarOutlined,
  CloseOutlined,
  EnvironmentOutlined,
  FacebookFilled,
  GlobalOutlined,
  HistoryOutlined,
  LoginOutlined,
  LogoutOutlined,
  MailOutlined,
  MenuOutlined,
  PhoneOutlined,
  TeamOutlined,
  UserOutlined,
  YoutubeFilled,
} from '@ant-design/icons'
import { Button, Drawer, Layout, Tooltip } from 'antd'
import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import BookingPage from './features/bookings/BookingPage'
import BookingHistoryPage from './features/bookings/BookingHistoryPage'
import HomePage from './features/home/HomePage'
import LoginPage from './features/auth/LoginPage'
import RoomsPage from './features/rooms/RoomsPage'

const { Content } = Layout

const navigationItems = [
  { to: '/', label: 'Trang chủ', icon: <GlobalOutlined /> },
  { to: '/bookings', label: 'Đặt phòng', icon: <CalendarOutlined /> },
  { to: '/rooms', label: 'Thông tin phòng', icon: <TeamOutlined /> },
  { to: '/booking-history', label: 'Lịch sử đặt phòng', icon: <HistoryOutlined /> },
]

function SiteFooter() {
  return (
    <footer className="footer-dark">
      <div className="footer-content">
        <section>
          <h3>ĐH Thái Bình Dương</h3>
          <p>Hệ thống đặt phòng thông minh.</p>
          <ul>
            <li><EnvironmentOutlined /> 08 Pasteur, Xương Huân, Nha Trang</li>
            <li><PhoneOutlined /> 0258 3727 147</li>
            <li><MailOutlined /> tuyensinh@tbd.edu.vn</li>
          </ul>
        </section>
        <section>
          <h3>Liên kết</h3>
          <ul className="footer-links">
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/rooms">Thông tin phòng</Link></li>
            <li><Link to="/bookings">Đặt phòng</Link></li>
          </ul>
        </section>
        <section>
          <h3>Hỗ trợ</h3>
          <ul className="footer-links">
            <li><Link to="/login">Tài khoản</Link></li>
            <li><Link to="/booking-history">Lịch phòng của tôi</Link></li>
            <li><a href="mailto:tuyensinh@tbd.edu.vn">Báo cáo sự cố</a></li>
          </ul>
        </section>
        <section>
          <h3>Kết nối</h3>
          <p>Theo dõi chúng tôi:</p>
          <div className="social-links" aria-label="Kênh mạng xã hội TBD">
            <Tooltip title="Facebook"><a href="https://www.facebook.com/daihocTBD" target="_blank" rel="noreferrer"><FacebookFilled /></a></Tooltip>
            <Tooltip title="YouTube"><a href="https://www.youtube.com" target="_blank" rel="noreferrer"><YoutubeFilled /></a></Tooltip>
            <Tooltip title="Website TBD"><a href="https://tbd.edu.vn" target="_blank" rel="noreferrer"><GlobalOutlined /></a></Tooltip>
          </div>
        </section>
      </div>
      <div className="footer-copyright">© 2025 - TBD Room Booking. All Rights Reserved.</div>
    </footer>
  )
}

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isLoggedIn = Boolean(localStorage.getItem('accessToken'))
  const isLoginPage = location.pathname === '/login'
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 32)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  const logout = () => {
    localStorage.removeItem('accessToken')
    navigate('/')
  }

  const activePath = location.pathname

  if (isLoginPage) {
    return <LoginPage />
  }

  return (
    <Layout className="app-shell">
      <header className={`tbd-navbar ${isHomePage && !scrolled ? 'tbd-navbar--overlay' : 'tbd-navbar--solid'}`}>
        <Link to="/" className="tbd-brand" aria-label="Đại học Thái Bình Dương">
          <img src="/images/logo.png" alt="Logo Đại học Thái Bình Dương" />
          <span>
            <strong>Đại học<br />Thái Bình Dương</strong>
            <small>TBD University</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navigationItems.map((item) => (
            <Link
              className={activePath === item.to.split('?')[0] && !(item.to.includes('?') && !location.search.includes('history')) ? 'active' : ''}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          {isLoggedIn ? (
            <Button type="text" className="nav-user-button" icon={<LogoutOutlined />} onClick={logout}>Đăng xuất</Button>
          ) : (
            <Button type="text" className="nav-user-button" icon={<UserOutlined />} onClick={() => navigate('/login')}>Đăng nhập</Button>
          )}
          <Button className="mobile-menu-button" type="text" icon={<MenuOutlined />} aria-label="Mở menu" onClick={() => setMenuOpen(true)} />
        </div>
      </header>

      <Drawer
        className="mobile-nav-drawer"
        title="TBD University"
        closeIcon={<CloseOutlined />}
        open={menuOpen}
        placement="right"
        onClose={() => setMenuOpen(false)}
      >
        <nav className="mobile-nav" aria-label="Điều hướng trên điện thoại">
          {navigationItems.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
              {item.icon}{item.label}
            </Link>
          ))}
          <Button type="primary" icon={isLoggedIn ? <LogoutOutlined /> : <LoginOutlined />} onClick={() => { setMenuOpen(false); isLoggedIn ? logout() : navigate('/login') }}>
            {isLoggedIn ? 'Đăng xuất' : 'Đăng nhập'}
          </Button>
        </nav>
      </Drawer>

      <Content>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/bookings" element={isLoggedIn ? <BookingPage /> : <Navigate to="/login" replace />} />
          <Route path="/booking-history" element={isLoggedIn ? <BookingHistoryPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Content>
      <SiteFooter />
    </Layout>
  )
}

export default App
