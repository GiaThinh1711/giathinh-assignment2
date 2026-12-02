function Header({ title, message }) {
  return (
    <header className="site-header">
      <h1>{title}</h1>
      <p>{message}</p>
    </header>
  );
}

export default Header;