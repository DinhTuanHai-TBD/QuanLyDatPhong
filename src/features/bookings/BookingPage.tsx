import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Button, Card, DatePicker, Form, Input, Select, Typography, message } from 'antd'
import type { Dayjs } from 'dayjs'
import { http } from '../../api/http'
import type { Booking, CreateBookingPayload } from '../../types/booking'
import type { Room } from '../../types/room'

interface BookingFormValues {
  roomId: number
  timeRange: [Dayjs, Dayjs]
  purpose?: string
}

async function fetchRooms() {
  return (await http.get<Room[]>('/api/rooms')).data
}

function BookingPage() {
  const [form] = Form.useForm<BookingFormValues>()
  const queryClient = useQueryClient()
  const roomsQuery = useQuery({ queryKey: ['rooms'], queryFn: fetchRooms })

  const createMutation = useMutation({
    mutationFn: (payload: CreateBookingPayload) => http.post<Booking>('/api/bookings', payload),
    onSuccess: () => {
      message.success('Da gui yeu cau dat phong')
      form.resetFields()
      queryClient.invalidateQueries({ queryKey: ['my-bookings'] })
    },
  })

  const submit = (values: BookingFormValues) => {
    createMutation.mutate({
      roomId: values.roomId,
      startTime: values.timeRange[0].toISOString(),
      endTime: values.timeRange[1].toISOString(),
      purpose: values.purpose,
    })
  }

  return (
    <main className="app-content">
      <div className="page-heading">
        <Typography.Title level={2}>Dat phong</Typography.Title>
        <Typography.Text type="secondary">Chon phong va khoang thoi gian phu hop voi nhu cau cua ban.</Typography.Text>
      </div>

      <Card className="form-panel">
        <Form form={form} layout="vertical" onFinish={submit}>
          <Form.Item label="Phong" name="roomId" rules={[{ required: true, message: 'Hay chon phong' }]}>
            <Select
              loading={roomsQuery.isLoading}
              placeholder="Chon phong can dat"
              options={(roomsQuery.data ?? []).map((room) => ({
                value: room.id,
                label: `${room.name} - ${room.building ?? 'TBD'} (${room.capacity} cho)`,
              }))}
            />
          </Form.Item>
          <Form.Item label="Thoi gian" name="timeRange" rules={[{ required: true, message: 'Hay chon thoi gian' }]}>
            <DatePicker.RangePicker showTime className="date-range" format="DD/MM/YYYY HH:mm" />
          </Form.Item>
          <Form.Item label="Muc dich su dung" name="purpose">
            <Input.TextArea rows={4} maxLength={1000} placeholder="Vi du: hoc nhom, hop cau lac bo..." />
          </Form.Item>
          {createMutation.isError && (
            <Alert
              type="error"
              showIcon
              message="Khong the gui yeu cau"
              description="Phong co the da duoc dat trong khoang thoi gian nay. Hay kiem tra lai va thu lai."
              className="form-alert"
            />
          )}
          <Button type="primary" htmlType="submit" loading={createMutation.isPending}>
            Gui yeu cau
          </Button>
        </Form>
      </Card>
    </main>
  )
}

export default BookingPage
