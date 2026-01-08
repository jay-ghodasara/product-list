import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct, updateProduct } from './../../redux/action/productAction.js';
import { Button, Table, Spinner, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';



const ProductList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, loading, error } = useSelector((state) => state.products);
    
    // Modal state
    const [show, setShow] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleDelete = (id) => {
        dispatch(deleteProduct(id));
    };

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setShow(true);
    };

    const handleClose = () => {
        setShow(false);
        setCurrentProduct(null);
    };

    const handleSave = () => {
        if (currentProduct) {
            dispatch(updateProduct(currentProduct.id, currentProduct));
            setShow(false);
            setCurrentProduct(null);
        }
    };

    
    const handleLogout = () => {
        localStorage.removeItem('jwtToken');
        
        navigate('/');
    };

    if (loading) return <Spinner animation="border" />;
    if (error) return <div>Error: {error}</div>;

    if(!localStorage.getItem("jwtToken")){
        navigate('/');
    }        
    
    return (
        <div className="container mt-4">
            <button onClick={handleLogout} className="float-end mb-2 btn btn-secondary">
                Logout
            </button>
            <h2>Product List</h2>            
            <Button variant="primary" onClick={() => navigate('/add-product')} className="float-end mb-3">Add Product</Button>            
            <Table striped bordered hover className="mt-3 w-100">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Brand</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td>{p.title}</td>
                            <td>{p.price}</td>
                            <td>{p.category}</td>
                            <td>{p.brand}</td>
                            <td>
                                <Button variant="info" onClick={() => handleEdit(p)}>
                                    Edit
                                </Button>
                                <Button variant="danger" onClick={() => handleDelete(p.id)}>
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* Edit Modal */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentProduct?.title}
                                onChange={(e) => setCurrentProduct({ ...currentProduct, title: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Price</Form.Label>
                            <Form.Control
                                type="number"
                                value={currentProduct?.price}
                                onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Category</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentProduct?.category}
                                onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Brand</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentProduct?.brand}
                                onChange={(e) => setCurrentProduct({ ...currentProduct, brand: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                        Update
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default ProductList;
