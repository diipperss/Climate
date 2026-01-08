import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../components/Context.js';
import '../components/InputBox.css'; 
import './Login.css';
import {useNavigate} from 'react-router-dom'
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const { user, setUser } = useContext(MyContext);
  const [username, setUsername] =useState('');
  const [password,setPassword] =useState('');
  const navigate = useNavigate();

  const login = async() => {
    try{
        const response = await axios.get(`/api/user/${username}/${password}`)
        const data = response.data;

        setUser(data);
        navigate('/home');
    } catch(err){
        console.error(err);
        alert('Login failed')
    }

  }

  return (
    <div className="login">
      <div className="sideColumn">
        <div className="inputbox"  style={{marginTop:"80px"}}>
          <input type="text" required value={username}
          onChange={(e) => setUsername(e.target.value)}/>
          <span>Username</span>
          <i></i>
        </div>

        <div className="inputbox">
          <input type="password" required value={password}
          onChange={(e)=>setPassword(e.target.value)}/>
          <span>Password</span>
          <i></i>
        </div>
        <Link to="/home">
            <button className="Btn-Container" onclick={login} style={{marginTop:"40px", marginLeft:"30px"}}>
            <span className="text">Login</span>
            <span className="icon-Container">
                <svg
                width="16"
                height="19"
                viewBox="0 0 16 19"
                fill="nones"
                xmlns="http://www.w3.org/2000/svg"
                >
                <circle cx="1.61321" cy="1.61321" r="1.5" fill="black"></circle>
                <circle cx="5.73583" cy="1.61321" r="1.5" fill="black"></circle>
                <circle cx="5.73583" cy="5.5566" r="1.5" fill="black"></circle>
                <circle cx="9.85851" cy="5.5566" r="1.5" fill="black"></circle>
                <circle cx="9.85851" cy="9.5" r="1.5" fill="black"></circle>
                <circle cx="13.9811" cy="9.5" r="1.5" fill="black"></circle>
                <circle cx="5.73583" cy="13.4434" r="1.5" fill="black"></circle>
                <circle cx="9.85851" cy="13.4434" r="1.5" fill="black"></circle>
                <circle cx="1.61321" cy="17.3868" r="1.5" fill="black"></circle>
                <circle cx="5.73583" cy="17.3868" r="1.5" fill="black"></circle>
                </svg>
            </span>
            </button>
        </Link>
      </div>
    </div>
  );
};

export default Login;