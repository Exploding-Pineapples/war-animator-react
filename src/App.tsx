import './App.css'
import { useState } from "react";
import LoginPage from "./LoginPage";
import AnimationsPage from "./AnimationsPage";
import { WarAnimatorAPI } from "./warAnimatorApi";

function App() {
    const [api, setApi] = useState<WarAnimatorAPI | null>(null);
    return (
        <div>
            {api ? (
                <AnimationsPage api={api}/>
            ) : (
                <LoginPage onLogin={setApi}/>
            )}
        </div>
    )
}

export default App

