import './App.css'
//import { useState } from 'react'

function App() {
  //const [count, setCount] = useState(0)
    function checkInput(username, password) {
        if (username === "" || password === "") {
            return "Type in both username and password"
        }
        return ""
    }

    function submit() {
        let usernameInput = document.getElementById("username").value
        let passwordInput = document.getElementById("password").value
        document.getElementById("warning").textContent = checkInput(usernameInput, passwordInput)
    }

  return (
      <>
          <div>
              <h1>War Animator</h1>
              <h2>Log in / Register</h2>
          </div>
          <div>
              <input placeholder={"Enter your username"} id={"username"}></input>
          </div>
          <div>
              <input placeholder={"Enter your password"} type={"password"} id={"password"}></input>
          </div>
          <div>
              <p id="warning"></p>
          </div>
          <div className="card">
              <button onClick={submit}>Log in</button>
              <button>Register</button>
          </div>
      </>
  )
}

export default App
