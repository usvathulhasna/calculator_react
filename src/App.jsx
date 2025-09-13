import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './componets/Card'
import { Container, Col, Row } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';
import Calculator from './componets/Calculator'
function App() {
  const [count, setCount] = useState(0)
return (
 <Container className="mt-4">
      {/* <Row>
        <Col md={6} >
          <Card 
            collegename="Ilahia college" 
            fullname="Nazrin Fathima" 
            year="2023" 
            course="Computer Science" 
          />
        </Col>

        <Col md={3}>
          <Card 
            collegename="Ilahia college" 
            fullname="Rose" 
            year="2024" 
            course="Civil" 
          />
        </Col>
      </Row>

      <Row className="mt-3">
        <Col md={6}>
          <Card
            collegename="FISAT" 
            fullname="RUPA" 
            year="2025" 
            course="AI" 
          />
        </Col>

        <Col md={3}>
          <Card
            collegename="FISAT" 
            fullname="RUPA" 
            year="2025" 
            course="AI" 
          />
        </Col>
      </Row> */}
      <Calculator/>
    </Container>

  )
}

export default App