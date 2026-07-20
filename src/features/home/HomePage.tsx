import { EditOutlined, HistoryOutlined, TeamOutlined } from '@ant-design/icons'
import { Button, Carousel, Col, Row, Typography } from 'antd'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const slides = [
  { image: '/images/hinh1.png', title: <>Trường Đại Học<br />Thái Bình Dương</> },
  { image: '/images/hinh2.png', title: <>Trẻ trung năng động cách tân<br />Tìm tòi học hỏi và khám phá</> },
  { image: '/images/hinh3.png', title: <>Hệ thống đặt phòng<br />Trường Đại Học Thái Bình Dương</>, action: true },
]

function HomePage() {
  const navigate = useNavigate()

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section className="home-hero" aria-label="Giới thiệu Đại học Thái Bình Dương">
        <Carousel autoplay autoplaySpeed={3000} effect="fade" arrows>
          {slides.map((slide) => (
            <div key={slide.image}>
              <div className="hero-slide" style={{ backgroundImage: `url(${slide.image})` }}>
                <div className="hero-overlay" />
                <div className="hero-copy">
                  <Typography.Title className="hero-title">{slide.title}</Typography.Title>
                  {slide.action && (
                    <Button className="hero-action" size="large" onClick={() => navigate('/bookings')}>
                      Khám phá ngay
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      <section className="about-band about-university">
        <div className="content-container">
          <Row gutter={[56, 32]} align="middle">
            <Col xs={24} lg={12} data-reveal="right">
              <div className="video-rounded-custom">
                <iframe src="https://www.youtube.com/embed/qqpFn4bEPys?rel=0" title="Giới thiệu Đại học Thái Bình Dương" allowFullScreen />
              </div>
            </Col>
            <Col xs={24} lg={12} data-reveal="left">
              <Typography.Text className="section-eyebrow">VỀ CHÚNG TÔI</Typography.Text>
              <Typography.Title level={2}>Đại học Thái Bình Dương</Typography.Title>
              <Typography.Paragraph className="lead-copy">Trường đại học tư thục phi lợi nhuận, đào tạo công dân toàn cầu với phương pháp giáo dục khai phóng.</Typography.Paragraph>
              <Typography.Paragraph>Chúng tôi cam kết tạo ra môi trường học tập hiện đại, sáng tạo và đầy cảm hứng bên bờ biển Nha Trang.</Typography.Paragraph>
            </Col>
          </Row>
        </div>
      </section>

      <section className="about-band about-system" id="about-system">
        <div className="content-container">
          <Row gutter={[56, 32]} align="middle">
            <Col xs={24} lg={12} data-reveal="right">
              <Typography.Text className="section-eyebrow">GIẢI PHÁP SỐ</Typography.Text>
              <Typography.Title level={2}>Hệ thống Đặt phòng TBD</Typography.Title>
              <Typography.Paragraph className="lead-copy">Tối ưu hóa quy trình đăng ký sử dụng phòng học và phòng họp.</Typography.Paragraph>
              <Typography.Paragraph>Giúp sinh viên và giảng viên chủ động tra cứu lịch, đặt phòng nhanh chóng mà không cần thủ tục giấy tờ phức tạp.</Typography.Paragraph>
            </Col>
            <Col xs={24} lg={12} data-reveal="left">
              <img className="img-rounded-custom" src="/images/hinh5.png" alt="Hệ thống đặt phòng TBD" />
            </Col>
          </Row>
        </div>
      </section>

      <section className="benefit-section">
        <div className="content-container">
          <div className="section-heading" data-reveal="up">
            <Typography.Title level={2}>TIỆN ÍCH</Typography.Title>
            <Typography.Paragraph>Nhanh chóng, chính xác mọi lúc mọi nơi</Typography.Paragraph>
          </div>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8} data-reveal="up">
              <Link className="feature-box" to="/bookings"><EditOutlined /><h3>Đặt phòng</h3><p>Tiến hành đặt phòng học, phòng họp nhanh chóng chỉ với vài thao tác đơn giản.</p></Link>
            </Col>
            <Col xs={24} md={8} data-reveal="up" style={{ transitionDelay: '120ms' }}>
              <Link className="feature-box" to="/rooms"><TeamOutlined /><h3>Thông tin phòng</h3><p>Tra cứu danh sách phòng, sức chứa và các trang thiết bị có sẵn tại từng phòng.</p></Link>
            </Col>
            <Col xs={24} md={8} data-reveal="up" style={{ transitionDelay: '240ms' }}>
              <Link className="feature-box" to="/booking-history"><HistoryOutlined /><h3>Lịch sử đặt phòng</h3><p>Xem lại trạng thái các yêu cầu đã gửi, lịch sử sử dụng và quản lý cá nhân.</p></Link>
            </Col>
          </Row>
        </div>
      </section>
    </>
  )
}

export default HomePage
