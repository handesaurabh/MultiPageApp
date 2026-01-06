import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './store/postsSlice';
import Home from './components/Home';
import Detail from './components/Detail';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (error) {
    return (
      <Router>
        <div className="app">
          <div className="error-container">
            <h1>Error</h1>
            <p>Failed to load posts: {error}</p>
            <button onClick={() => dispatch(fetchPosts())}>Retry</button>
          </div>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/item/:id" element={<Detail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
