import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

export default function ProfilePage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/posts');
        setPosts(data.filter((p) => p.user?._id === user?._id));
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const handleUpdate = (updatedPost, deletedId) => {
    if (deletedId) {
      setPosts((prev) => prev.filter((p) => p._id !== deletedId));
    } else if (updatedPost) {
      setPosts((prev) =>
        prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-white rounded-xl shadow border p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl mx-auto mb-3">
          {user?.name?.charAt(0).toUpperCase() || '?'}
        </div>
        <h2 className="text-lg font-bold">{user?.name}</h2>
        <p className="text-sm text-gray-400">{user?.email}</p>
        <p className="text-xs text-gray-400 mt-1">
          {posts.length} post{posts.length !== 1 ? 's' : ''}
        </p>
      </div>

      <h3 className="font-semibold text-gray-700">Your Posts</h3>

      {loading ? (
        <Loader />
      ) : posts.length === 0 ? (
        <p className="text-center text-gray-400 py-8">No posts yet.</p>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} onUpdate={handleUpdate} />
        ))
      )}
    </div>
  );
}
