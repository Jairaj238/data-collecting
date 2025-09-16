import React from 'react';
import { Link } from 'react-router-dom';


export default function StudentCard({student}){
    return (
        <div className="card student-card">
            <div style={{display:'flex', justifyContent:'space-between'}}>
                <div>
                    <h3 style={{margin:'4px 0'}}>{student.name}</h3>
                    <div className="small">{student.college || ''} • {student.year || ''}</div>
                </div>
                <div>
                    <Link to={`/profile?id=${student.id}`}>View</Link>
                </div>
            </div>
            <p className="small" style={{marginTop:8}}>{student.bio || ''}</p>
            <div style={{marginTop:8}}>
                {student.skills && student.skills.slice(0,6).map((s,i)=> (
                    <span key={i} style={{marginRight:8, fontSize:12, color:'#2b6cb0'}}>{s}</span>
                ))}
            </div>
        </div>
    );
}