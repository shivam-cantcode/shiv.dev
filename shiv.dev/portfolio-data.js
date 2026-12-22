/*
 * EDIT THIS FILE to update the portfolio content in one place.
 * Project links can be public GitHub URLs, live demo URLs, or both.
 * Leave a link empty ("") to hide that link on the site.
 */
window.PORTFOLIO = {
  profile: {
    firstName: "shivam",
    lastName: "yadav",
    title: "backend & ai engineer",
    location: "new delhi (ist)",
    availability: "open to work",
    bio: [
      "hey! i'm shivam, a backend & ai engineer. i build APIs, search tools and full-stack apps with python, typescript and postgresql.",
      "after hours, i write code that grows flowers. somewhere on this page, a cat knows how to find them.",
      { emphasis: "open to backend and ai roles, interesting problems and occasional cat supervision." },
    ],
    activity: [
      {
        label: "github contributions",
        url: "https://github.com/shivam-cantcode",
        image: "https://ghchart.rshah.org/e23826/shivam-cantcode",
        alt: "GitHub contribution calendar for shivam-cantcode",
      },
    ],
  },
  links: {
    email: "yadav.shivam7389@gmail.com",
    resume: "Shivam-Yadav-Resume.pdf",
    social: [
      {
        label: "github.com/shivam-cantcode",
        url: "https://github.com/shivam-cantcode",
      },
      {
        label: "linkedin.com/in/shivamyadav",
        url: "https://www.linkedin.com/in/shivam-yadav-803b82301/",
      },
    ],
  },
  skills: [
    "react",
    "typescript",
    "next.js",
    "node.js",
    "python",
    "postgresql",
    "tailwind css",
    "docker",
    "aws",
    "git",
    "tensorflow",
    "redis",
    "github",
    "flask",
    "fastApi",
  ],
  projects: [
    {
      name: "Blog CMS",
      description: "One dashboard manages six kinds of content, from posts to uploads. I split eight API routes into services, schemas and mappers so changes to a database record don’t dictate the response a page receives.",
      image: "images/project1.jpg",
      tags: ["next.js", "typescript", "prisma", "postgresql", "nextauth"],
      categories: ["web", "full-stack"],
      github: "",
      live: "https://bloggin-virid.vercel.app/",
    },
    {
      name: "DevOverflow",
      description: "A developer Q&A app built as a guided project. I connected Appwrite sessions, file storage and database records so a signed-in user can attach images, post answers and vote in one place.",
      image: "images/project2.jpg",
      tags: ["next.js", "appwrite", "typescript", "tailwind css"],
      categories: ["web", "full-stack"],
      github: "https://github.com/shivam-cantcode/devoverflow-appwrite",
      live: "",
    },
    {
      name: "Cloudinary SaaS",
      description: "Video files get heavy quickly. I kept the media in Cloudinary and stored metadata in PostgreSQL through Prisma, so the dashboard can show thumbnails and compression stats before a download.",
      image: "images/project3.jpg",
      tags: ["next.js", "clerk", "cloudinary", "prisma", "postgresql"],
      categories: ["web", "full-stack"],
      github: "https://github.com/shivam-cantcode/cloudinary-learning",
      live: "",
    },
    {
      name: "Higanbana",
      description: "A moonlit lily field rendered in Python. I used a depth buffer to keep the petals in order and sampled each frame as ASCII so the flowers stay aligned as the text fades into color.",
      image: "misprints/lily.jpg",
      tags: ["python", "numpy", "numba", "opencv"],
      categories: ["python", "creative"],
      live: "index.html?art=higanbana",
    },
    {
      name: "French Flash Cards",
      description: "A French vocabulary trainer that remembers which words you’ve learned. I used Tkinter to flip each card automatically and Pandas to manage the remaining words.",
      image: "images/project4.jpg",
      tags: ["python", "tkinter", "pandas"],
      categories: ["python", "learning"],
      github: "https://github.com/shivam-cantcode/flash-card-project",
      live: "",
    },
    {
      name: "Project Manager",
      description: "Project members need different permissions. I added JWT authentication and role checks across four API route groups, with MongoDB models for projects, tasks, subtasks, notes, members and users.",
      image: "images/project5.jpg",
      tags: ["react", "express", "mongodb", "node.js", "jwt"],
      categories: ["web", "full-stack"],
      github: "https://github.com/shivam-cantcode/projectmanagement-backend",
      live: "",
    },
  ],
  education: [
    {
      name: "b.tech cse (ai/ml)",
      detail: "mdu rohtak · 2023–present",
    },
  ],
  posts: [],
};
