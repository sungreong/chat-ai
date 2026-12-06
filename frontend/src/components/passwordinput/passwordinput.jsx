import React, { useState } from 'react';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const CustomPasswordInput = ({ id, name, placeholder, value, onChange }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '4px', padding: '5px' }}>
      <input
        id={id}
        type={passwordVisible ? 'text' : 'password'}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ border: 'none', outline: 'none', flex: 1 }}
        step='any'
      />
      <button
        onClick={togglePasswordVisibility}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0' }}
      >
        {passwordVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}
      </button>
    </div>
  );
};

export default CustomPasswordInput;