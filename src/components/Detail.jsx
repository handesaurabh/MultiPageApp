import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedPost, clearSelectedPost } from '../store/postsSlice';
import Loading from './Loading';
import './Detail.css';

const Detail = () => {
  const { id } = useParams();
  const { items, selectedPost, loading } = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  useEffect(() => {
    // Find the post with the matching id
    if (items.length > 0) {
      const post = items.find(item => item.id === parseInt(id));
      if (post) {
        dispatch(setSelectedPost(post));
      }
    }
    
    // Clean up on unmount
    return () => {
      dispatch(clearSelectedPost());
    };
  }, [id, items, dispatch]);

  if (loading && !selectedPost) {
    return (
      <div className="detail-container">
        <div className="back-link">
          <Link to="/">← Back to Posts</Link>
        </div>
        <Loading />
      </div>
    );
  }

  if (!selectedPost) {
    return (
      <div className="detail-container">
        <div className="back-link">
          <Link to="/">← Back to Posts</Link>
        </div>
        <div className="error">Post not found</div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="back-link">
        <Link to="/">← Back to Posts</Link>
      </div>
      
      <div className="detail-content">
        <img 
          src={`https://picsum.photos/200?random=${selectedPost.id}`} 
          alt={`Post ${selectedPost.id}`}
          className="detail-image"
        />
        <h1 className="detail-title">{selectedPost.title}</h1>
        <div className="post-meta">
          <span className="user-id">User ID: {selectedPost.userId}</span>
          <span className="post-id">Post ID: {selectedPost.id}</span>
        </div>
        <div className="detail-body">{selectedPost.body}</div>
      </div>
    </div>
  );
};

export default Detail;