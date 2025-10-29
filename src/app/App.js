import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Login } from './auth-components/Login'
import { Aplication } from './Aplication'
import { Spinner } from './UI-componentes/Spinner'
import { AuthProvider } from './providers/auth'

function App() {

    return (
        <AuthProvider>
            <Routes>
                <Route path='/' element={<h1>Hello world!!</h1>} />
                <Route path='/login' element={<Login />} />
                <Route path='/test' element={<Spinner />} />
                <Route path='/app/*' element={<Aplication />}></Route>
            </Routes>
        </AuthProvider>
    )
}

export { App };
