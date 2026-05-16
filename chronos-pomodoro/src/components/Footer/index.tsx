import styles from './styles.module.css';
import { RouterLink } from '../RouterLink';

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Adicionado texto para o link não ficar invisível */}
      <RouterLink href='/about-pomodoro/'>
        Sobre o Pomodoro
      </RouterLink>

      <RouterLink href='/'>
        Chronos Pomodoro &copy; {new Date().getFullYear()} 
      </RouterLink>
    </footer>
  );
}