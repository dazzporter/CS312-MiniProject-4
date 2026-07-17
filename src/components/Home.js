import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogPostForm from './BlogPostForm';
import PostList from './PostList';
import axios from 'axios';
import './Home.css';

const Home = ({ user, onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/blogs');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      const response = await axios.post('http://localhost:8000/api/blogs', {
        ...postData,
        author_id: user.user_id,
        author_name: user.name
      });
      setPosts([response.data, ...posts]);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleUpdatePost = async (postData) => {
    try {
      const response = await axios.put(`http://localhost:8000/api/blogs/${editingPost.id}`, {
        ...postData,
        author_id: user.user_id
      });
      setPosts(posts.map(post => 
        post.id === editingPost.id ? response.data : post
      ));
      setEditingPost(null);
    } catch (error) {
      console.error('Error updating post:', error);
      alert(error.response?.data?.error || 'Failed to update post');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await axios.delete(`http://localhost:8000/api/blogs/${postId}`, {
        data: { author_id: user.user_id }
      });
      setPosts(posts.filter(post => post.id !== postId));
    } catch (error) {
      console.error('Error deleting post:', error);
      alert(error.response?.data?.error || 'Failed to delete post');
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/signin');
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Blog Application</h1>
        <div className="user-info">
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </header>
      
      <div className="home-content">
        <div className="form-section">
          {editingPost ? (
            <BlogPostForm 
              onSubmit={handleUpdatePost}
              onCancel={handleCancelEdit}
              initialData={editingPost}
              isEdit={true}
            />
          ) : (
            <BlogPostForm onSubmit={handleCreatePost} />
          )}
        </div>
        
        <div className="posts-section">
          <PostList 
            posts={posts}
            onEdit={handleEditPost}
            onDelete={handleDeletePost}
            currentUserId={user.user_id}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
