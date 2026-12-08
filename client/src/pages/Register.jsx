import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI';
import { CheckSquare, Eye, EyeOff } from 'lucide-react';

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Member'
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const canSubmit = Boolean(
    formData.name.trim() &&
    isValidEmail(formData.email) &&
    formData.password.length >= 6 &&
    formData.role
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required';
    } else if (!form.elements.email.validity.valid) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      await register(formData);
      navigate('/');
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl text-white shadow-xl shadow-primary-200 mb-6">
            <CheckSquare size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create Account</h1>
          <p className="text-slate-500 mt-2 font-medium">Join your team today</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`w-full px-4 py-2.5 bg-white border rounded-xl outline-none transition-all duration-200 ${
                  errors.name
                    ? 'border-red-300 focus:ring-2 focus:ring-red-100'
                    : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
                }`}
                required
              />
              {errors.name && (
                <p id="name-error" role="alert" className="text-xs font-medium text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full px-4 py-2.5 bg-white border rounded-xl outline-none transition-all duration-200 ${
                  errors.email
                    ? 'border-red-300 focus:ring-2 focus:ring-red-100'
                    : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
                }`}
                required
              />
              {errors.email && (
                <p id="email-error" role="alert" className="text-xs font-medium text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  className={`w-full px-4 py-2.5 pr-12 bg-white border rounded-xl outline-none transition-all duration-200 ${
                    errors.password
                      ? 'border-red-300 focus:ring-2 focus:ring-red-100'
                      : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
                  }`}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" role="alert" className="text-xs font-medium text-red-500">
                  {errors.password}
                </p>
              )}
            </div>
            
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('role', 'Member')}
                  className={`py-2.5 rounded-xl border-2 transition-all font-semibold ${
                    formData.role === 'Member' 
                    ? 'border-primary-600 bg-primary-50 text-primary-700' 
                    : 'border-slate-100 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Member
                </button>
                <button
                  type="button"
                  onClick={() => updateField('role', 'Admin')}
                  className={`py-2.5 rounded-xl border-2 transition-all font-semibold ${
                    formData.role === 'Admin' 
                    ? 'border-primary-600 bg-primary-50 text-primary-700' 
                    : 'border-slate-100 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full !mt-8" disabled={loading || !canSubmit}>
              {loading ? 'Creating Account...' : 'Get Started'}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-bold">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
