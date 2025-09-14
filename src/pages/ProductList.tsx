import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  detail: string;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Laptop Dell XPS 13',
    price: 25000000,
    description: 'Laptop mỏng nhẹ, hiệu năng cao.',
    detail: 'Dell XPS 13 với màn hình 13.3 inch, chip Intel Core i7 thế hệ 12...',
    image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg'
  },
  {
    id: 2,
    name: 'iPhone 14 Pro',
    price: 30000000,
    description: 'Smartphone cao cấp mới nhất của Apple.',
    detail: 'iPhone 14 Pro trang bị chip A16 Bionic, màn hình Super Retina XDR...',
    image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg'
  },
  {
    id: 3,
    name: 'Samsung Galaxy S23',
    price: 24000000,
    description: 'Flagship mới nhất của Samsung.',
    detail: 'Samsung Galaxy S23 với màn hình Dynamic AMOLED 2X...',
    image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg'
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5',
    price: 9000000,
    description: 'Tai nghe chống ồn hàng đầu.',
    detail: 'Tai nghe Sony WH-1000XM5 với công nghệ chống ồn tiên tiến...',
    image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg'
  },
  {
    id: 5,
    name: 'Apple Watch Series 8',
    price: 12000000,
    description: 'Đồng hồ thông minh đa tính năng.',
    detail: 'Apple Watch Series 8 có màn hình Always-On Retina...',
    image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg'
  }
];

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [keyword, setKeyword] = useState(initialSearch);

  const handleSearch = () => {
    if (keyword) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Danh sách sản phẩm</h1>

      <div style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="Nhập từ khóa..." value={keyword} onChange={e => setKeyword(e.target.value)} style={{ padding: '5px', marginRight: '10px' }} />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map(p => (
          <li
            key={p.id}
            style={{
              marginBottom: '20px',
              border: '1px solid #ddd',
              padding: '10px'
            }}
          >
            <h2>{p.name}</h2>
            <p>Giá: {p.price.toLocaleString()} VNĐ</p>
            <p>{p.description}</p>
            <Link to={`/products/${p.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { products };
