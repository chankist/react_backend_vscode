import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {

  const [members, setMembers] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:8080/api/members/list")
      .then((res)=>{
        console.log(res.data);
        setMembers(res.data);
      })
      .catch((err)=>{
        console.log(err);
      })
  },[]);

  return (
    <div className="App">
      <h1>회원 목록</h1>
      <table border="1">
        <thead>
          <tr>
            <th>번호</th>
            <th>이름</th>
            <th>이메일</th>
            <th>나이</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member)=>(
            <tr key={member.id}>
              <th>{member.id}</th>
              <th>{member.name}</th>
              <th>{member.email}</th>
              <th>{member.age}</th>
            </tr>
          ))}
          
        </tbody>
      </table>
    </div>
  );
}

export default App;
