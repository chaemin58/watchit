import SearchForm from './components/SearchForm';

export default function MovieListLayout({ children }) {
  return (
    <div>
      <SearchForm />
      <div style={{ marginTop: '16px' }}>{children}</div>
    </div>
  );
}
