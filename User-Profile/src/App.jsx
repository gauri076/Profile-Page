import { useEffect, useState } from 'react'
import image from './assets/image.png'

function App() {
  const [foundUser, setfoundUser] = useState(null)
  const [userName, setuserName] = useState('')
  const [age, setage] = useState('')
  const [gmail, setgmail] = useState('')
  const [birthDate, setbirthDate] = useState('')
  const [address, setaddress] = useState('')

const handleSearch = async () => {
  try {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();

    // find user by input first name
    const user = data.users.find((u) =>
      u.firstName.toLowerCase() === userName.toLowerCase()
    );

    if (user) {
      setfoundUser(user)
      setage(user.age);
      setgmail(user.email);
      setbirthDate(user.birthDate);
      setaddress(`${user.address.address}, ${user.address.city}`);
    } else {
      alert("User not found!");
    }

  } catch (error) {
    alert("failed to load api");
    console.log(error);
  }
};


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
    {/* <p>can enter the names like emily, </p> */}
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
        <input 
        type="text"
        placeholder='enter emily'
        value={userName}
        onChange={
          (e) => {
            setuserName(e.target.value)
          }
        }
        style= {{ margin:"2px", height: "25px", border:"1px solid black", borderRadius: "5px", fontSize: "large"}} />
      <button
      onClick={handleSearch}
       style={{width:"30%", height:"30px", border:"1px solid black", borderRadius:"20px", margin: "5px", padding:"2px",backgroundColor: "skyblue", color:"white", fontSize: "15px" }}>
        Search
        </button>
    </div>
    {foundUser && (
    <div style={{backgroundColor: "skyblue", width: "400px", margin: "20px", borderRadius:"5%"}}>
    
      <h1 style={{color: "darkblue", borderBottom: "2px solid black" }}>User Profile</h1>
      <img src={image} alt="profile" style={{ width: "200px", borderRadius:" 20%" }} />

      <div style={{margin: '1px', padding: "2px",borderBottom: "2px solid black"}}>
        <h2>Name: {userName}</h2>
        <h3>BirthDate:{birthDate}</h3>
        <h3>Age: {age}</h3>
        <h3>Gmail: {gmail}</h3>
        <p>Address: {address}</p>
      </div>
    </div>
    )}
    </div>
    
  </div>
)


}

export default App
