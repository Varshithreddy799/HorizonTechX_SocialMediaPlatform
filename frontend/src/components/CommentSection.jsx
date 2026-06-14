import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function CommentSection({ post, onUpdate }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    try {
      const { data } = await api.post(`/posts/${post._id}/comment`, { text });
      onUpdate(data);
      setText('');
    } catch {
      // ignore
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      const { data } = await api.delete(
        `/posts/${post._id}/comment/${commentId}`
      );
      onUpdate(data);
    } catch {
      // ignore
    }
  };

  return (
    <div className="border-t pt-3 mt-3 space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={submitting || !text.trim()}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
        >
          Post
        </button>
      </form>

      {post.comments?.length === 0 && (
        <p className="text-xs text-gray-400">No comments yet.</p>
      )}

      {post.comments?.map((c) => (
        <div key={c._id} className="flex items-start gap-2">
          <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-semibold text-xs shrink-0">
            {c.user?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold">{c.user?.name}</span>
              <span className="text-[10px] text-gray-400">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
              {user?._id === c.user?._id && (
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  className="ml-auto text-gray-400 hover:text-red-500"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <p className="text-xs text-gray-700">{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
