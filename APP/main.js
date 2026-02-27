

import { getUsers, getPostsByUser } from './api.js';
import { renderUsers, renderPosts, showAlert, setLoading } from './ui.js';
import { state, applyFilter } from './state.js';

export function init() {
  
  setLoading(true); 
  getUsers()
    .then(users => {
      renderUsers(users);  
      state.selectedUserId = users[0].id; 
      return fetchPostsAndRender(state.selectedUserId); 
    })
    .catch(err => showAlert(err.message)) 
    .finally(() => setLoading(false)); 

  //  Dropdown  
  document.getElementById('usersDropdown').addEventListener('change', e => {
    state.selectedUserId = e.target.value;
    fetchPostsAndRender(state.selectedUserId);
  });

  // search
  document.getElementById('searchInput').addEventListener('input', e => {
    state.searchText = e.target.value;
    const filteredPosts = applyFilter(state.posts, state.searchText);
    renderPosts(filteredPosts);
  });

  // Reload Button
  document.getElementById('reloadBtn').addEventListener('click', () => {
    fetchPostsAndRender(state.selectedUserId);
  });
}

function fetchPostsAndRender(userId) {
  setLoading(true);
  showAlert(''); 
  return getPostsByUser(userId)
    .then(posts => {
      state.posts = posts; 
      const filteredPosts = applyFilter(posts, state.searchText);
      renderPosts(filteredPosts); 
    })
    .catch(err => showAlert(err.message))
    .finally(() => setLoading(false));
}

document.addEventListener('DOMContentLoaded', init);