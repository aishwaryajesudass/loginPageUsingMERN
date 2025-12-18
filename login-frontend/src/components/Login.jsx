import React,{useState} from "react";


function Login(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleLogin=async(e)=>{
        e.preventDefault();

        const response= await fetch("http://localhost:5000/api/login/login",{
            method:"POST",
            headers:{"content-Type":"application/json"},
            body:JSON.stringify({email,password})
        });

        const data=await response.json();
        alert(data.message);

        setEmail("");
        setPassword("");
    };
    return(
      <div className="loginContainer">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
            <button type="submit">Login</button>
        </form>
      </div>
    )
}
export default Login;