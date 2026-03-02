document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".novo_post").forEach((post) => {
    const btnLike = post.querySelector(".btn_like");
    const likeCount = post.querySelector(".like_count");
    let likes = 0;

    btnLike.addEventListener("click", () => {
      likes++;
      likeCount.textContent = likes;
    });

    const btnCommentToggle = post.querySelector(".btn_comentario");
    const commentSection = post.querySelector(".comentarios_posts");
    const btnAddComment = post.querySelector(".btn_add_comentario");
    const commentInput = post.querySelector(".comment_input");
    const commentList = post.querySelector(".comment_list");
    let comments = 0;

    btnCommentToggle.addEventListener("click", () => {
      commentSection.style.display =
        commentSection.style.display === "none" ? "block" : "none";
    });

    btnAddComment.addEventListener("click", () => {
      const commentText = commentInput.value.trim();
      if (!commentText) return;

      const li = document.createElement("li");
      li.textContent = commentText;
      commentList.appendChild(li);

      comments++;
      post.querySelector(".comment_count").textContent = comments;
      commentInput.value = "";
    });
  });
});
