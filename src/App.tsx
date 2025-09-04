import {
  Avatar,
  Breadcrumb,
  Button,
  Layout,
  Menu,
  Table,
  theme,
  type TableProps,
} from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import React, { useState } from 'react';

import Search from 'antd/es/transfer/search';

const { Header, Sider, Content } = Layout;

interface DataType {
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  address: string;
  phone: string;
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Họ tên',
    dataIndex: 'fullName',
    key: 'name',
  },
  {
    title: 'Ngày sinh',
    dataIndex: 'dob',
    key: 'age',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'address',
  },
  {
    title: 'Địa chỉ',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Số điện thoại',
    dataIndex: 'phone',
    key: 'address',
  },
  {
    title: 'Hành động',
    key: 'action',
    render: () => (
      <>
        <Button type="dashed">Sửa</Button>
        <Button color="danger" variant="solid">
          Xóa
        </Button>
      </>
    ),
  },
];

const data: DataType[] = [
  {
    fullName: 'Nguyễn Văn A',
    dob: '18-09-1111',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser'],
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
];

const rowSelection: TableProps<DataType>['rowSelection'] = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
  },
  getCheckboxProps: (record: DataType) => ({
    disabled: record.name === 'Disabled User', // Column configuration not to be checked
    name: record.name,
  }),
};

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout className="h-screen">
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <UserOutlined />,
              label: 'Tổng quan',
            },
            {
              key: '2',
              icon: <VideoCameraOutlined />,
              label: 'Quản lý tiền lương',
            },
            {
              key: '3',
              icon: <UploadOutlined />,
              label: 'Quản lý nhân sự',
            },
            {
              key: '4',
              icon: <UploadOutlined />,
              label: 'Quản lý đào tạo',
            },
            {
              key: '5',
              icon: <UploadOutlined />,
              label: 'Quản lý tài liệu',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div className="flex gap-[10px]">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
              }}
            />
            <div>
              <Search placeholder="input search text" />
            </div>
          </div>
          <Avatar icon={<UserOutlined />} className="!mr-[20px]" />
        </Header>

        <Content style={{ padding: '0 48px' }}>
          <Breadcrumb
            style={{ margin: '16px 0' }}
            items={[
              { title: 'Quản lý nhân sự' },
              { title: 'Quản lý nhân viên' },
              { title: 'Danh sách nhân viên' },
            ]}
          />
          <div
            style={{
              padding: 24,
              minHeight: 380,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <div className="flex justify-between">
              <h3 className="text-[25px] font-bold">Nhân viên</h3>
              <Button type="primary">Thêm nhân viên</Button>
            </div>
            <div className="flex justify-end">
              <Search placeholder="input search text" />
            </div>
            <div>
              <Table<DataType>
                rowSelection={{ type: 'checkbox', ...rowSelection }}
                columns={columns}
                dataSource={data}
              />
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
