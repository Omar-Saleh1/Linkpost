import axios from "axios";
import { useContext, useRef } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../UseContext/ShareContexstProvider";
import toast from "react-hot-toast";

export default function CreatePost({ posts, setPosts }) {
  const { handleSubmit, register, reset } = useForm();
  let { user } = useContext(UserContext);
  let refFile = useRef();

  async function PostAPi(value) {
    try {
      let formdata = new FormData();
      formdata.append("body", value.body);
      formdata.append("image", refFile.current.files[0]);

      let { data } = await axios.post(
        `https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt`,
        formdata,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      if (data.message === "success") {
        toast.success("Post Created Successfully")
        setTimeout(()=>{
          window.location.reload()
        },500)
      }
    } catch (err) {
      console.error(err);
     
    }
  }

  return (
    <form onSubmit={handleSubmit(PostAPi)}>
      <div className="flex items-start justify-center py-10">
        <div className="dark:bg-gray-800 p-4 rounded-lg shadow-md w-full max-w-2xl space-y-3">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Post Something
          </h2>

          <div className="flex items-center gap-3">
            <img
              src={user?.photo}
              alt={user?.name}
              className="w-10 h-10 rounded-full object-cover"
            />

            <input
              {...register("body")}
              type="text"
              placeholder="What's on your mind?"
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <label htmlFor="demo">
              <i className="fa-solid fa-images text-zinc-400 fa-2x"></i>
            </label>
            <input
              ref={refFile}
              type="file"
              accept="image/*"
              className="text-sm hidden"
              id="demo"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-lg py-2 transition"
          >
            Create Post
          </button>
        </div>
      </div>
    </form>
  );
}


