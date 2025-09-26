import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseDislikes,
  increaseLikes,
  resetLikeDislike,
} from "../redux/features/like-dislike/likeDislikeSlice";

export default function LikeDislike() {
  const { likes, dislikes } = useSelector((state) => state.likeDislike);

  const dispatch = useDispatch();

  const handleIncreaseLikes = () => {
    dispatch(increaseLikes());
  };
  const handleIncreaseDislikes = () => {
    dispatch(increaseDislikes());
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white shadow-lg max-w-md mx-auto rounded-lg p-8 space-y-4">
        <h1 className="text-2xl font-bold mb-5">Like/Dislike App</h1>
        <div>
          <p>
            Likes: <span className="text-blue-500">{likes}</span>
          </p>
          <p>
            Dislikes: <span className="text-red-500">{dislikes}</span>
          </p>
        </div>
        <div className="space-x-4">
          <button
            onClick={handleIncreaseLikes}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
          >
            Add Like
          </button>
          <button
            onClick={handleIncreaseDislikes}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md"
          >
            Add Dislike
          </button>
          <button
            onClick={() => dispatch(resetLikeDislike())}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-900 text-white rounded-md"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
