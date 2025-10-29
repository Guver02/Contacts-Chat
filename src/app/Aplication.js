import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Container } from './home-components/Container';
import { FunctionsProvider } from './providers/FunctionsContext';
import { ItemsProvider } from './providers/ItemsContext';
import { SocketProvider } from './providers/SocketContext';
import { ModalProvider } from './providers/ModalContext';

function Aplication() {
    return (
        
            <SocketProvider>
                <ItemsProvider>
                    <FunctionsProvider>
                        <ModalProvider>
                        <Routes>
                            <Route path='/' element={<Container />}></Route>
                            <Route path='/chat' element={<span>Chat</span>}></Route>
                            <Route path='/aplication' element={<Container />}></Route>
                        </Routes>
                        </ModalProvider>
                    </FunctionsProvider>
                </ItemsProvider>
            </SocketProvider>
        
    )
}

export { Aplication };