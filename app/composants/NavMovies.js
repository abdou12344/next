'use client'

import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
const NavMovies=()=>{
    return(
              <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">JijiFlix</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} href='/'>Home</Nav.Link>
           <Nav.Link as={Link}  href='/movies' >Movies</Nav.Link>
            <Nav.Link as={Link}  href='/movies/drame'>Drame</Nav.Link>
         <Nav.Link as={Link}    href='/movies/comedie'>Comedie</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    )
}
export default NavMovies