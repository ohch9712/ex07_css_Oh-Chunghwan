import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMemberListThunk } from '../../service/authThunk';
import MemberListComponent from '../../components/member/MemberListComponent';

const MemberListContainer = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.memberData);

  useEffect(() => {
    dispatch(getMemberListThunk()); 
  }, [dispatch]);

  return <MemberListComponent loading={loading} data={data} error={error} />;
};

export default MemberListContainer;