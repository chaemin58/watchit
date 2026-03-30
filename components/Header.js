import styles from './Header.module.css';
import Link from 'next/link';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/">홈</Link>
      <Link href="/settings">설정</Link>
    </header>
  );
}
