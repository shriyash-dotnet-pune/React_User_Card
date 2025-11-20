import React from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import UserProfileCard from './components/UserProfileCard';

function App(){
  return (
    <>
      <Header />
      <main className="container">
        <UserProfileCard
          name="Shriyash Rajput"
          role="Backend Developer"
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
