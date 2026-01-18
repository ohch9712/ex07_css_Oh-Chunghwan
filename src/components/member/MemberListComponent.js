import React from 'react';

const MemberListComponent = ({ loading, data, error }) => {
  if (loading) {
    return <h2 style={{ textAlign: 'center' }}>데이터를 열심히 읽어오는 중입니다... 🚀</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', color: 'red' }}>에러 발생: {error.message}</h2>;
  }

  if (!data) return null;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', color: '#800000' }}>회원 목록</h2>
      <table border="1" style={{ width: '80%', margin: '20px auto', textAlign: 'center', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>아이디</th>
            <th>비밀번호</th>
            <th>ROLE</th>
          </tr>
        </thead>
        <tbody>
          {data.map((member) => (
            <tr key={member.username}>
              <td>{member.username}</td>
              <td>{member.password}</td>
              <td>{member.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MemberListComponent;