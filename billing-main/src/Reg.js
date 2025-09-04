import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Reg() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
    e.preventDefault();
        axios.post('http://localhost:3000/Register', { name, email, password })
            .then(result => {
                console.log(result);
                navigate('/Login');
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ width: '100%', maxWidth: '400px' }}>
                <div className="card-body">
                    <h3 className="card-title text-center mb-4 text-success">Create Account</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Full Name</label>
                            <input type="text" className="form-control" id="name" placeholder="Enter your name"  required onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input type="email"  className="form-control"  id="email" placeholder="Enter your email"  required onChange={(e) => setEmail(e.target.value)}  />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input type="password" className="form-control" id="password" placeholder="Enter your password" required onChange={(e) => setPassword(e.target.value)}   />
                        </div>  
                            <button type="submit" className="btn btn-success w-100">Register</button>
                    </form>
                    <div className="text-center mt-3">
                        <p className="mb-1">Already have an account?</p>
                        <Link to="/" className="btn btn-outline-dark btn-sm">Go to Login</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reg;
