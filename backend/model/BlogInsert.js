import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function blogInsertion({
  blogHeader,
  textAreaOne,
  textAreaTwo,
  imageBlog,
}) {
  const pool = await promisePool;

  const blogInseting = await pool
    .request()
    .input("blogHeader", sql.VarChar, blogHeader)
    .input("textAreaOne", sql.VarChar, textAreaOne)
    .input("textAreaTwo", sql.VarChar, textAreaTwo)
    .input("imageBlog", sql.VarBinary(sql.MAX), imageBlog)
    .query(`INSERT INTO blog (blog_image, blog_header, blog_text_one, blog_text_two, blog_date)
        VALUES 
        (@blogHeader, @textAreaOne, @textAreaTwo, @imageBlog, GETDATE())
        `);
  return blogInseting.recordset[0];
}
