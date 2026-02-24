import React from 'react';
import { Navbar, Nav, NavDropdown, Container, Image } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header>
            <Navbar className="navbar-style" expand="lg">
                <Container>
                    <LinkContainer to="/">
                        <Navbar.Brand href="/">

                            <Image className="logo-img-style" src='PICS/vtulogo.jpeg' alt="VTU Logo" roundedCircle />
                            <h6 className='logo-text-style'>Visvesvaraya Technological University, Belagavi</h6>
                        </Navbar.Brand>
                    </LinkContainer>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav"></Navbar.Collapse>
                    <Nav className="ml-auto">

                        <LinkContainer to="/"><Nav.Link href="#home">Home</Nav.Link></LinkContainer>

                        <LinkContainer to="/about"><Nav.Link href="#link">About us</Nav.Link></LinkContainer>

                        <NavDropdown title="Academic" id="basic-nav-dropdown">

                            <LinkContainer to='admission'><NavDropdown.Item href="#admission">Admission</NavDropdown.Item></LinkContainer>

                            <NavDropdown.Item href="#">Circulars & Notifications</NavDropdown.Item>

                            <NavDropdown.Item href="#">Certificate Issued</NavDropdown.Item>
                        </NavDropdown>

                        <NavDropdown title="Examination" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#">Examination Guidelines</NavDropdown.Item>
                            <NavDropdown.Item href="#">Examination Application</NavDropdown.Item>

                            <LinkContainer to="/results/loginpage">
                                <NavDropdown.Item href="#">Results</NavDropdown.Item>
                            </LinkContainer>

                        </NavDropdown>

                        <NavDropdown title="VTU Department" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#">Civil Engineering</NavDropdown.Item>
                            <NavDropdown.Item href="#">Computer Science</NavDropdown.Item>
                            <NavDropdown.Item href="#">Electronics & Communication</NavDropdown.Item>
                        </NavDropdown>

                        <NavDropdown title="Staff Login" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#">Login as Admin</NavDropdown.Item>
                            <NavDropdown.Item href="#">Login as Faculty</NavDropdown.Item>
                            <NavDropdown.Item href="#">Login as Staff</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>
        </header>
    );
}

export default Header