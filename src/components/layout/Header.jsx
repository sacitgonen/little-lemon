import { Link } from 'react-router-dom';
import Logo from './Logo';
import Nav from './Nav';

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="Little Lemon – go to home page">
          <Logo />
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
