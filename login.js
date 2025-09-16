import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { authLogin } from '../services/api';
import { saveToken } from '../utils/auth';


export default function Login(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();


    async function submit(e){
        e.preventDefault();
        setError('');
        try{
            const res = await authLogin({ email, password });
            const token = res.data.token;
            saveToken(token);
            navigate('/profile');
        }catch(err){
            setError(err?.response?.data?.message || 'Login failed');
        }
    }


    return (
        <div className="card">
            <h2>Login</h2>
            <form onSubmit={submit}>
                <div className="form-row">
                    <label className="small">Email</label>
                    <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
                </div>
                <div className="form-row">
                    <label className="small">Password</label>
                    <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
                </div>
                {error && <div style={{color:'red'}}>{error}</div>}
                <div style={{marginTop:8}}>
                    <button className="button" type="submit">Login</button>
                </div>
            </form>
        </div>
    );
}