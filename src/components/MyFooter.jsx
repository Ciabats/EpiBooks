import { Container } from 'react-bootstrap'

const MyFooter = () => (
  <footer className="bg-dark text-light text-center py-3 mt-5">
    <Container>
      {/* l'anno viene calcolato da JavaScript */}
      <small>&copy; {new Date().getFullYear()} EpiBooks</small>
    </Container>
  </footer>
)

export default MyFooter
