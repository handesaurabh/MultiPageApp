import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
  const [showFullBody, setShowFullBody] = useState(false);
  const [showFullTitle, setShowFullTitle] = useState(false);
  
  const MAX_TITLE_LENGTH = 50;
  const MAX_BODY_LENGTH = 100;

  const toggleTitle = () => {
    setShowFullTitle(!showFullTitle);
  };

  const toggleBody = () => {
    setShowFullBody(!showFullBody);
  };

  const renderTitle = () => {
    if (post.title.length <= MAX_TITLE_LENGTH || showFullTitle) {
      return <h3 className="post-title">{post.title}</h3>;
    }
    
    return (
      <h3 className="post-title">
        {post.title.substring(0, MAX_TITLE_LENGTH)}...
        <button className="read-more-btn" onClick={toggleTitle}>Read More</button>
      </h3>
    );
  };

  const renderBody = () => {
    if (post.body.length <= MAX_BODY_LENGTH || showFullBody) {
      return <p className="post-body">{post.body}</p>;
    }
    
    return (
      <p className="post-body">
        {post.body.substring(0, MAX_BODY_LENGTH)}...
        <button className="read-more-btn" onClick={toggleBody}>Read More</button>
      </p>
    );
  };

  return (
    <Link to={`/item/${post.id}`} className="post-card-link">
      <div className="post-card">
        <img 
          src={`https://picsum.photos/200?random=${post.id}`} 
          alt={`Post ${post.id}`}
          className="post-image"
        />
        <div className="post-content">
          {renderTitle()}
          {renderBody()}
          <div className="post-user">User ID: {post.userId}</div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;