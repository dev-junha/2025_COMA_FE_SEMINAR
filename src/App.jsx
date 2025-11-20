import { useState, useEffect } from 'react';
import Header from './components/Header';
import UserCard from './components/UserCard';
import Footer from './components/Footer';
import './App.css';

function App() {
  // 1. 데이터를 담을 그릇 (State)
  const [users, setUsers] = useState([]);

  // 2. 서버에서 데이터 가져오기 (API Call)
  useEffect(() => {
    
    console.log("화면이 켜지면 딱 한 번 실행됩니다.");
  }, []);

  return (
    <div className="app-container">
      <Header />
      <main className="card-list">
        {/* 데이터가 없으면 로딩 중 표시, 있으면 카드 리스트 보여주기 */}
        {users.length === 0 ? (
          <p className="loading">데이터를 불러오는 중입니다...</p>
        ) : (
          users.map(user => (
            <UserCard key={user.id} name={user.name} email={user.email} />
          ))
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
