import { useEffect, useState } from 'react'
import image from './assets/image.png'
import './App.css'

function App() {

  const [userName, setuserName] = useState('')
  const [age, setage] = useState('')
  const [gmail, setgmail] = useState('')
  const [birthDate, setbirthDate] = useState('')
  const [address, setaddress] = useState('')

  

return (
  <div 
    style={{ 
      width: "100vw", 
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div 
      style={{ 
        width: "40%", 
        height: "60%",
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        textAlign: "center",
        backgroundColor: "gray"
      }}
    >
      <div style={{margin: "10px", padding:"2px"}}>
        <input style= {{ margin:"2px", height: "25px", border:"1px solid black", borderRadius: "5px", fontSize: "large"}} type="text"/>
      <button style={{width:"30%", height:"30px", border:"1px solid black", borderRadius:"20px", margin: "5px", padding:"2px",backgroundColor: "skyblue", color:"white", fontSize: "15px" }}>Search</button>
    </div>
    <div style={{backgroundColor: "skyblue", width: "400px", margin: "20px", borderRadius:"5%"}}>
    
      <h1 style={{color: "darkblue", borderBottom: "2px solid black" }}>User Profile</h1>
      <img src={image} alt="profile" style={{ width: "200px", borderRadius:" 20%" }} />

      <div style={{margin: '1px', padding: "2px",borderBottom: "2px solid black"}}>
        <h2>Name:</h2>
        <h3>BirthDate:</h3>
        <h3>Age:</h3>
        <h3>Gmail:</h3>
        <p>Address:</p>
      </div>
    </div>
    </div>
  </div>
)


}

export default App
