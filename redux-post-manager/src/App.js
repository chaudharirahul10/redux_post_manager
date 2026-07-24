import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addPost, deletePost, updatePost } from "./features/postSlice";
import "./App.css";

function App() {
  const posts = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const savePost = () => {
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      dispatch(
        updatePost({
          index: editIndex,
          post: {
            title,
            content,
          },
        })
      );

      setEditIndex(null);
    } else {
      dispatch(
        addPost({
          title,
          content,
        })
      );
    }

    setTitle("");
    setContent("");
  };

  const editPost = (index) => {
    setTitle(posts[index].title);
    setContent(posts[index].content);
    setEditIndex(index);
  };

  return (
    <div className="container">

      <div className="header">
        <h1>📝 Redux Toolkit Post Manager</h1>
        <p>Create, Edit and Manage Your Posts Easily</p>
      </div>

      <div className="form-card">

        <h2>Create New Post</h2>

        <input
          type="text"
          placeholder="Enter Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="6"
          placeholder="Write your post here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button className="add-btn" onClick={savePost}>
          {editIndex !== null ? "Update Post" : "Add Post"}
        </button>

      </div>

      <div className="posts-section">

        <div className="posts-header">
          <h2>Your Posts</h2>

          <span className="count">
            {posts.length} Post{posts.length !== 1 ? "s" : ""}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="empty">
            <h3>No Posts Yet 📭</h3>
            <p>Create your first post using the form above.</p>
          </div>
        ) : (
          posts.map((post, index) => (
            <div className="post-card" key={index}>

              <div className="card-top">
                <h3>{post.title}</h3>
              </div>

              <p>{post.content}</p>

              <div className="button-group">

                <button
                  className="edit-btn"
                  onClick={() => editPost(index)}
                >
                  ✏ Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => dispatch(deletePost(index))}
                >
                  🗑 Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default App;