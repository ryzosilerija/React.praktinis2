import { useContext, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { registerUser } from '../api/authApi';
import FormField from '../components/FormField';
import { normalizeEmail, validateRegister } from '../utils/validation';

const initialForm = { name: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  const { isAuthenticated, isLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }


  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitError('');

    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await registerUser({
        name: form.name.trim(),
        email: normalizeEmail(form.email),
        password: form.password,
      });
      // Success is only reported after the server confirmed the new record.
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (err) {
      if (err.field) setErrors((prev) => ({ ...prev, [err.field]: err.message }));
      else setSubmitError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-card">
      <h1>Registracija</h1>

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="name"
          label="Vardas"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          autoComplete="name"
        />
        <FormField
          id="email"
          label="El. paštas"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <FormField
          id="password"
          label="Slaptažodis (bent 6 simboliai)"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <FormField
          id="confirmPassword"
          label="Pakartokite slaptažodį"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        {submitError && (
          <div className="alert alert-error" role="alert">
            {submitError}
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? 'Registruojama...' : 'Registruotis'}
        </button>
      </form>

      <p className="auth-switch">
        Jau turite paskyrą? <Link to="/login">Prisijunkite</Link>
      </p>
    </section>
  );
}
