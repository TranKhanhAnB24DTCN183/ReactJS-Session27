import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>404</h1>
      <p>Trang bạn tìm không tồn tại.</p>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => navigate('/')}>🏠 Về trang chủ</button>
        <button onClick={() => navigate(-1)} style={{ marginLeft: '10px' }}>
          🔙 Quay lại
        </button>
      </div>
    </div>
  );
}
