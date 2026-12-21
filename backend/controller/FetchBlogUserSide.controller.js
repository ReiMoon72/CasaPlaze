import {
  blogFetchImages,
  fetchBlogTexts,
} from "../model/FetchBlogUserSide.model.js";

export async function blogControllerFetchText(req, res) {
  try {
    const blogFetchAwait = await fetchBlogTexts();

    if (!fetchBlogTexts) {
      return res.status(404).json({ msg: "No Blog Fetch" });
    }
    res.json(blogFetchAwait);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error In Fetching The Blogs" });
  }
}

export async function blogControllerFetchImage(req, res) {
  try {
    const blogFetchAwaitImage = await blogFetchImages(
      Number(req.params.blog_id),
    );

    if (!blogFetchAwaitImage) {
      return res
        .status(404)
        .json({ msg: "Image Blog Cannot Fetch, Having A Problem" });
    }
    res.set("Content-Type", "image/png");
    res.send(blogFetchAwaitImage);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error In Fetching The Blogs" });
  }
}
