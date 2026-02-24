import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { Container } from 'react-bootstrap';
import HomeScreen from './components/Screens/HomeScreen';
import { Outlet } from 'react-router-dom';


function App() {
  return (
    <>
      <Header />

      <Container>
        <mian>
          <Outlet />
        </mian>

      </Container>

      <Footer /> </>
  );
}

export default App;
