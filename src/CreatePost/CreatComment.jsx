import React from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

export default function CreateComment({ postId }) {
  const { handleSubmit, register, reset } = useForm();

  async function PostAPi(value) {
    try {
      let { data } = await axios.post(`https://linked-posts.routemisr.com/comments`,{
          content: value.content,
          post: postId
        },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      if (data.message === "success") {
        toast.success("Comment added successfully");
        reset();
        window.location.reload()
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to add comment");
    }
  }

  return (
    <form onSubmit={handleSubmit(PostAPi)}>
      <div className="w-full mb-4 border border-gray-200 rounded-lg bg-gray-50">
        <div className="px-4 py-2 bg-white rounded-t-lg">
          <label htmlFor="comment" className="sr-only">Your comment</label>
          <textarea
            {...register("content")}
            id="comment"
            rows="3"
            className="w-full px-0 text-sm text-gray-900 bg-white border-0 focus:ring-0"
            placeholder="Write a comment..."
            required
          ></textarea>
        </div>
        <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200">
          <button
            type="submit"
            className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800"
          >
            Post comment
          </button>
        </div>
      </div>
    </form>
  );
}