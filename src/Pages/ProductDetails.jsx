import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { useDispatch} from "react-redux";
import { addCartItem } from "../Redux/productSlice";
import { toast } from "react-toastify";


function ProductDetails({ products }) {

    const dispatch = useDispatch();
    const { id } = useParams()

    const singleProduct = products.find(
        (product) => product.id === Number(id)
    )

    const handleAddToCart = () => {
        if (!singleProduct) return;

        dispatch(addCartItem(singleProduct));
        toast.success(`${singleProduct.title} added to cart!`);
    }


    return (
        <div>
            <Container>
                <Card className="border-0">
                    {singleProduct ? (
                        <Row>
                            <Col md={5}>
                                <Card.Img
                                    src={singleProduct?.thumbnail ?? null}
                                    style={{
                                        height: "450px",
                                        objectFit: "contain"
                                    }}
                                />
                            </Col>


                            <Col md={7}>
                                <Card.Body>
                                    <h2>{singleProduct?.title ?? ""}</h2>

                                    <p>
                                        {singleProduct?.description ?? ""}
                                    </p>

                                    <p><strong>Brand:</strong> {singleProduct.brand}</p>

                                    <p><strong>Category:</strong> {singleProduct.category}</p>

                                    <p><strong>Rating:</strong> ⭐ {singleProduct.rating}</p>

                                    <p><strong>Stock:</strong> {singleProduct.stock}</p>

                                    <h3>
                                        ${singleProduct?.price ?? ""}
                                    </h3>


                                    <Button variant="dark"
                                        onClick={handleAddToCart}
                                    >
                                        add to cart
                                    </Button>


                                </Card.Body>
                            </Col>

                        </Row>
                    ) : (
                        <Row>
                            <Col className="text-center">
                                <h4>Product not found !!!</h4>
                            </Col>
                        </Row>

                    )}



                </Card>

            </Container>

        </div>
    )
}
export default ProductDetails;