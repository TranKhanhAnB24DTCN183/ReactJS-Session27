import { Link } from 'react-router-dom';

type Task = {
  id: number;
  title: string;
  description: string;
  detail: string;
};

const tasks: Task[] = [
  {
    id: 1,
    title: 'Làm báo cáo tuần',
    description: 'Chuẩn bị báo cáo tiến độ công việc tuần này.',
    detail: 'Báo cáo tuần cần tổng hợp tiến độ công việc của nhóm, các vấn đề gặp phải và kế hoạch cho tuần tới.'
  },
  {
    id: 2,
    title: 'Học React Router',
    description: 'Ôn tập và thực hành các kiến thức về React Router.',
    detail: 'Tìm hiểu cách sử dụng Routes, Route, Link, useParams và useNavigate trong React Router v6.'
  },
  {
    id: 3,
    title: 'Dọn dẹp nhà cửa',
    description: 'Dọn dẹp phòng khách và bếp.',
    detail: 'Cuối tuần này cần dọn dẹp toàn bộ phòng khách và bếp, hút bụi, lau sàn, và sắp xếp lại đồ đạc.'
  }
];

export default function TaskList() {
  return (
    <div>
      <h1>Danh sách công việc</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li
            key={task.id}
            style={{
              border: '1px solid #ddd',
              padding: '10px',
              marginBottom: '10px'
            }}
          >
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { tasks };
