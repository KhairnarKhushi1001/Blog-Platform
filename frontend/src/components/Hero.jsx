import React from "react";
import { MdArrowOutward } from "react-icons/md";

const Hero = () => {
  return (
    <section className="min-h-screen w-full flex flex-col p-2 dark:bg-dark-background bg-light-background text-light-text-primary dark:text-dark-text-primary pt-30 transition-all duration-300 ">
      <div className="flex text-8xl w-full mt-5 font-bold gap-5">
        <h1>YOUR VOICE,</h1>
        <h1>YOUR SPACE</h1>
      </div>

      <div className="flex w-full h-full">
        <div className="w-[60%]">
          <div>
            <h3 className="text-6xl font-semibold mt-20">
              Share Stories. Spark Ideas. Shape the Future.
            </h3>
          </div>

          <p className="w-[80%] text-2xl mt-5 text-light-text-secondary dark:text-dark-text-secondary transition-all duration-300 ">
            A modern blogging platform built for creators, dreamers, and
            thinkers. Whether you want to share knowledge, document your
            journey, or inspire the world — this is where your words matter.
          </p>

          <div className="mt-25 flex gap-4">
            <div className="bg-light-accent-red cursor-pointer px-5 py-2 rounded-lg text-2xl flex gap-2 justify-center items-center  ">
              <p>Start Reading </p>
              <MdArrowOutward />
            </div>
            <div className="bg-light-accent-red cursor-pointer px-5 py-2 rounded-lg text-2xl flex gap-2 justify-center items-center  ">
              <p>Write your first blog</p>
              <MdArrowOutward />
            </div>
          </div>
        </div>

        <div className="relative w-[40%]">
          <svg
            viewBox="0 0 170 187"
            fill="#D9D9D9"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute z-0 w-150 -left-10"
          >
            <path d="M170 61C170 113.191 138.019 186.5 85 186.5C31.9807 186.5 0.5 153.191 0.5 101C0.5 48.8091 7.99998 26 79 4.99996C135.5 -6 170 1.99996 170 61Z" />
          </svg>

          <div className="absolute top-5">
            <img src="/art.png" alt="img" />
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center h-15 w-15 left-[50%] absolute bottom-10 transition-all duration-300 bg-dark-background dark:bg-light-background text-dark-text-primary dark:text-light-text-primary rounded-full">
        <MdArrowOutward className=" rotate-135 text-5xl font-bold" />
      </div>
    </section>
  );
};

export default Hero;
