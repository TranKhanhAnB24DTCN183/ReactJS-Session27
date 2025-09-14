import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || !confirm) {
      setError('Không được để trống!');
      return;
    }
    if (password !== confirm) {
      setError('Mật khẩu nhập lại không khớp!');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.find((u: any) => u.email === email)) {
      setError('Email đã tồn tại!');
      return;
    }

    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Đăng ký thành công!');
    navigate('/login');
  };

  return (
    <div style={{ width: '300px', margin: '50px auto' }}>
      <h2>Register</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleRegister}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ display: 'block', marginBottom: '10px', width: '100%' }} />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={e => setPassword(e.target.value)} style={{ display: 'block', marginBottom: '10px', width: '100%' }} />
        <input type="password" placeholder="Nhập lại mật khẩu" value={confirm} onChange={e => setConfirm(e.target.value)} style={{ display: 'block', marginBottom: '10px', width: '100%' }} />
        <button type="submit" style={{ width: '100%' }}>
          Register
        </button>
      </form>
      <p>
        Đã có tài khoản? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}
