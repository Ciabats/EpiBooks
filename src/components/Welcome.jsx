import { Container } from 'react-bootstrap'

// sezione di benvenuto, anche questa statica
const Welcome = () => (
  <Container className="text-center my-5">
    <h1>Benvenuti in EpiBooks</h1>
    <p className="lead">Il tuo negozio di libri online</p>
  </Container>
)

export default Welcome
