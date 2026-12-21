import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchBlogTexts() {
  const pool = await promisePool;

  const textFetchBlog = await pool
    .request()
    .query(
      `SELECT blog_id, blog_header, blog_text_one, blog_text_two, blog_date FROM blog ORDER BY blog_id DESC`,
    );

  return textFetchBlog.recordset;
}

export async function blogFetchImages(blog_id) {
  const promise = await promisePool;

  const imageFethcBlog = await promise
    .request()
    .input("blog_id", sql.Int, blog_id).query(`SELECT blog_image FROM blog
        WHERE blog_id = @blog_id`);

  return imageFethcBlog.recordset[0]?.blog_image;
}
