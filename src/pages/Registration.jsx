import React from 'react';

const Registration = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '80px 20px', 
      minHeight: '70vh',
      backgroundColor: '#f4f6f9' 
    }}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '15px', 
        padding: '35px', 
        borderRadius: '12px', 
        backgroundColor: 'white', 
        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.08)', 
        width: '100%', 
        maxWidth: '420px',
        boxSizing: 'border-box'
      }}>
        <h2 style={{ textAlign: 'center', margin: '0 0 5px 0', color: '#007bff', fontWeight: 'bold', fontSize: '24px' }}>
          Ro'yxatdan o'tish
        </h2>
        <p style={{ textAlign: 'center', color: '#666', margin: '0 0 15px 0', fontSize: '14px' }}>
          Tizimga kirish uchun ma'lumotlaringizni kiriting
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '14px', color: '#444', fontWeight: '500', textAlign: 'left' }}>Akkaunt (Username)</label>
          <input type="text" placeholder="Foydalanuvchi nomi" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '14px', color: '#444', fontWeight: '500', textAlign: 'left' }}>Ism va Familiya</label>
          <input type="text" placeholder="Ism Familiyangiz" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '14px', color: '#444', fontWeight: '500', textAlign: 'left' }}>Parol</label>
          <input type="password" placeholder="********" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
        </div>
        
        <button style={{ 
          padding: '12px', 
          backgroundColor: '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '6px', 
          cursor: 'pointer', 
          fontWeight: 'bold',
          fontSize: '16px',
          marginTop: '15px',
          transition: '0.2s'
        }}>
          Kirish
        </button>
      </div>
    </div>
  );
};

export default Registration;