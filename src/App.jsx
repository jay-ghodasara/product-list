import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store/store.js';
import Login from './components/Login';
import ProductList from './components/Product/List.jsx';
import AddProduct from './components/Product/Add.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
    return (
        <Provider store={store}>
            <Router>
                <Routes>                    
                    <Route path="/" element={<Login />} />
                    <Route path="/product" element={<ProductList />} />
                    <Route path="/add-product" element={<AddProduct />} />                    
                </Routes>
            </Router>
        </Provider>
    );
};


export default App;
