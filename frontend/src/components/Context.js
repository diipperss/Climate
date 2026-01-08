import React, { createContext, useState } from 'react';

const MyContext = createContext();

const MyContextProvider = ({ children }) => {
  const [user, setUser] = useState({
    username:'divya',
    email:'dibya',
    role:'student',
    credits: '1000',
    cash: '10'
  });

  return (
    <MyContext.Provider value={{ user, setUser }}>
      {children}
    </MyContext.Provider>
  );
};

export { MyContext, MyContextProvider };