import React from 'react';
import { Carousel, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomeScreen = () => {
    return (
        <>

            <div>
                <marquee>VTU Results 2024 out -
                    Check your results on the official VTU website!!!!!
                    <Link to="/results/loginpage" target="_blank">Click here.....</Link> Best of Luck!!!!</marquee>
            </div>

            <div>
                <Carousel>
                    <Carousel.Item>
                        <img height="550px"
                            className="d-block w-100"
                            src="PICS/Vtulogo3.png"
                            alt="First slide"
                        />
                    </Carousel.Item>

                    <Carousel.Item>
                        <img height="550px"
                            className="d-block w-100"
                            src="PICS/Vtulogo2.png"
                            alt="Second slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img height="550px"
                            className="d-block w-100"
                            src="PICS/Vtulogo1.jpeg"
                            alt="Third slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img height="550px"
                            className="d-block w-100"
                            src="PICS/Vtulogo4.jpeg"
                            alt="Fourth slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img height="550px"
                            className="d-block w-100"
                            src="PICS/Vtulogo5.jpeg"
                            alt="Fifth slide"
                        />
                    </Carousel.Item>
                </Carousel>
            </div>
            <br />
            <div>
                <Row>
                    <Col>
                        <h3><Link href="#">Vision</Link>
                        </h3>
                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters
                            research, and creates professionals to lead global transformations.To be a world-class
                            technological university that nurtures innovation, fosters research, and creates professionals
                            to lead global transformations.
                        </p>

                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters research,
                            and creates professionals to lead global transformations.To be a world-class technological
                            university that nurtures innovation, fosters research, and creates professionals to lead global
                            transformations.</p>

                        <Link to='/about' className='btn btn-warning'> Read More </Link>
                    </Col>

                    <Col>
                        <h3><Link to='/about'>Mission </Link>
                        </h3>
                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters
                            research, and creates professionals to lead global transformations.To be a world-class
                            technological university that nurtures innovation, fosters research, and creates professionals
                            to lead global transformations.
                        </p>

                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters research,
                            and creates professionals to lead global transformations.To be a world-class technological
                            university that nurtures innovation, fosters research, and creates professionals to lead global
                            transformations.</p>

                        <Link to='/about' className='btn btn-warning'> Read More </Link>
                    </Col>

                    <Col>
                        <h3><Link to='/about'>Mandatory</Link>
                        </h3>
                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters
                            research, and creates professionals to lead global transformations.To be a world-class
                            technological university that nurtures innovation, fosters research, and creates professionals
                            to lead global transformations.
                        </p>

                        <p class='p-style'>To be a world-class technological university that nurtures innovation, fosters research,
                            and creates professionals to lead global transformations.To be a world-class technological
                            university that nurtures innovation, fosters research, and creates professionals to lead global
                            transformations.</p>

                        <Link to='/about' className='btn btn-warning'> Read More </Link>
                    </Col>
                </Row>


            </div>

        </>
    )

}
export default HomeScreen;