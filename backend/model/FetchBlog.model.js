import sql from "mssql";
import { promisePool } from "../db/Database.js";

//For Text Fetching 
export async function fetchingBlogs() {
  const pool = await promisePool;

  const fetchBlogText = await pool
    .request()
    .query(
      `SELECT blog_id, blog_header, blog_text_one, blog_text_two, blog_date FROM blog ORDER BY blog_id DESC`,
    );

  return fetchBlogText.recordset;
}

//For Image Fetching Image
export async function imageBlogFetching(blog_id) {
  const pool = await promisePool;

  const blogImageFetch = await pool.request().input("blog_id", sql.Int, blog_id)
    .query(`SELECT blog_image FROM blog
        WHERE blog_id = @blog_id
        `);

        return blogImageFetch.recordset[0]?.blog_image;
}
