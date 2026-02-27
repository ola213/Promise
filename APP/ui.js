
const usersDropdown = document.getElementById('usersDropdown');
const postsContainer = document.getElementById('postsContainer');
const alertContainer = document.getElementById('alertContainer');
const loader = document.getElementById('loader');

export function renderUsers(users) {
  usersDropdown.innerHTML = users
    .map(user => `<option value="${user.id}">${user.name}</option>`)
    .join('');
}

// Cards
export function renderPosts(posts) {
  if (!posts.length) {
    postsContainer.innerHTML = `<div class="alert alert-warning">No posts found.</div>`;
    return;
  }

  postsContainer.innerHTML = posts
    .map(
      post => `
      <div class="col-md-4 mb-3">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.body}</p>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

export function showAlert(message) {
  alertContainer.innerHTML = `<div class="alert alert-danger">${message}</div>`;
}

export function setLoading(isLoading) {
  loader.style.display = isLoading ? 'block' : 'none';
}