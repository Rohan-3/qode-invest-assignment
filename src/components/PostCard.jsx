import React from 'react';

const PostCard = ({ posts }) => {
  const truncateText = (text, limit) => {
    const words = text.split(" ");
    if (words.length <= limit) return text;
    return words.slice(0, limit).join(" ") + "...";
  };

  return (
    <>
    <h1 className="mb-6 text-xl font-bold ">Latest Posts</h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

      {posts.map((post) => (
        <div 
          key={post.key} 
          className="flex flex-col justify-between p-6 rounded-lg  hover:shadow-md transition-shadow duration-300 w-full"
        >
          <div>
            <p className="text-sm text-gray-500">{post.date}</p>
            <h2 className=" mt-2 mb-4 text-[16px] font-semibold">{post.title}</h2>
            <p className="mb-4 text-gray-700 text-[14px] ">{truncateText(post.text,40)}</p>
          </div>
          <span className="text-blue-600 text-[14px] font-medium cursor-pointer">{post.footerText}</span>
        </div>
      ))}
    </div>
    </>

  );
}

export default PostCard;
