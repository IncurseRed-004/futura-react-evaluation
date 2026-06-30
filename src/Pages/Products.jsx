import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";


function Products({ products, search  }) {

const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes((search || "").toLowerCase())
);
    return (
        <div>
            <Container className="mt-5">

                <h2 className="text-center mb-4">Our Products</h2>

                <Row>
                    {filteredProducts?.map((product) => (

                        <Col
                            lg={4}
                            md={6}
                            sm={12}
                            className="mb-4"
                            key={product.id} //uniqe characteristioc of the product in the array
                        >
                            <Card className='shadow h-100 border-0'>
                                <Card.Img
                                    variant="top"
                                    src={product.thumbnail}
                                    height="250px"
                                    style={{
                                        objectFit: "cover"
                                    }}
                                />

                                <Card.Body >
                                    <Card.Title>
                                        {product.title}
                                    </Card.Title>

                                    <h5>
                                        ${product.price}
                                    </h5>
                                </Card.Body>


                                {/* here we pass the id and link the product details */}
                                <Link to={`/product/${product.id}`}>

                                    <div  >
                                        <Button
                                            variant="dark"
                                            className="mt-auto w-100 py-2"
                                        >
                                            View Details
                                        </Button>
                                    </div>
                                </Link>


                            </Card>




                        </Col>
                    )

                    )}
                </Row>


            </Container>
        </div>
    )
}
export default Products;