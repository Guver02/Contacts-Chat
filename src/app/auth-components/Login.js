import React, { useState } from 'react';
import { useAuth } from '../providers/auth';
import './Login.css'

function Login() {
    const { login } = useAuth()
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        const credentials = {
            user: username,
            password: password
        }

        login(credentials)
    }

    return (
        <div className='login-container'>
            <h2>Login</h2>
            <form className='login-form' onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export { Login };
