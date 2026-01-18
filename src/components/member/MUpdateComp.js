import React, { useState } from 'react';

const MUpdateComp = ({ user, onUpdate }) => {
  const [inputs, setInputs] = useState({
    username: user?.username || '',
    password: user?.password || '',
    role: user?.role || ''
  });

  if (!user) {
    return <h2 style={{ textAlign: 'center' }}>수정할 정보를 가져오는 중입니다... 🚀</h2>;
  }

  /* 
  useEffect(() => {
    if (user) {
      setInputs({ username: user.username, password: user.password, role: user.role });
    }
  }, [user]); 
  */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs({
      ...inputs,
      [name]: value
    });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', width: '400px', margin: '20px auto' }}>
      <h2 style={{ textAlign: 'center' }}>회원 정보 수정</h2>
      <hr />
      <div style={{ marginBottom: '10px' }}>
        <label>아이디: </label>
        <input name="username" value={inputs.username} readOnly style={{ backgroundColor: '#eee' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>비밀번호: </label>
        <input name="password" value={inputs.password} onChange={handleChange} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>권한(Role): </label>
        <input name="role" value={inputs.role} onChange={handleChange} />
      </div>
      <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <button onClick={() => onUpdate(inputs)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          수정 완료 ✨
        </button>
      </div>
    </div>
  );
};

export default MUpdateComp;