import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMemberThunk, deleteMemberThunk } from '../../service/authThunk'; 
import MOneComp from '../../components/member/MOneComp';

const MOneContainer = () => {
  const { id } = useParams(); 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLogin = useSelector(state => state.auth.isLoggedIn); 
  const { selectedUser, loading } = useSelector(state => state.memberData);

  useEffect(() => {
    if (!isLogin) {
      alert("로그인이 필요한 서비스입니다!");
      navigate('/login');
    } else {
      dispatch(getMemberThunk(id)); 
    }
  }, [id, isLogin, dispatch, navigate]); 

  const handleDelete = () => {
    if (window.confirm("정말 삭제하시겠습니까?")) { 
      dispatch(deleteMemberThunk(id)).then(() => {
        navigate('/list'); 
      });
    }
  };

  return (
    <MOneComp 
      user={selectedUser} 
      loading={loading} 
      onDelete={handleDelete}
    />
  );
};

export default MOneContainer;