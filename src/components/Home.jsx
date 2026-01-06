import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PostCard from './PostCard';
import Loading from './Loading';
import './Home.css';

const Home = () => {
  const { items, loading, error } = useSelector((state) => state.posts);

  if (loading) {
    return (
      <div className="home-container">
        <h1>Posts</h1>
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-container">
        <h1>Posts</h1>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <h1>Posts</h1>
      <div className="posts-grid">
        {items.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Home;