import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from './../../redux/action/productAction.js';
import { Button, Form, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';


const AddProduct = () => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [brand, setBrand] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Form submission handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const newProduct = {
            title,
            price: parseFloat(price),
            category,
            description,
            brand,
        };

        dispatch(addProduct(newProduct));

        navigate('/product');
    };

    if(!localStorage.getItem("jwtToken")){
        navigate('/');
    }
    
    return (
        <Container className="mt-5" style={{ maxWidth: '500px' }}>
            <div>
                <Link className="float-end mb-3" to="/product">Back to Products</Link>
            </div>
            <div className="clearfix"></div>
            <h2 className="text-center">Add New Product</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter product title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Price</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter product price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter product category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter product description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Brand</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter product brand"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        required
                    />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100">
                    Add Product
                </Button>
            </Form>
        </Container>
    );
};

export default AddProduct;
