import { useQuery } from '@tanstack/react-query'
import { Alert, Button, Card, Empty, Table, Tag, Typography } from 'antd'
import { http } from '../../api/http'
import type { Booking } from '../../types/booking'

const bookingStatuses: Record<string, { label: string; color: string }> = {
  '0': { label: 'Cho duyet', color: 'gold' },
  '1': { label: 'Da duyet', color: 'green' },
  '2': { label: 'Tu choi', color: 'red' },
  '-1': { label: 'Da huy', color: 'default' },
  Pending: { label: 'Cho duyet', color: 'gold' },
  Approved: { label: 'Da duyet', color: 'green' },
  Rejected: { label: 'Tu choi', color: 'red' },
  Cancelled: { label: 'Da huy', color: 'default' },
}

async function fetchMyBookings() {
  return (await http.get<Booking[]>('/api/bookings/mine')).data
}

function BookingHistoryPage() {
  const bookingsQuery = useQuery({ queryKey: ['my-bookings'], queryFn: fetchMyBookings })

  return (
    <main className="app-content">
      <div className="page-heading">
        <Typography.Title level={2}>Lich su dat phong</Typography.Title>
        <Typography.Text type="secondary">Theo doi cac yeu cau dat phong cua ban va trang thai xu ly.</Typography.Text>
      </div>

      <Card className="page-card">
        {bookingsQuery.isError && (
          <Alert
            type="error"
            showIcon
            message="Khong tai duoc lich su dat phong"
            description="Hay kiem tra backend dang chay, sau do thu tai lai. Neu vua dang nhap lai, hay dang xuat va dang nhap lai."
            action={<Button size="small" onClick={() => bookingsQuery.refetch()}>Tai lai</Button>}
            className="form-alert"
          />
        )}
        <Table<Booking>
          rowKey="id"
          loading={bookingsQuery.isLoading}
          dataSource={bookingsQuery.data ?? []}
          locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Chua co yeu cau dat phong" /> }}
          columns={[
            { title: 'Phong', dataIndex: 'roomName' },
            {
              title: 'Bat dau',
              dataIndex: 'startTime',
              render: (value: string) => new Date(value).toLocaleString('vi-VN'),
            },
            {
              title: 'Ket thuc',
              dataIndex: 'endTime',
              render: (value: string) => new Date(value).toLocaleString('vi-VN'),
            },
            { title: 'Muc dich', dataIndex: 'purpose', render: (value?: string) => value || '-' },
            {
              title: 'Trang thai',
              dataIndex: 'status',
              render: (status: Booking['status']) => {
                const item = bookingStatuses[String(status)] ?? { label: String(status), color: 'default' }
                return <Tag color={item.color}>{item.label}</Tag>
              },
            },
          ]}
        />
      </Card>
    </main>
  )
}

export default BookingHistoryPage
