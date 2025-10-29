import React ,{ useState } from 'react';
import { useNavigate } from 'react-router';
import { Modal } from '../modal';
import { useAuth } from '../providers/auth';
import './LogoutModal.css';

function LogoutModal({functions}) {
  const {setShowModal} = functions
    const {setMyUserId} = useAuth()
const navigate= useNavigate()

  const handleLogout = () => {
    // Aquí colocas la lógica para cerrar sesión
    setMyUserId('')
    navigate('/login')
  };

  return (
    <Modal>
        <div className="modal">
          <div className="modal-content">
            <p>¿Está seguro que desea cerrar sesión?</p>
            <div className="modal-buttons">
              <button className="btn-accept" onClick={handleLogout}>Sí</button>
              <button className="btn-cancel" onClick={() => setShowModal(false)}>No</button>
            </div>
          </div>
        </div>
        </Modal>
  );
}

export {LogoutModal}
