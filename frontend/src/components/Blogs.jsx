import React, { useRef, useEffect } from "react";
import BlogCard from "./BlogCard";
import { FaHeart } from "react-icons/fa";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";
import { useState } from "react";
import axios from "axios";

// export const blogs = [
//   {
//     title: "The Rise of Artificial Intelligence",
//     description:
//       "Exploring how AI is transforming industries from healthcare to finance and what the future holds.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
//     username: "JohnDoe",
//     category: "Tech",
//     tags: ["AI", "Machine Learning", "Future"],
//     date: "2025-09-07",
//     likes: 245,
//   },
//   {
//     title: "10 Best Places to Visit in Japan",
//     description:
//       "A travel guide to Japan’s most beautiful destinations, from Tokyo to Kyoto.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1200&q=80",
//     username: "TravelWithAnna",
//     category: "Travel",
//     tags: ["Japan", "Adventure", "Culture", "Asia"],
//     date: "2025-08-29",
//     likes: 178,
//   },
//   {
//     title: "Mastering React for Frontend Development",
//     description:
//       "Why React is the most popular frontend library and how you can become a pro developer.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
//     username: "CodeMaster",
//     category: "Tech",
//     tags: ["React", "JavaScript", "Frontend"],
//     date: "2025-09-01",
//     likes: 310,
//   },
//   {
//     title: "Healthy Breakfast Ideas for Busy Mornings",
//     description:
//       "Quick, delicious, and nutritious breakfast recipes to start your day right.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
//     username: "FoodieJane",
//     category: "Food",
//     tags: ["Health", "Recipes", "Nutrition"],
//     date: "2025-09-03",
//     likes: 122,
//   },
//   {
//     title: "Building a Startup from Scratch",
//     description:
//       "Lessons learned from entrepreneurs who turned their ideas into billion-dollar companies.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
//     username: "StartupGuy",
//     category: "Business",
//     tags: ["Entrepreneurship", "Startup", "Growth"],
//     date: "2025-08-20",
//     likes: 199,
//   },
//   {
//     title: "Top 5 Programming Languages in 2025",
//     description:
//       "Which languages are dominating the tech world and why you should learn them.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
//     username: "TechGuru",
//     category: "Tech",
//     tags: ["Programming", "Languages", "Coding", "Trends"],
//     date: "2025-09-05",
//     likes: 405,
//   },
//   {
//     title: "Exploring the Beauty of the Swiss Alps",
//     description:
//       "A travel diary capturing the stunning landscapes of Switzerland.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
//     username: "NatureLover",
//     category: "Travel",
//     tags: ["Switzerland", "Mountains", "Nature"],
//     date: "2025-08-15",
//     likes: 162,
//   },
//   {
//     title: "Minimalist Living: Less is More",
//     description:
//       "How minimalism can help you live a stress-free and focused life.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
//     username: "LifeCoach",
//     category: "Lifestyle",
//     tags: ["Minimalism", "Lifestyle", "Productivity"],
//     date: "2025-09-02",
//     likes: 220,
//   },
// ];

