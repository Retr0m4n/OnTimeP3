import { useState } from 'react';

import './Button.css';
import { Modal } from './Modal';
import { createPortal } from 'react-dom';

function Button() {
  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleButtonClick = (value) => {
    setModalOpen(false);
    setMessage(value);

    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <div className="Button">
      {message}
      <button
        className={'modal-btn modal-btn-open'}
        onClick={() => setModalOpen(true)}
      >
        <div style={{color:"#fe6b00",fontSize:"2rem"}}>+</div>
        <div>Create</div>
      </button>
      {modalOpen &&
        createPortal(
          <Modal
            onSubmit={handleButtonClick}
            onCancel={handleButtonClick}
            onClose={handleButtonClick}
          ></Modal>,
          document.body,
        )}
    </div>
  );
}

export default Button;
