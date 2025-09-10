import React from "react";
import { GrAdd } from "react-icons/gr";
import { FaHeart } from "react-icons/fa";



const BlogCard = ({blog}) => {
  return (
    <div className="h-[450px] w-[300px] shadow-2xl relative border-light-border dark:border-dark-border border-2 border-dashed transition-all duration-300 text-light-text-primary dark:text-dark-text-primary">
      <div className=" p-2 absolute h-[100%] w-full flex flex-col justify-between bg-light-surface dark:bg-dark-surface">
        <img
          src={blog.imageUrl}
          className="h-[60%] rounded-xl bg-amber-200 object-cover"
        ></img>

        <h4 className="text-xl font-semibold ">{blog.title}</h4>
        <div className="flex justify-between items-center text-light-text-secondary dark:text-dark-text-secondary">
          <p className="text-lg font-bold">{blog.username}</p>
          <p className="text-xs">{blog.date}</p>
        </div>
        <div>
          <div className="flex justify-between">
            <p>{blog.category}</p>
            <div className="flex gap-2 justify-center items-center text-sm rounded-2xl bg-black px-2">
              <p className="text-dark-text-primary">{blog.likes}</p>
              <FaHeart className="text-light-accent-red"/>
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap text-sm">
          {blog.tags.map((tag, idx) => {
            return (
              <div className="bg-dark-surface dark:bg-light-surface text-dark-text-secondary dark:text-light-text-primary px-3 rounded-full text-center">
                {tag}
              </div>
            );
          })}
        </div>
      </div>

      <GrAdd className="absolute -translate-[50%] top-0 left-0 text-2xl" />
      <GrAdd className="absolute translate-[50%] bottom-0 right-0 text-2xl" />
      <GrAdd className="absolute -translate-x-[50%] translate-y-[50%] bottom-0 left-0 text-2xl" />
      <GrAdd className="absolute translate-x-[50%] -translate-y-[50%] top-0 right-0 text-2xl" />
    </div>
  );
};

export default BlogCard;
