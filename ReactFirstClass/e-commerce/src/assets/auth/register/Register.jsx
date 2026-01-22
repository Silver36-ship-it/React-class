import useRegister from "../../../customHooks/useRegister";
import styles from "./register.module.css"
import {useState} from 'react'

const Register = () =>{
  const[firstName, setFirstName] = useState("");
  const[lastName, setLastName] = useState("");
  const[email, setEmail] = useState("");
  const[message, setMessage] = useState("")
  const[error, setError] = useState("")
  const[password, setPassword] = useState("")

  const handleSubmit = async (e) =>{
    e.preventDefault() //prevents automatic page reloading
  const userDetails = {
    firstName,
    lastName,
    email,
  }
  console.log(password)

  try {
    const {name, message} = await useRegister(userDetails)
    setMessage(message)
    localStorage.setItem("name", name)

   } catch (error) {
    SetError("Registration not successful")

   }

}


    return(
        <form onSubmit={handleSubmit} className={styles.registerWrapper}>
            <div className ={styles.labelInput}>
        <label htmlFor="firstName">firstName</label>
        <input id="firstName" onChange={(e)=> setFirstName(e.target.value)} className={styles.input} type="text" placeholder=""/>
        </div>

        <div className ={styles.labelInput}>
           <label htmlFor="lastName">lastName</label>
        <input 
        id="lastName" 
        onChange={(e)=> setLastName(e.target.value)} 
        className={styles.input} 
        type="text" 
        placeholder=""
        />
        </div>
         <div className ={styles.labelInput}>
           <label htmlFor="email">email</label>
        <input id="email"  onChange={(e)=> setEmail(e.target.value)} className={styles.input} type="text" placeholder=""/>
        </div>
         <div className ={styles.labelInput}>
           <label htmlFor="password">password</label>
        <input id="password"  onChange={(e)=> setPassword(e.target.value)} className={styles.input} type="text" placeholder=""/>
        </div>
         <div className ={styles.labelInput}>
           <label htmlFor="confirmPassword">confirm password</label>
        <input className={styles.input} type="text" placeholder=""/>
        </div>
        <button type ="submit">submit</button>

        {message? alert(message):"" }
        </form>
    )
}
export default Register;