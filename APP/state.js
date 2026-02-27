export const state = {
  selectedUserId: null, 
  posts: [],            
  searchText: '',       
};

export function applyFilter(posts, searchText) {
  const q = searchText.trim().toLowerCase();
  if (!q) return posts; // لو مفيش نص بحث، نرجع كل البوستات
  return posts.filter(post => post.title.toLowerCase().includes(q));
}