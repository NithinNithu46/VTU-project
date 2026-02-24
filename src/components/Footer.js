import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {

    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-dark text-white text-center py-3">
            <Container>

                <p>&copy; {currentYear} Visvesvaraya Technological University, Belagavi. All rights reserved.</p>

            </Container>
        </footer>
    );
}

export default Footer;