import { Button, Card, Flex, Space, Typography } from 'antd'
import useCounterStore from '@/store/useCounterStore'

const { Title, Text } = Typography

const SampleCounterDashboard = () => {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="flex min-h-screen items-center justify-center bg-(--ant-color-bg-layout)">
      <Card
        className="w-full max-w-md shadow-sm border-(--ant-color-border-secondary)"
        bodyStyle={{ padding: 24 }}
      >
        <Space direction="vertical" size={16} className="w-full">
          <Title level={3} style={{ margin: 0 }}>
            示例计数面板
          </Title>

          <Text type="secondary">
            这是一个「可以直接复制修改」的模板功能示例，包含：
            状态管理、组件拆分和基础样式。复制这个组件即可快速搭一个业务模块。
          </Text>

          <Card
            size="small"
            className="bg-(--ant-color-fill-tertiary) border-(--ant-color-border-secondary)"
          >
            <Flex align="center" justify="space-between">
              <Text>当前计数</Text>
              <Title level={2} style={{ margin: 0 }}>
                {count}
              </Title>
            </Flex>
          </Card>

          <Flex gap={8} justify="space-between">
            <Space>
              <Button onClick={decrement}>-1</Button>
              <Button type="primary" onClick={increment}>
                +1
              </Button>
            </Space>
            <Button type="link" onClick={reset}>
              重置
            </Button>
          </Flex>

          <Card size="small" bordered={false} className="bg-(--ant-color-fill-quaternary)">
            <Text type="secondary">
              使用说明：将这个组件复制一份，替换名称、文案和状态字段，就可以快速创建一个新的业务面板。
            </Text>
          </Card>
        </Space>
      </Card>
    </div>
  )
}

export default SampleCounterDashboard

