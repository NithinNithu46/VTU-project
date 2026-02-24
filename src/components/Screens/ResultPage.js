import React, { useState, useEffect } from 'react';
import { Row, Col, Form } from 'react-bootstrap';
import TableData from './TableData';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ResultPage = () => {

    const [studentDetails, setStudentDetails] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        axios.get("http://localhost:3001/studentInfo")
            .then((response) => {
                response.data.map((data) => {
                    if (data.registerId === id) {
                        setStudentDetails(data);
                    }
                });
            });
    }, [id])
    console.log("state", studentDetails)



    return (
        <>
            <Row className='justify-content-md-center mt-5'>
                <Col sm={12} md={6}>
                    <h4>Visveshvarya Technological University, Belagavi</h4>
                    <h6 style={{ marginLeft: '4rem', fontSize: '15px' }}>VII - semester B.E Examination Result, Nov/Dec-2025</h6>
                </Col>
            </Row>
            <br /><br />

            <Row>
                <Col sm={12} md={6}>
                    <Form.Group>
                        <Form.Label>Student Name : </Form.Label>
                        <Form.Label style={{ marginLeft: '4.8rem' }}>{studentDetails?.studentName}</Form.Label>
                        <br />

                        <Form.Label>Father's/Mother's Name : </Form.Label>
                        <Form.Label style={{ marginLeft: '1rem' }}>{studentDetails?.FatherName}</Form.Label>
                        <br />

                        <Form.Label>College Name : </Form.Label>
                        <Form.Label style={{ marginLeft: '4.8rem' }}>{studentDetails?.collegeName}</Form.Label>


                    </Form.Group>
                </Col>

                <Col sm={12} md={6}>

                    <Form.Group>
                        <Form.Label style={{ float: 'right' }}>RegisterNo : {studentDetails?.registerId}</Form.Label>
                    </Form.Group>
                </Col>
            </Row >

            <Row>
                <TableData studentId={studentDetails?.registerId} />
            </Row>
        </>
    )
}
export default ResultPage;