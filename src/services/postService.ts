import api from "./api";

const postService = {
  getPosts: async () => {
    try {
      const response = await api.get("/posts")
      return response.data;
    } catch ( error) {
      console.error("Error fetching posts:", error);
      throw error;
    }
  }
}