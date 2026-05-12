import type { FC } from 'react'
import { Card, Descriptions, Space, Typography } from 'antd'
import { placeholderToken, tsModuleLocation } from './demoMetadata'

const App: FC = () => {
  const tsxLocation = $FL$

  return (
    <Card>
      <Space direction="vertical" size="large">
        <Typography.Title level={3}>vite-file-line-placeholder-plugin</Typography.Title>
        <Typography.Paragraph>
          在 <Typography.Text code>.ts</Typography.Text> /{' '}
          <Typography.Text code>.tsx</Typography.Text> 里写{' '}
          <Typography.Text code>{placeholderToken}</Typography.Text>。
        </Typography.Paragraph>
        <Descriptions
          bordered
          column={1}
          items={[
            {
              key: 'tsx',
              label: 'TSX',
              children: <Typography.Text code copyable>{tsxLocation}</Typography.Text>,
            },
            {
              key: 'ts',
              label: 'TS',
              children: <Typography.Text code copyable>{tsModuleLocation}</Typography.Text>,
            },
          ]}
        />
      </Space>
    </Card>
  )
}

export default App
