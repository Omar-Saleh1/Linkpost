import React, { useContext } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import PostSkeleton from '../Loading/Loading';
import CreatePost from '../CreatPost/CreatePost';
import Option from '../Option/Option';
import { UserContext } from '../UseContext/ShareContexstProvider';
import { useQuery } from '@tanstack/react-query';
import CreateComment from '../CreatePost/CreatComment';

export default function Home() {
  const { user } = useContext(UserContext);

  async function getPostApi() {
    let { data } = await axios.get(`https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt`,
      {
        headers: { token: localStorage.getItem('token') },
      }
    );
    return data.posts
  }

  const { data: posts, isError, isLoading, error } = useQuery({
    queryKey: ['news'],
    queryFn: getPostApi,
  });

  return (
    <>
      <CreatePost />

      <div className="w-3/4 mx-auto space-y-8">
        {isLoading ? (<PostSkeleton />) : isError ? (<p className="text-center text-red-500">{error.message}</p>) : posts && posts.length > 0 ? (
          posts.map((post) => {
            let { _id, body, image, user: { name, photo, _id: postUserid }, createdAt, comments,} = post;

            const lastComment = comments[comments.length - 1];
            const Postloginid = user._id;

            return ( <div key={_id} className="rounded-4xl bg-white p-5 shadow-lg space-y-4">
                {/* معلومات المستخدم */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center ">
                    <img
                      className="w-12 h-10 rounded-full"
                      src={photo}
                      alt="User"
                    />
                    <div className="font-medium text-black">
                      <div>{name}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(createdAt).toLocaleDateString()}{' '}
                        {new Date(createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>

                  {postUserid === Postloginid && <Option ID={_id} />}
                </div>

                {/* صورة البوست */}
                {image && ( <div> <img className="w-full rounded-lg"src={image}alt="Post"/> </div>)}

                {/* عدد التعليقات + زر */}
                <div className="bg-zinc-200 flex justify-between">
                  
                  <h5 className="mb-2 text-xl font-bold tracking-tight p-2 text-gray-900">
                    <i className="fa-regular pr-2 fa-comment-dots"></i>
                    {comments.length} comments
                  </h5>
                  <Link
                    to={`/CommentsDetils/${_id}`}
                    className="relative inline-flex items-center p-2 my-2 justify-center mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white dark:text-white"
                  >
                    Read more
                  </Link>
                </div>
                 <CreateComment postId={_id}/>
                {/* محتوى البوست */}
                <p className="text-gray-700">{body}</p>

                {/* آخر تعليق */}
                {lastComment && (
                  <div className="rounded-3xl bg-zinc-300 p-5 shadow-lg space-y-4">
                    <div className="flex items-center gap-4">
                      <img
                        className="w-12 h-12 rounded-full"
                        src={lastComment?.commentCreator.uset?.photo}
                        alt=""
                      />
                      <div className="font-medium text-white">
                        <div>{lastComment?.commentCreator.name}</div>
                        <div className="text-sm text-gray-500">
                          {new Date(
                            lastComment?.createdAt
                          ).toLocaleDateString()}{' '}
                          {new Date(
                            lastComment?.createdAt
                          ).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
         ""
        )}
        
      </div>

    </>
  );
}
  
