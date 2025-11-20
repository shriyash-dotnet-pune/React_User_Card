import React, { useState } from "react";
import '../App.css'; // keep styles in App.css or import a separate CSS file

export default function UserProfileCard({ name = 'Anonymous', role = 'Member', picture }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing(prev => !prev);
  };

  const avatar = picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff&size=128`;

  return (
    <article className="profile-card" aria-label={`Profile card for ${name}`}>
      <div className="profile-left">
        <img className="profile-avatar" src={avatar} alt={`${name} avatar`} />
      </div>

      <div className="profile-right">
        <div className="profile-header">
          <h2 className="profile-name">{name}</h2>
          <span className="profile-role">{role}</span>
        </div>

        <p className="profile-bio">Welcome back, {name}. This is your profile summary.</p>

        <div className="profile-actions">
          <button
            className={`btn ${isFollowing ? 'btn-unfollow' : 'btn-follow'}`}
            onClick={toggleFollow}
            aria-pressed={isFollowing}
          >
            {isFollowing ? 'Unfollow' : 'Follow'}
          </button>

          <button className="btn btn-message" onClick={() => alert(`Message sent to ${name}`)}>
            Message
          </button>
        </div>
      </div>
    </article>
  );
}
