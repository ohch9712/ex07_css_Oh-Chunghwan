import React from 'react';

const MOneComp = ({ user, loading, onDelete }) => {
  if (loading || !user) {
    return <h2 style={{ textAlign: 'center' }}>개인 정보를 열심히 불러오는 중입니다... 🚀</h2>;
  }

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ccc', 
      borderRadius: '10px', 
      width: '400px', 
      margin: '20px auto',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#800000' }}>개인 정보 상세</h2>
      <hr />
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <tbody>
          <tr style={{ borderBottom: '1px solid #eee' }}>
            <th style={{ textAlign: 'left', padding: '10px', width: '40%' }}>username</th>
            <td style={{ padding: '10px' }}>- {user.username}</td>
          </tr>
          <tr style={{ borderBottom: '1px solid #eee' }}>
            <th style={{ textAlign: 'left', padding: '10px' }}>password</th>
            <td style={{ padding: '10px' }}>- {user.password}</td>
          </tr>
          <tr>
            <th style={{ textAlign: 'left', padding: '10px' }}>role</th>
            <td style={{ padding: '10px' }}>- {user.role}</td>
          </tr>
        </tbody>
      </table>
      <hr />
      <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <button 
          onClick={onDelete}
          style={{ 
            backgroundColor: '#ff4d4d', 
            color: 'white', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          삭제하기
        </button>
      </div>
    </div>
  );
};

export default MOneComp;