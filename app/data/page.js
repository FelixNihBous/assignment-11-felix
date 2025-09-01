import React from 'react';
import { Table } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
  },
];

const dataSource = [
  {
    key: '1',
    name: 'Lionel Liauw',
    class: '11 RPL',
    score: 95,
  },
  {
    key: '2',
    name: 'Liauw Lionel',
    class: '11 RPL',
    score: 88,
  },
  {
    key: '3',
    name: 'Christvin',
    class: '11 RPL',
    score: 76,
  },
  {
    key: '4',
    name: 'Stevanus',
    class: '11 RPL',
    score: 92,
  },
  {
    key: '5',
    name: 'Felix',
    class: '11 RPL',
    score: 85,
  },
];

const page = () => {
  return (
    <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Score Summary</h1>
      <Table columns={columns} dataSource={dataSource} pagination={false} />
    </div>
  );
};

export default page;
