import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function blogInsertion(blogCreation) {
  const pool = await promisePool;

  const blogInseting = await pool
    .request()
    .input()
    .input()
    .input()
    .input()
    .input()
    .input()
    .query
    (`INSERT INTO (blog_image, blog_header, blog_text_one, blog_text_two, blog_date)
        VALUES ()
        `);
}
