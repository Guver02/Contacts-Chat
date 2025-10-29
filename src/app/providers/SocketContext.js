import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './auth';
import {io} from "socket.io-client"

const SocketContext = createContext();

function SocketProvider({ children }){
  const {myUserId} = useAuth()
  const [socket, setSocket] = useState(null);

  console.log('SOCKET RENDER')

useEffect(() => {
  if (!myUserId) return;

  const socketInstance = io('http://localhost:3700', {
    auth: {
      userId: myUserId,
    },
  });

  setSocket(socketInstance);

  return () => {
    socketInstance.disconnect();
  };
}, [myUserId]);


  return (
    <SocketContext.Provider value={{socket, setSocket}}>
      {children}
    </SocketContext.Provider>
  );
};

export {SocketProvider, SocketContext}