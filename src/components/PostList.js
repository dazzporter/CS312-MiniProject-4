import React from 'react';
import './PostList.css';

const PostList = ({ posts, onEdit, onDelete, currentUserId }) => {
  if (posts.length === 0) {
    return (
      <div className="post-list">
        <h2>All Posts</h2>
        <p className="no-posts">No posts yet. Create your first post!</p>
      </div>
    );
  }

  return (
    <div className="post-list">
      <h2>All Posts</h2>
      <div className="posts">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <h3 className="post-title">{post.title}</h3>
              <span className="post-author">by {post.author_name}</span>
            </div>
            <p className="post-body">{post.body}</p>
            <div className="post-footer">
              <span className="post-date">
                {new Date(post.created_at).toLocaleDateString()}
              </span>
              {post.author_id === currentUserId && (
                <div className="post-actions">
                  <button 
                    onClick={() => onEdit(post)} 
                    className="btn-edit"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDelete(post.id)} 
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
