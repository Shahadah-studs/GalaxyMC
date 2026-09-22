const USERS = 'galaxymc-users'
const POSTS = 'galaxymc-posts'
const CURRENT = 'galaxymc-current-user'

export const starterPosts = [
  { id: 'welcome', title: 'Welcome to GalaxyMC', body: 'Share your builds, resource packs, mod ideas, and Minecraft adventures with the community.', author: 'GalaxyMC', username: 'galaxymc', createdAt: new Date().toISOString(), reactions: [], comments: [] },
  { id: 'showcase', title: 'Show off your latest build', body: 'What are you building this week? Drop a screenshot or tell us about your survival world.', author: 'AlexBlock', username: 'alexblock', createdAt: new Date(Date.now() - 3600000).toISOString(), reactions: [], comments: [] }
]

export function read(key, fallback) { if (typeof window === 'undefined') return fallback; try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback } }
export function write(key, value) { if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(value)) }
export function getUsers() { return read(USERS, []) }
export function getPosts() { return read(POSTS, starterPosts) }
export function savePosts(posts) { write(POSTS, posts) }
export function getCurrentUser() { return read(CURRENT, null) }
export function setCurrentUser(user) { if (user) write(CURRENT, user); else localStorage.removeItem(CURRENT) }
export function createUser({ username, email, password }) { const users = getUsers(); if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) throw new Error('That username is already taken.'); if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error('That email is already registered.'); const user = { id: `user-${Date.now()}`, username, email, password, bio: 'Minecraft player and creator.', createdAt: new Date().toISOString() }; write(USERS, [...users, user]); return user }
export function login(email, password) { const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password); if (!user) throw new Error('Email or password is incorrect.'); return user }
export const initials = name => (name || 'G').slice(0, 1).toUpperCase()
