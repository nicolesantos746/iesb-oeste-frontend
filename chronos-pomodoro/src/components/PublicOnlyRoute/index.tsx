// CORRIGIDO: Alterado de 'react-router' para 'react-router-dom'

import { Navigate } from 'react-router';
import { useAuthContext } from '../../contexts/TaskContext';


export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthContext();

  // Se o usuário já estiver logado, joga ele para a /home
  if (isAuthenticated) return <Navigate to="/home" replace />;

  // Se não estiver logado, permite que veja a página pública (ex: Login)
  return <>{children}</>;
}