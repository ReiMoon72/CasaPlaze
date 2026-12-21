import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchUserBlog } from "../services/ApiUrl.js";

export const fethcBlog = defineStore("fetchBlogs", () => {
  //State Part
  const blogs = ref({});
  const loader = ref(false);

  //Action Part of the fetching the blogs Parts
  const fetchBlogsItems = async () => {
    loader.value = true;
    try {
      const { data } = await fetchUserBlog.get("/blog");

      blogs.value = data;
    } catch (error) {
      console.log("Error Fething the blogs", error);
    } finally {
      loader.value = false;
    }
  };

  return {
    blogs,
    loader,
    fetchBlogsItems,
  };
});
