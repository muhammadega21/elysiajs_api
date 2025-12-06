//import prisma client
import prisma from "../../prisma/client";

/**
 * Getting all posts
 */
export async function getPosts() {
  try {
    //get all posts
    const posts = await prisma.post.findMany({ orderBy: { id: "desc" } });

    //return response json
    return {
      success: true,
      message: "List Data Posts!",
      data: posts,
    };
  } catch (e: unknown) {
    console.error(`Error getting posts: ${e}`);
  }
}

/**
 * Creating a post
 */
export async function createPost(options: { title: string; content: string }) {
  try {
    //get title and content
    const { title, content } = options;

    //create data post
    const post = await prisma.post.create({
      data: {
        title: title,
        content: content,
      },
    });

    //return response json
    return {
      success: true,
      message: "Post Created Successfully!",
      data: post,
    };
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : JSON.stringify(e);
    const message =
      errorMessage.length > 200 ? "Content too long" : errorMessage;
    return {
      success: false,
      message,
      data: null,
    };
  }
}
