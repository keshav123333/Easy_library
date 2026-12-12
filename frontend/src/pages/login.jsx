import {useAuth} from "./AuthContext"
import { useState } from "react";
import axios from "axios";

function Login(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { setUser,setRole } = useAuth();

    const handleSubmit=async (e)=>{
        e.preventDefault();
        // Handle login logic here
        console.log("Username:", username);
        console.log("Password:", password);
       try{
         const data = {
            username: username,
            password: password
        }
        const res=   await axios.post('https://crispy-space-acorn-jj59jvrp5wxqhp69r-8000.app.github.dev/login', data,{
    withCredentials: true
  })

       setUser(res.data.username);
       setRole(res.data.role);

       }
       catch(err){
        console.error("Login error:", err);
       }

    }

    return (
        
        <div>
            <h1>Login Page</h1>
            
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit" onClick={handleSubmit}>Login</button>
            
        </div>
    )
      
    
}

export default Login;