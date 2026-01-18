import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginThunk } from '../../service/authThunk';
import LoginComponent from '../../components/member/LoginComponent';

const LoginContainer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [localInputs, setLocalInputs] = useState({ username: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalInputs({ ...localInputs, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginThunk(localInputs)).then((action) => {
      if (action.payload.result === 0) {
        alert("로그인 성공!");
        navigate('/');
      } else {
        alert("로그인 정보를 확인해주세요.");
      }
    });
  };

  return (
    <LoginComponent
      username={localInputs.username}
      password={localInputs.password}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
};

export default LoginContainer;