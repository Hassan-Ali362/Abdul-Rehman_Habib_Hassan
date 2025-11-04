import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TextField, Button, MenuItem } from '@mui/material';
import API from '../utils/api';

export default function Register({ setUser }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'farmer', region: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/register', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/dashboard');
    } catch (error) {
      alert('Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <h2 className="text-4xl font-bold mb-6 text-center text-green">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <TextField fullWidth label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <TextField fullWidth label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <TextField select fullWidth label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <MenuItem value="farmer">Farmer</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="gov">Government Official</MenuItem>
          </TextField>
          <TextField fullWidth label="Region" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
          <Button type="submit" fullWidth variant="contained" size="large" sx={{ bgcolor: '#34D399', '&:hover': { bgcolor: '#10B981' }, borderRadius: '12px' }}>
            Register
          </Button>
        </form>
        <p className="text-center mt-4">Already have an account? <Link to="/login" className="text-green font-semibold">Login</Link></p>
      </div>
    </div>
  );
}
