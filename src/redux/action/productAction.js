import axios from 'axios';

// Action Types
export const FETCH_PRODUCTS_REQUEST = 'FETCH_PRODUCTS_REQUEST';
export const FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS';
export const FETCH_PRODUCTS_FAILURE = 'FETCH_PRODUCTS_FAILURE';
export const ADD_PRODUCT = 'ADD_PRODUCT';
export const UPDATE_PRODUCT = 'UPDATE_PRODUCT';
export const DELETE_PRODUCT = 'DELETE_PRODUCT';

// Action Creators
export const fetchProducts = () => async (dispatch) => {
    dispatch({ type: FETCH_PRODUCTS_REQUEST });
    try {
        const response = await axios.get('https://dummyjson.com/products');
        
        dispatch({ type: FETCH_PRODUCTS_SUCCESS, payload: response.data.products });
    } catch (error) {
        dispatch({
            type: FETCH_PRODUCTS_FAILURE,
            payload: error.response ? error.response.data : 'Failed to fetch products',
        });
    }
};

export const addProduct = (product) => async (dispatch) => {
    try {
        const response = await axios.post('https://dummyjson.com/products/add', product);
        dispatch({ type: ADD_PRODUCT, payload: response.data });
    } catch (error) {
        console.error(error);
    }
};

export const updateProduct = (id, updatedProduct) => async (dispatch) => {
    try {
        const response = await axios.put(`https://dummyjson.com/products/${id}`, updatedProduct);
        dispatch({ type: UPDATE_PRODUCT, payload: response.data });
    } catch (error) {
        console.error(error);
    }
};

export const deleteProduct = (id) => async (dispatch) => {
    try {
        await axios.delete(`https://dummyjson.com/products/${id}`);
        dispatch({ type: DELETE_PRODUCT, payload: id });
    } catch (error) {
        console.error(error);
    }
};