const blogCategories = [
  {
    title: "Fashion & Beauty",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=720&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }, // image 1
  {
    title: "Technology",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }, // image 2
  {
    title: "Business & Startups",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }, // image 3
  {
    title: "Lifestyle",
    imageUrl:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=799&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }, // image 4
  // Additional categories with placeholder URLs
  {
    title: "Food & Recipes",
    imageUrl:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=710&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Health & Fitness",
    imageUrl:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Personal Finance",
    imageUrl:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Education & Learning",
    imageUrl:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Travel",
    imageUrl:
      "https://images.unsplash.com/photo-1571215938737-f1acfa6a631f?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Marketing & SEO",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1684179641331-e89c6320b6a9?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const featureBlog = {
  title: "The Future of Remote Work",
  description:
    "Why remote work is here to stay and how companies are adapting.",
  imageUrl:
    "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=80",
  username: "WorkFromHome",
  category: "Business",
  tags: ["Remote Work", "Productivity", "Future"],
  date: "2025-08-25",
  likes: 287,
};

const Blogs = () => {
  const marqueeRef = useRef(null);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get("http://localhost:5000/api/v1/blogs?limit=8");
      console.log(response.data.data);
      setBlogs(response.data.data);
    }
    fetchData();
  }, []);

  useGSAP(() => {
    const el = marqueeRef.current;
    gsap.to(el, {
      xPercent: -50,
      repeat: -1,
      ease: "linear",
      duration: 50,
    });
  }, []);

  return (
    <section
      id="blogs"
      className="pt-35 min-h-screen w-full flex flex-col p-2 flex-wrap dark:bg-dark-background bg-light-background text-light-text-primary dark:text-dark-text-primary transition-all duration-300 "
    >
      <h2 className="text-5xl font-extrabold mb-10 mt-5 self-center-safe ">
        Blogs
      </h2>

      <div className="w-full h-170 flex gap-2 justify-between border mb-5 overflow-hidden rounded-2xl bg-dark-background dark:bg-light-background transition-all duration-300">
        <div className="w-[60%] flex h-full flex-col gap-2 p-2 dark:text-light-text-primary text-dark-text-primary transition-all duration-300">
          <p className="text-2xl font-semibold ">Featured</p>

          <div className="relative rounded-xl w-full h-full overflow-hidden ">
            <div className="absolute flex flex-col justify-between top-0 left-0 h-full w-full z-2 bg-linear-to-t from-10% from-dark-background ">
              <div className="flex gap-2 justify-center items-center w-fit m-4 text-sm rounded-2xl bg-dark-background px-4 py-2">
                <p className="text-dark-text-primary text-lg">
                  {featureBlog.likes}
                </p>
                <FaHeart className="text-light-accent-red text-lg" />
              </div>

              <div className="flex flex-col justify-between w-full h-40 p-5">
                <h1 className="text-dark-text-primary text-4xl">
                  {featureBlog.title}
                </h1>
                <div className="flex justify-between items-center text-dark-text-secondary">
                  <p className="text-lg font-bold">{featureBlog.username}</p>
                  <p className="text-md">{featureBlog.date}</p>
                </div>

                <div className="flex justify-between items-center text-dark-text-secondary">
                  <p>{featureBlog.category}</p>
                  <div className="flex gap-2 text-sm ">
                    {featureBlog.tags.map((tag, idx) => {
                      return (
                        <div className="bg-dark-surface dark:bg-light-surface text-dark-text-secondary dark:text-light-text-primary px-3 rounded-full text-center">
                          {tag}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <img
              className="absolute top-0 left-0 w-full h-full object-cover"
              src={featureBlog.imageUrl}
              alt=""
            />
          </div>
        </div>

        <div className="w-[40%] flex flex-col dark:text-light-text-primary p-2 text-dark-text-primary transition-all duration-300 ">
          <p className="text-2xl font-semibold ">Categories</p>

          <div className="grid w-full h-[70%] grid-cols-5 grid-rows-5 gap-3">
            <div className="relative rounded-md overflow-hidden col-start-1 col-end-2 row-start-1 row-end-4 bg-red-200">
              <p className="p-2 bottom-0 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10">
                {blogCategories[0].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[0].imageUrl}
                alt=""
              />
            </div>

            <div className="relative rounded-md overflow-hidden col-start-2 col-end-4 row-start-1 row-end-3 bg-red-400">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[1].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[1].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-2 col-end-5 row-start-3 row-end-4 bg-red-500">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[2].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[2].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-4 col-end-5 row-start-1 row-end-3 bg-red-600">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[3].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[3].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-5 col-end-6 row-start-1 row-end-5 bg-red-800">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[4].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[4].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-3 col-end-5 row-start-4 row-end-5 bg-blue-200">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[5].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[5].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-1 col-end-3 row-start-5 row-end-6 bg-blue-300">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[6].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[6].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-1 col-end-3 row-start-4 row-end-5 bg-blue-400">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[7].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[7].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-3 col-end-4 row-start-5 row-end-6 bg-blue-500">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[8].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[8].imageUrl}
                alt=""
              />
            </div>
            <div className="relative rounded-md overflow-hidden col-start-4 col-end-6 row-start-5 row-end-6 bg-blue-600">
              <p className="p-2 w-fit bg-dark-background dark:bg-light-background rounded-tr-md absolute z-10 bottom-0">
                {blogCategories[9].title}
              </p>
              <img
                className="object-cover h-full w-full absolute"
                src={blogCategories[9].imageUrl}
                alt=""
              />
            </div>
          </div>

          <div className="h-[35%] w-full flex mask-l-from-0 mask-r-from-0 items-center overflow-hidden whitespace-nowrap">
            <div
              ref={marqueeRef}
              className="flex w-max text-9xl font-bold uppercase gap-20"
            >
              <span>
                write, draft, share, posts, ideas, words, notes, topic, media,
                story, spark, blogs, trend, voice, quotes, reader, author,
                publish, review, online
              </span>
              <span>
                write, draft, share, posts, ideas, words, notes, topic, media,
                story, spark, blogs, trend, voice, quotes, reader, author,
                publish, review, online
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-20 mt-10 justify-center">
        {blogs.map((blog, id) => {
          return <BlogCard key={id} blog={blog} />;
        })}
      </div>
      <div className="bg-light-accent-red cursor-pointer px-5 py-2 w-fit self-center-safe mt-10 rounded-lg text-2xl flex gap-2 justify-center items-center  ">
        <p>Explore more Blogs</p>
        <MdArrowOutward />
      </div>
    </section>
  );
};

export default Blogs;
