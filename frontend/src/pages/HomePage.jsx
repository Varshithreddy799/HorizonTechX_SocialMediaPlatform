import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [posting, setPosting] = useState(false);

  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await api.get('/posts');
      setPosts(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!text.trim() || posting) return;
    setPosting(true);
    try {
      const { data } = await api.post('/posts', { text });
      setPosts([data, ...posts]);
      setText('');
    } catch {
      // ignore
    } finally {
      setPosting(false);
    }
  };

  const handleUpdate = (updatedPost, deletedId) => {
    if (deletedId) {
      setPosts((prev) => prev.filter((p) => p._id !== deletedId));
    } else if (updatedPost) {
      setPosts((prev) =>
        prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
      );
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
      <form
        onSubmit={handleCreatePost}
        className="bg-white rounded-xl shadow border p-4 space-y-3"
      >
        <textarea
          className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
          rows={3}
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
        />
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">{text.length}/1000</span>
          <button
            type="submit"
            disabled={posting || !text.trim()}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
          >
            {posting ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>

      {posts.length === 0 && (
        <p className="text-center text-gray-400 py-12">
          No posts yet. Be the first to post!
        </p>
      )}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} onUpdate={handleUpdate} />
      ))}
    </div>
  );
}
