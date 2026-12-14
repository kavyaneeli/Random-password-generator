import {useState,useEffect} from "react";
import "./index.css"
function App() {
  const[password,setPassword]= useState("");
  const [passwordLength,setPasswordLength]=useState(8);

  const[uppercaseAllowed,setUppercaseAllowed]=useState(false);
  const[lowercaseAllowed,setLowercaseAllowed]=useState(true);
  const[numbersAllowed,setNumberAllowed]=useState(false);
  const[symbolsAllowed,setSymbolsAllowed]=useState(false);

  const[copied, setCopied] = useState(false);

  useEffect(()=>{
    let passPool ="";
    if(lowercaseAllowed){
      passPool += "abcdefghijklmnopqrstuvwxyz";

    }
    if(uppercaseAllowed){
      passPool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if(numbersAllowed){
      passPool +="0123456789";
    }
    if(symbolsAllowed){
      passPool +="!@#$%^&*()+-_=[]{}?";
    }
    if(passPool===""){
      setPassword("");
      return;
    }
    let tempPass ="";
    for(let i=0;i<passwordLength;i++){
      const randomIndex = Math.floor(Math.random()*passPool.length);
      tempPass += passPool[randomIndex];
    }
    setPassword(tempPass);
  }, [passwordLength, uppercaseAllowed, lowercaseAllowed, numbersAllowed, symbolsAllowed]);
const copyPassword = async()=>{
  if(password==="")return;
    try{
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(()=>{
      setCopied(false);
    }, 2000);
  }
  catch(error){
    alert("Unable to copy password. Please try again.");
  }
};
return(
  <div className='container'>
    <div className ="Password-card">
      <h1 >Random Password Generator</h1>
      <p className ="subtitle">Create a strong and secure password</p>
      <div className ="password-box">
        <input type="text" value={password} readOnly  placeholder="Your Password" />
        <button className="copy-button" onClick={copyPassword}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className ="length-section">
        <div className ="length-header">
          <label>Password Length: {passwordLength}</label>
          <input type="range" min="4" max="50" value={passwordLength} onChange={(e)=>setPasswordLength(e.target.value)} />
        </div>
        <div className ="options">
          <label>
            <input type="checkbox" checked={uppercaseAllowed} onChange={()=>setUppercaseAllowed(prev => !prev)} />
            Uppercase Letters
          </label>
          <label>
            <input type="checkbox" checked={lowercaseAllowed} onChange={()=>setLowercaseAllowed(prev => !prev)} />
            Lowercase Letters
          </label>
          <label>
            <input type="checkbox" checked={numbersAllowed} onChange={()=>setNumberAllowed(prev => !prev)} />
            Numbers
          </label>
          <label>
            <input type="checkbox" checked={symbolsAllowed} onChange={()=>setSymbolsAllowed(prev => !prev)} />
            Symbols
          </label>
        </div>
        {!uppercaseAllowed && !lowercaseAllowed && !numbersAllowed && !symbolsAllowed && (
          <p className="error">Please select at least one character type.</p>
        )}
        <p className="footer">Disclaimer: This password generator is for educational purposes only. Use at your own risk.</p>
      </div>
    </div>
  </div>
);
}

export default App;