import { useState, useEffect } from 'react';
import api from '../api/axios';
import PostCard from '../components/PostCard';
import UserCard from '../components/UserCard';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [allPosts, setAllPosts] = useState([]);
  const [results, setResults] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/posts');
        setAllPosts(data);
      } catch {
        // ignore
      }
    })();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.toLowerCase().trim();
    if (!q) return;

    const matchingPosts = allPosts.filter(
      (p) =>
        p.text.toLowerCase().includes(q) ||
        p.user?.name?.toLowerCase().includes(q)
    );

    const userIds = new Set();
    const matchingUsers = [];
    allPosts.forEach((p) => {
      if (
        p.user?.name?.toLowerCase().includes(q) &&
        !userIds.has(p.user._id)
      ) {
        userIds.add(p.user._id);
        matchingUsers.push(p.user);
      }
    });

    setResults({ posts: matchingPosts, users: matchingUsers, query: q });
    setSearched(true);
  };

  const handleUpdate = (updatedPost, deletedId) => {
    if (deletedId) {
      setResults((prev) => ({
        ...prev,
        posts: prev.posts.filter((p) => p._id !== deletedId),
      }));
      setAllPosts((prev) => prev.filter((p) => p._id !== deletedId));
    } else if (updatedPost) {
      setResults((prev) => ({
        ...prev,
        posts: prev.posts.map((p) =>
          p._id === updatedPost._id ? updatedPost : p
        ),
      }));
      setAllPosts((prev) =>
        prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          className="flex-1 border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          type="text"
          placeholder="Search posts or users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
        >
          Search
        </button>
      </form>

      {!searched && (
        <p className="text-center text-gray-400 py-12">
          Search for posts by text or users by name.
        </p>
      )}

      {searched && results.posts.length === 0 && results.users.length === 0 && (
        <p className="text-center text-gray-400 py-8">
          No results for &ldquo;{results.query}&rdquo;
        </p>
      )}

      {results?.users?.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">
            Users
          </h3>
          {results.users.map((u) => (
            <UserCard key={u._id} user={u} />
          ))}
        </div>
      )}

      {results?.posts?.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">
            Posts ({results.posts.length})
          </h3>
          {results.posts.map((post) => (
            <PostCard key={post._id} post={post} onUpdate={handleUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}
