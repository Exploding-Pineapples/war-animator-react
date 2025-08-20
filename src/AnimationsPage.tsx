import './AnimationsPage.css'
import { useEffect, useState } from "react";
import { WarAnimatorAPI } from "./warAnimatorApi";

export default function AnimationsPage({ api }: { api: WarAnimatorAPI }) {
    const [animations, setAnimations] = useState<any[]>([]);

    useEffect(() => {
        api.getMyAnimations()
            .then(setAnimations)
            .catch((err) => console.error(err));
    }, [api]);

    return (
        <div>
            <h2>My Animations</h2>
                {animations.length === 0 ? (
                    <p>You have no animations. Create one!</p>
                ) : (
                <div>
                    {animations.map((anim) => (
                        <>
                            <a href={"https://editor.waranimator.com/" + anim.id}>
                                <button className="animation-card">{anim.name}</button>
                            </a>
                            <button className="small-card">{"Rename"}</button>
                            <button className="small-card" id="delete">{"Delete"}</button>
                        </>
                    ))}
                </div>
                )}
        </div>
    );
}