import { EnvironmentOutlined, ReloadOutlined, TeamOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { Alert, Button, Card, Col, Empty, Row, Space, Spin, Tag, Typography } from 'antd'
import { http } from '../../api/http'
import type { Room } from '../../types/room'

const roomTypeLabels: Record<string, string> = { '0': 'Phòng học', '1': 'Hội trường', '2': 'Phòng lab', Classroom: 'Phòng học', LectureHall: 'Hội trường', Lab: 'Phòng lab' }
const statusLabels: Record<string, { label: string; color: string }> = { '0': { label: 'Đang sử dụng', color: 'green' }, '1': { label: 'Bảo trì', color: 'gold' }, '2': { label: 'Đóng', color: 'red' }, Active: { label: 'Đang sử dụng', color: 'green' }, Maintenance: { label: 'Bảo trì', color: 'gold' }, Closed: { label: 'Đóng', color: 'red' } }

async function fetchRooms() {
  return (await http.get<Room[]>('/api/rooms')).data
}

function RoomsPage() {
  const roomsQuery = useQuery({ queryKey: ['rooms'], queryFn: fetchRooms })

  return (
    <main className="app-content">
      <div className="toolbar">
        <div>
          <Typography.Title level={2}>Thông tin các phòng</Typography.Title>
          <Typography.Text className="muted">Tra cứu sức chứa, loại phòng và trạng thái sử dụng.</Typography.Text>
        </div>
        <Button icon={<ReloadOutlined />} loading={roomsQuery.isFetching} onClick={() => roomsQuery.refetch()}>Tải lại</Button>
      </div>
      {roomsQuery.isLoading ? <div className="rooms-loading"><Spin size="large" tip="Đang tải danh sách phòng..." /></div> : roomsQuery.isError ? <Alert showIcon type="error" message="Không thể tải danh sách phòng" description="Hãy kiểm tra backend Visual Studio đang chạy và chứng chỉ https://localhost:7229 đã được trình duyệt tin cậy." /> : (roomsQuery.data?.length ? (
        <Row gutter={[24, 24]}>
          {(roomsQuery.data ?? []).map((room) => {
            const status = statusLabels[String(room.status)] ?? { label: String(room.status), color: 'default' }
            return <Col xs={24} sm={12} lg={8} key={room.id}><Card className="room-grid-card" cover={room.imageUrl ? <img src={room.imageUrl} alt={`Phòng ${room.name}`} /> : <div className="room-empty-image"><TeamOutlined /></div>}>
              <Space direction="vertical" size={10} style={{ width: '100%' }}>
                <Typography.Title level={4} className="room-card-title">{room.name}</Typography.Title>
                <div className="room-card-meta">
                  <span><TeamOutlined /> Sức chứa: {room.capacity} người</span>
                  <span><EnvironmentOutlined /> {room.building ?? 'Đại học Thái Bình Dương'}</span>
                  <span>{roomTypeLabels[String(room.roomType)] ?? String(room.roomType)}</span>
                </div>
                <Tag color={status.color}>{status.label}</Tag>
                <Typography.Paragraph ellipsis={{ rows: 2 }}>{room.description ?? 'Chưa có mô tả phòng.'}</Typography.Paragraph>
              </Space>
            </Card></Col>
          })}
        </Row>
      ) : <Empty description="Chưa có phòng trong cơ sở dữ liệu" />)}
    </main>
  )
}

export default RoomsPage
