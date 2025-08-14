import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import toast from "react-hot-toast"
import PostSkeleton from "../Loading/Loading"

export default function CommentsDetails() {
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [post, setPost] = useState(null)

  useEffect(() => {
    fetchPostDetails()
  }, [])

  async function fetchPostDetails() {
    try {
      setLoading(true)
      const { data } = await axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
        headers: {
          token: localStorage.getItem("token")
          
        }
        
      })
        if (data.message === "success")
        {
           setPost(data.post) 
        }
      console.log(data) 
     
    } catch (err) {
      toast.error("حدث خطأ أثناء جلب البيانات")
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {loading ? (<PostSkeleton />) : post ? (
        <div className="rounded-4xl bg-white p-5 shadow-lg space-y-4">
          {/* معلومات المستخدم */}
          <div className="flex items-center gap-4 ">
            <img className="w-12 h-10 rounded-full" src={post.user.photo} alt="User" />
            <div className="font-medium text-black">
              <div>{post.user.name}</div>
              <div className="text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* صورة البوست */}
          {post.image && (
            <div>
              <img className="w-full rounded-lg" src={post.image} alt="Post" />
            </div>
          )}

          {/* عدد التعليقات */}
          <div className="bg-zinc-200 flex justify-between">
            <h5 className="mb-2 text-xl font-bold tracking-tight p-2 text-gray-900">
              <i className="fa-regular pr-2 fa-comment-dots"></i>{post.comments.length} comments
            </h5>
          </div>

          {/* محتوى البوست */}
          <p className="text-gray-700">{post.body}</p>

          {/* التعليقات */}
          <div className="mt-4 space-y-4">
            {post.comments.map((comment) => (
              <div key={comment._id} className="flex items-start gap-4 bg-gray-100 p-3 rounded-md">
                <img className="w-10 h-10 rounded-full" src={comment.commentCreator.photo} alt="User" />
                <div className="text-sm">
                  <div className="font-semibold text-black">{comment.commentCreator.name}</div>
                  <div className="text-xs text-gray-500 mb-1">
                    {new Date(comment.createdAt).toLocaleDateString()} {new Date(comment.createdAt).toLocaleTimeString()}
                  </div>
                  <p className="text-gray-800">{comment.comment}</p>
                </div>
              </div>
            ))}
          </div> </div>) : (
    ""
      )}
    </div>
  )
}





