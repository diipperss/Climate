import React, {useContext} from 'react';
import {MyContext} from '../components/Context.js';


const Home = () => {
    const {user,setUser} = useContext(MyContext);
    return (
        <div className = "home">
            <h2> Home</h2>
            <p>{user}</p>
            <button onClick={() => setUser('Divya')}>
                Login
            </button>
        </div>
    )
}

export default Home