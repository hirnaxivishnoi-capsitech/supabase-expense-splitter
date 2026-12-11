import { useNavigate } from 'react-router-dom';
import Login from './Login';

export default function SignUp() {
  const navigate = useNavigate();

  return (
    <Login
      mode="signup"
      onAuthSuccess={() => navigate('/dashboard', { replace: true })}
    />
  );
}
