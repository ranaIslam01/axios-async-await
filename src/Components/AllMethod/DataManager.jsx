import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function DataManager() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPostTitle, setNewPostTitle] = useState('');

  // 1. GET Method (Read data) - Logic remains the same
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(API_URL);
        setPosts(response.data.slice(0, 5));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // 2. POST Method (Create new data) - Logic remains the same
  const handleCreatePost = async (e) => {
    e.preventDefault();
    // ... (omitted for brevity)
    if (!newPostTitle) return;
    try {
      const newPost = { title: newPostTitle, body: 'This is a new post body.', userId: 1 };
      const response = await axios.post(API_URL, newPost);
      setPosts([response.data, ...posts]); 
      setNewPostTitle('');
      alert(`Post Created Successfully with ID: ${response.data.id}`);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  // 3. PUT Method (Update data) - Logic remains the same
  const handleUpdatePost = async (id, currentTitle) => {
    // ... (omitted for brevity)
    const updatedTitle = prompt('Enter new title:', currentTitle);
    if (!updatedTitle) return; 

    try {
      const updatedData = { title: updatedTitle, body: 'Updated body content.', userId: 1 };
      const url = `${API_URL}/${id}`;
      await axios.put(url, updatedData);
      setPosts(posts.map(post => 
        post.id === id ? { ...post, title: updatedTitle } : post
      ));
      alert(`Post ID ${id} Updated.`);
    } catch (error) {
      console.error('Error updating post:', error);
    }
  };

  // 4. DELETE Method (Delete data) - Logic remains the same
  const handleDeletePost = async (id) => {
    // ... (omitted for brevity)
    if (!window.confirm(`Are you sure you want to delete post ID ${id}?`)) return;
    try {
      const url = `${API_URL}/${id}`;
      await axios.delete(url); 
      setPosts(posts.filter(post => post.id !== id));
      alert(`Post ID ${id} Deleted.`);
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  if (loading) {
    return <div className="text-center p-4 text-lg font-semibold">Loading posts...</div>;
  }

  return (
    // Responsive: max-w-4xl (large screens), mx-auto (center), p-4 (small screen padding), md:p-8 (medium screen padding)
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-gray-50 shadow-xl rounded-lg">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Post Management Dashboard</h1>
      
      {/* POST Form Section */}
      <div className="bg-white p-4 mb-6 rounded-lg shadow-md">
        <h2 className="text-lg md:text-xl font-semibold mb-3 text-indigo-600">Create New Post (POST)</h2>
        {/* Responsive: Small screen (sm) uses 'flex-col' (stack), Medium screen (md) uses 'flex-row' (side-by-side) */}
        <form onSubmit={handleCreatePost} className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            placeholder="New Post Title"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <button 
            type="submit"
            // Responsive button width: full width on small screens, auto width on medium screens
            className="w-full md:w-auto px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-150"
          >
            Create Post
          </button>
        </form>
      </div>
      
      <hr className="my-6 border-gray-300" />
      
      {/* GET List Section */}
      <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">Fetched Posts (GET)</h2>
      <div className="space-y-4">
        {posts.map(post => (
          // Responsive: Small screen uses 'flex-col' (stack), Medium screen uses 'flex-row' (side-by-side)
          <div 
            key={post.id} 
            className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition duration-200"
          >
            {/* Post Info */}
            <div className="mb-3 md:mb-0 md:flex-grow">
                <span className="text-xs md:text-sm font-bold text-indigo-500 mr-2">ID {post.id}:</span>
                <span className="text-base md:text-lg font-medium text-gray-800">{post.title}</span>
            </div>
            
            {/* Action Buttons */}
            {/* Responsive: Buttons take full width on small screens, stack vertically */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-2">
              <button 
                onClick={() => handleUpdatePost(post.id, post.title)} 
                className="w-full md:w-auto px-3 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
              >
                Update (PUT)
              </button>
              <button 
                onClick={() => handleDeletePost(post.id)} 
                className="w-full md:w-auto px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete (DELETE)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataManager;