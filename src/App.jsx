import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import Main from './components/layout/Main';
import ScrollToTop from './components/layout/ScrollToTop';

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollToTop />
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
