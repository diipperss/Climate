import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useForm } from "react-hook-form";
import React, {useContext, useState, useEffect} from 'react';
import {MyContext} from '../components/Context.js';
import './Modal.css'

export default function InsertModal(props) {
    const {user,setUser} = useContext(MyContext);
    const { register, handleSubmit } = useForm();
    const [data, setData] = useState("");
  return (
    <Modal
      {...props}
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Insert New Entry
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h4>{user.username}: Request Carbon</h4>
           <form onSubmit={handleSubmit((data) => setData(JSON.stringify(data)))}>
            <input {...register("Date")}  type="date"/>
            <input {...register("Name")} placeholder="Company name" />
            <input {...register("carbon")} placeholder="Carbon Price (SGD/Tonnes)" />

            <input {...register("qty")} placeholder="Carbon Quantity" />
            <textarea {...register("reason")} placeholder="Requesting Reason" />
            <select {...register("type", { required: true })}>
                <option value="">Request Type (Buy/Sell)</option>
                <option value="A">Buy</option>
                <option value="B">Sell</option>

            </select>
            <p>{data}</p>
            <input type="submit" />
            </form>
      </Modal.Body>
    </Modal>
  );
}