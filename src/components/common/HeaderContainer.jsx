import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { Link } from 'react-router-dom';

const HeaderContainer = () => {
  const { isLoggedIn, username } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header>
      {isLoggedIn ? (
        <div>
          <span>{username}님 환영합니다! </span>
          <button onClick={handleLogout}>로그아웃</button>
        </div>
      ) : (
        <div>
          <Link to="/login">로그인</Link>
          <Link to="/register">회원가입</Link>
        </div>
      )}
    </header>
  );
};

export default HeaderContainer;