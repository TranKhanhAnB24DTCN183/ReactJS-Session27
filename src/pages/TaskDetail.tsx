import { useParams, useNavigate } from 'react-router-dom';
import { tasks } from './TaskList';

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return <h2>Công việc không tồn tại.</h2>;
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p>
        <strong>Mô tả chi tiết:</strong> {task.detail}
      </p>
      <button style={{ marginTop: '20px', padding: '5px 10px' }} onClick={() => navigate(-1)}>
        Quay lại
      </button>
    </div>
  );
}
