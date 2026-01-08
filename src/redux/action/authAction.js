import axios from 'axios';

export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';

export const login = (username, password) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });

    try {
        const response = await axios.post('https://dummyjson.com/auth/login', {
            username,
            password,
        });
        
        const token = response.data.accessToken;

        localStorage.setItem('jwtToken', token);

        dispatch({
            type: LOGIN_SUCCESS,
            payload: token,
        });
    } catch (error) {
        dispatch({
            type: LOGIN_FAILURE,
            payload: error.response ? error.response.data.message : 'Login failed',
        });
    }
};
