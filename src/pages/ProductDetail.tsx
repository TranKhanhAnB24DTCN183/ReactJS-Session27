import { useParams, useNavigate } from 'react-router-dom';
import { products } from './ProductList';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <h2>Sản phẩm không tồn tại.</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} style={{ width: '300px', marginBottom: '20px' }} />
      <p>
        <strong>Giá:</strong> {product.price.toLocaleString()} VNĐ
      </p>
      <p>{product.detail}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  );
}
