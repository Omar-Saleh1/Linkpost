import React, { useEffect, useRef } from 'react';
import { initFlowbite } from 'flowbite';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

export default function Option({ ID }) {
  const { handleSubmit, register } = useForm();
  const inputFile = useRef();

  useEffect(() => {
    initFlowbite();
  }, []);

  async function handleDeletePost() {
    try {
      let { data } = await axios.delete(`https://linked-posts.routemisr.com/posts/${ID}`, {
        headers: {
          token: localStorage.getItem('token'),
        },
      });

      if (data.message === 'success') {
        toast.success('Post Deleted Successfully');
        setTimeout(() => {
          window.location.reload();
        }, 500);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error deleting post');
    }
  }

 
  async function handleUpdatePost(value) {
    try {
      let formData = new FormData();
      formData.append('body', value.body);
     {
        formData.append('image', inputFile.current.files[0]);
      }
let { data } = await axios.put(`https://linked-posts.routemisr.com/posts/${ID}`,formData,{
          headers: { token: localStorage.getItem('token') },
        }
      );

      if (data.message === 'success') {
        toast.success('Post Updated Successfully');
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
      toast.error('Error updating post');
    }
  }

  return (
    <>
    
      <button id={'dropdownMenuIconHorizontalButton' + ID} data-dropdown-toggle={'dropdown' + ID} type="button" className="inline-flex items-center p-2 text-sm font-medium text-center text-gray-900 bg-white rounded-lg shadow hover:bg-gray-100 focus:ring-4 focus:outline-none dark:text-white focus:ring-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
      >
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 3"
        >
          <path d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
        </svg>
      </button>

      <div id={'dropdown' + ID} className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600"
      >
        <ul
          className="py-2 text-sm text-gray-700 dark:text-gray-200"
          aria-labelledby={'dropdownMenuIconHorizontalButton' + ID}
        >
          <li>
            <button
              onClick={handleDeletePost}
              className="w-full text-left block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <i className="fa-solid fa-trash-can text-red-600"></i> Delete
            </button>
          </li>
          <li>
            <a
              href="#"
              data-modal-target={'update-modal-' + ID}
              data-modal-toggle={'update-modal-' + ID}
              className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <i className="fa-regular fa-pen-to-square text-green-400"></i> Update
            </a>
          </li>
        </ul>
      </div>
{/*/             MODEL                  */}
      <form onSubmit={handleSubmit(handleUpdatePost)}>
        <div
          id={'update-modal-' + ID}
          tabIndex="-1"
          aria-hidden="true"
          className="hidden fixed inset-0 z-50 flex justify-center items-center bg-black/50"
        >
          <div className="bg-white rounded-lg shadow-lg dark:bg-gray-700 w-full max-w-lg">
            
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-600">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Update Post
              </h3>
              <button
                type="button"
                className="text-gray-400 hover:bg-gray-200 rounded-lg p-2"
                data-modal-hide={'update-modal-' + ID}
              >
                ✕
              </button>
            </div>

            
            <div className="p-4 space-y-4">
              <input
                {...register('body')}
                type="text"
                placeholder="What's on your mind?"
                className="w-full bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor={'file-upload-' + ID}
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-600 dark:hover:bg-gray-500 border-gray-300 dark:border-gray-500"
                >
                  <span className="text-gray-500 dark:text-gray-300">
                    Click or drag to upload image
                  </span>
                  <input
                    ref={inputFile}
                    id={'file-upload-' + ID}
                    type="file"
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            
            <div className="flex justify-end p-4 border-t border-gray-200 dark:border-gray-600">
              <button
                type="submit"
                data-modal-hide={'update-modal-' + ID}
                className="px-5 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                Update
              </button>
              <button
                type="button"
                data-modal-hide={'update-modal-' + ID}
                className="ml-2 px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}