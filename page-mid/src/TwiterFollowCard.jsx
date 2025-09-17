import './TwiterFollowCard.css';
import { useState } from 'react';

export function TwiterFollowCard({ userName, name }) {
    const imageSrc = `https://unavatar.io/${userName}`;

    const state = useState(false);
    const isFollowingState = state[0];
    const setIsFollowingState = state[1];

    return (
        <article className="twiter-follow-card">
            <header className="twiter-follow-card__header">
                <img
                    className="twiter-follow-card__avatar"
                    src={imageSrc}
                    alt="El avatar de usuario"
                />
                <div className="twiter-follow-card__info">
                    <strong>{name}</strong>
                    <span className="twiter-follow-card__info-userName">
                        @{userName}
                    </span>
                </div>
            </header>
            <aside>
                <button className="twiter-follow-card__button" onClick={() => setIsFollowingState(!isFollowingState)}>
                    {isFollowingState ? "Siguiendo" : "Seguir"}
                </button>
            </aside>
        </article>
    );
}