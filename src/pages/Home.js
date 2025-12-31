import React from 'react';
import {
  Navbar,
  Nav,
  Container,
  Button,
  Card,
  Form,
  Accordion,
  Carousel,
  Image
} from 'react-bootstrap';

function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>React Bootstrap</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link>Home</Nav.Link>
            <Nav.Link>About</Nav.Link>
            <Nav.Link>Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">

        {/* Carousel */}
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://via.placeholder.com/900x300"
              alt="Slide 1"
            />
            <Carousel.Caption>
              <h3>Welcome</h3>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://via.placeholder.com/900x300"
              alt="Slide 2"
            />
            <Carousel.Caption>
              <h3>React Bootstrap UI</h3>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        {/* Card */}
        <Card className="mt-4" style={{ width: '18rem' }}>
          <Card.Img variant="top" src="https://via.placeholder.com/150" />
          <Card.Body>
            <Card.Title>Bootstrap Card</Card.Title>
            <Card.Text>
              Simple card component using React Bootstrap.
            </Card.Text>
            <Button variant="primary">Click Me</Button>
          </Card.Body>
        </Card>

        {/* Image */}
        <h4 className="mt-4">Profile Image</h4>
        <Image src="https://via.placeholder.com/150" roundedCircle />

        {/* Form */}
        <h4 className="mt-4">Login Form</h4>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter email" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>

          <Button variant="success">Submit</Button>
        </Form>

        {/* Accordion */}
        <h4 className="mt-4">FAQ</h4>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>What is React Bootstrap?</Accordion.Header>
            <Accordion.Body>
              It is a React version of Bootstrap components.
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>Why use it?</Accordion.Header>
            <Accordion.Body>
              Faster UI development with clean components.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

      </Container>
    </>
  );
}

export default Home;
