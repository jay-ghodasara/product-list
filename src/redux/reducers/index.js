import { combineReducers } from 'redux';
import { authReducer } from './authReducer.js';
import productReducer from './productReducer';

const rootReducer = combineReducers({
    auth: authReducer,
    products: productReducer
});

export default rootReducer;
