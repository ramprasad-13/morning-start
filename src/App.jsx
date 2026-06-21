import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SharedLayout from './components/SharedLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ChildSponsorship from './pages/ChildSponsorship';

function App() {
  return (
    <Router>
      <SharedLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/child-sponsorship" element={<ChildSponsorship />} />
        </Routes>
      </SharedLayout>
    </Router>
  );
}

export default App;