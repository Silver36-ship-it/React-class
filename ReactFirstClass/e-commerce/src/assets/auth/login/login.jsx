import React, {useState} from 'react'
import {Link, useNavigate} from 'react-router';
import { useLoginMutation } from '../../../apis/loginApi';

const Login = () =>{

    const [login, {data,isError, isSuccessful}] = useLoginMutation()
    const navigate = useNavigate()

    const userLoginData = {
        username : "",
        password: ""
    }
    const [formData, setFormData] = useState(userLoginData);

    const handleChange = (e) => { 
        const {name, value} = e.target
        setFormData((prev)=>({...prev, [name]: value}))
    }
    const submitHandler = async (e)=> {
        e.preventDefault();
        try {
            const response = await login(formData).unwrap()
            if(!response){alert("error")}
            console.log(response)
            localStorage.setItem("res", response.token)
            navigate("/products")
        }catch(error){
            console.log(error)
        }
    }
    return(
        <div>
            <form onSubmit={submitHandler} action="">
          <div>

                <label htmlFor="username">username</label>
                <input onChange={handleChange} name = 'username' type="text" placeholder=""/>
                </div>
                 <div>
                   <label htmlFor="password">password</label>
                    <input onChange={handleChange} name='password' type="text" placeholder=""/>
                </div>
                <button type="submit">login</button>
                </form>
                <span> Dont have an account</span>
                <Link to="/register">SignUp</Link>
        </div>
    )

}
export default Login;