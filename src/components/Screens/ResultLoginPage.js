import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Row, Col, Form, label, input, Button, Alert } from 'react-bootstrap';
import axios from 'axios';


const ResultLoginPage = () => {
    const [registerInput, setRegisterInput] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()

    const submitHandler = (e) => {
        e.preventDefault()
        if (registerInput === '') {
            setError('Please enter a valid register number')
        } else {
            axios.get('http://localhost:3001/studentInfo')
                .then((response) => {
                    console.log("res", response.data)
                    response.data.map((data, index) => {
                        if (data.registerId === registerInput) {
                            navigate(`/resultpage/${registerInput}`)
                        } else {
                            setError('Invalid Register id')
                        }
                    })
                })

        }
    }
    return (
        <>
            <Link to="/" className='btn btn-dark' style={{ marginTop: '1rem' }}>Go Back</Link>

            <Row className='text-center'>

                <Col>
                    <h3>Check Your Results Here.....</h3>

                </Col>
            </Row>
            <br />

            <Row>
                <Col></Col>

                <Col style={{ marginLeft: '-21rem' }}>
                    <Form onSubmit={(e) => submitHandler(e)}>
                        <Form.Label>Enter Your Register No : </Form.Label>
                        <Form.Control type='text'
                            placeholder='Enter your register no'
                            style={{ width: '70%' }}
                            value={registerInput}
                            onChange={(e) => setRegisterInput(e.target.value)}
                        />



                        <Button type='submit' style={{ marginTop: '1rem' }}> Submit </Button>
                    </Form>

                </Col>
            </Row>

            <Row className='justify-content-center my-4'>
                {error ? <Alert variant="danger">{error}</Alert> : ''}
            </Row>

        </>

    )
}

export default ResultLoginPage;