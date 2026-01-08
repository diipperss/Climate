import React, {useContext, useState,useEffect} from 'react';
import {MyContext} from '../components/Context.js';
import DataGridTable from '../components/Table.js';
import './Home.css';
import InsertModal from '../components/Modal.js';
import EditModal from '../components/Modal.js';

const Home = () => {
    const {user,setUser} = useContext(MyContext);
    const [InsertModalShow, setInsertModalShow] = useState(false);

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
                <div className = "options">
                    <button className="opt" onClick={() => setInsertModalShow(true)} style={{borderTopLeftRadius:'17px', borderBottomLeftRadius:'17px'}}>
                        Insert
                    </button>
                    <button className="opt">
                        Edit
                    </button>
                    <button className="opt" style={{borderTopRightRadius:'17px', borderBottomRightRadius:'17px'}}>
                        Delete
                    </button>
                </div>
            </div>
            <div className='table'>
                <DataGridTable/>
            </div>
             <InsertModal
                show={InsertModalShow}
                onHide={() => setInsertModalShow(false)}
            />
        </div>
    )
}

export default Home