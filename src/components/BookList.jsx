import { Component } from 'react'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import books from '../data/books.json'

class BookList extends Component {
  // nello stato salvo solo la scelta dell'utente
  state = { order: 'title' }

  // restituisce una copia ordinata: books non viene modificato
  sortBooks() {
    return books.toSorted((a, b) => {
      if (this.state.order === 'priceAsc') return a.price - b.price
      if (this.state.order === 'priceDesc') return b.price - a.price
      return a.title.localeCompare(b.title)
    })
  }

  render() {
    return (
      <Container>
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          <Button
            variant={this.state.order === 'title' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ order: 'title' })}
          >
            Titolo
          </Button>
          <Button
            variant={this.state.order === 'priceAsc' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ order: 'priceAsc' })}
          >
            Prezzo ascendente
          </Button>
          <Button
            variant={this.state.order === 'priceDesc' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ order: 'priceDesc' })}
          >
            Prezzo discendente
          </Button>
        </div>

        <Row className="g-3">
          {this.sortBooks().map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  alt={`Copertina di ${book.title}`}
                  // stessa altezza per tutte: cover riempie lo spazio ritagliando i bordi
                  style={{ height: 350, objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title>{book.title}</Card.Title>
                  <Card.Text>€ {book.price.toFixed(2)}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default BookList
