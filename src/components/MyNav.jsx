import { Container, Nav, Navbar } from 'react-bootstrap'

// componente statico: mostra sempre le stesse cose
const MyNav = () => (
  <Navbar expand="lg" bg="dark" data-bs-theme="dark">
    <Container>
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="menu" />
      <Navbar.Collapse id="menu">
        <Nav>
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">Chi siamo</Nav.Link>
          <Nav.Link href="#">Catalogo</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNav
