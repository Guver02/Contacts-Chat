import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';
import { Spinner } from '../UI-componentes/Spinner';

const AuthContext = React.createContext();

function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [token, setToken] = useState(null);
    const [error, setError] = useState(null)
    const [myUserId, setMyUserId] = useState('')
    const [loading, setLoading] = useState(true);

    const checkLocal = () => {
        const localToken = localStorage.getItem('jwtToken')
        
        if (localToken) {
            const decode = jwtDecode(localToken)
            setMyUserId(decode.id)
            return true
        }
    }

    useEffect(() => {
        checkLocal()
        setLoading(false)
    }, [])

    const login = (objeto) => {
        fetch('/api/v1/auth/login', {
            method: 'POST',
            body: JSON.stringify(objeto),
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        })
            .then(async res => {
                if (res.status === 401) {
                    const error = await res.json();
                    throw error;
                }
                return res.json();
            })
            .then(data => {
                setToken(data.token);
                console.log(data)
                localStorage.setItem('jwtToken', data.token)
                setMyUserId(data.id)
                navigate('/app/');
            })
            .catch(err => {
                setError(err.message);
            });
    };

    const logout = () => {
        localStorage.clear('jwtToken')
        setToken(null);
        setError(null)
        navigate('/')
    };

    const auth = { token, login, logout, error, checkLocal, myUserId, setMyUserId };

    if(loading){
        return <Spinner/>
    }

    return (
        <AuthContext.Provider value={auth}>
            {children}
        </AuthContext.Provider>
    );
}

function useAuth() {
    const auth = React.useContext(AuthContext);
    return auth;
}

export {
    AuthProvider,
    useAuth,
};