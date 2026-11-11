import { blogInsertion } from "../model/BlogInsert.js";

export const controllerBlogFunction = async (req, res) => {
  try {
    const { blogHeader, textAreaOne, textAreaTwo, imageBlog } = req.body;

    if (!blogHeader || !imageBlog) {
      return res.status(404).json({ msg: "Text Header and Blog Image Needed" });
    }
    const imageSplit = imageBlog.split(",")[1];
    const imageConverterBlog = Buffer.from(imageSplit, "base64");

    const postBlog = await blogInsertion({
      blogHeader,
      textAreaOne,
      textAreaTwo,
      imageBlog: imageConverterBlog,
    });

    res.status(201).json({ message: "Posting Blog Success" });
  } catch (error) {
    console.log("Blog Backend Have a Error", error);
    res
      .status(500)
      .json({ msg: "There was a error in the backend, in the blog" });
  }
};
