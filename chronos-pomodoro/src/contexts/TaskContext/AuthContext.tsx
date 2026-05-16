import { createContext } from "react";


export type AuthContextValue = {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

// Força o TypeScript a entender que o objeto inicial segue a assinatura correta
export const AuthContext = createContext<AuthContextValue>({} as AuthContextValue);