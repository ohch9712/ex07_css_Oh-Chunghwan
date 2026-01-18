import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateMemberThunk } from '../../service/authThunk'; 
import MUpdateComp from '../../components/member/MUpdateComp';

const MUpdateContainer = () => {
  const { id } = useParams(); 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedUser, loading } = useSelector(state => state.memberData);
  const handleUpdate = (formData) => {
    const updatedData = { ...formData, username: id }; 

    dispatch(updateMemberThunk(updatedData)).then(() => {
      alert("수정이 완료되었습니다! ✨");
      navigate(`/member/one/${id}`); 
    });
  };

  return (
    <MUpdateComp 
      user={selectedUser} 
      loading={loading} 
      onUpdate={handleUpdate} 
    />
  );
};

export default MUpdateContainer;