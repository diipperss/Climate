import React, {useContext} from 'react';
import {MyContext} from '../components/Context.js';

import './Home.css';

const Home = () => {
    const {user,setUser} = useContext(MyContext);

    return (
        <div className = "home">
            <h2> Welcome, {user.username}</h2>
            <div className = "Company">
                <div class="card">
                    Carbon Credits: {user.credits}
                </div>
                <div class="card">
                    Cash Balance: {user.cash}
                </div>
            </div>
            <div className='table'>
                
            </div>
        </div>
    )
}

export default Home