document.getElementById('commentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const comment = document.getElementById('comment').value.trim();

  if (comment.length === 0 || name.length === 0) return;

  const commentBox = document.createElement('div');
  commentBox.className = 'comment-box';
  commentBox.innerHTML = `<strong>${name}:</strong> <p>${comment}</p>`;

  document.getElementById('comments').prepend(commentBox);

  this.reset();
});
