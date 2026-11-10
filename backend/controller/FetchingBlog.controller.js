import { fetchingBlogs, imageBlogFetching } from "../model/FetchBlog.model.js";

//For The Blog Text
export async function textFetching(req, res) {
  try {
    const blogFetch = await fetchingBlogs();
    res.json(blogFetch);
  } catch (error) {
    console.log("Error In Fetching The Blogs", error);
    res.status(500).json({ message: "Error In Fetching The Blogs" });
  }
}

//For The Image Fetching

export async function imageBLogFetchingNow(req, res) {
  try {
    const imageBlog = await imageBlogFetching(Number(req.params.blog_id));
    if (!imageBlog) {
      return res
        .status(404)
        .json({ message: "Image Blog Cannot Fetch, Having A Problem" });
    }
    res.set("Content-Type", "image/png");
    res.send(imageBlog);
  } catch (error) {
    console.log("Error In Fetching The Image in Blog", error);
    res.status(500).json({ mesage: "Error In Fetching The Image Blog" });
  }
}
