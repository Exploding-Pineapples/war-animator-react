import { WarAnimatorAPI } from "./warAnimatorApi";
import './LoginPage.css'


export default function LoginPage({ onLogin }: { onLogin: (api: WarAnimatorAPI) => void }) {
    const api = new WarAnimatorAPI();

    async function checkInput(username, password) {
        if (username === "" || password === "") {
            return "Type in both username and password"
        }
        try {
            await api.login(username, password);
        } catch (err) {
            return (err instanceof Error ? err.message : "Login failed");
        }
        return ""
    }

    async function submit() {
        let usernameInput = (document.getElementById("username") as HTMLInputElement).value
        let passwordInput = (document.getElementById("password") as HTMLInputElement).value
        let result = await checkInput(usernameInput, passwordInput)
        if (result === "") {
            onLogin(api)
        }
        document.getElementById("warning").textContent = result
        return null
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