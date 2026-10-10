const USERS = 'galaxymc-users'
const POSTS = 'galaxymc-posts'
const CURRENT = 'galaxymc-current-user'

export const starterPosts = [
  { id: 'welcome', title: 'Welcome to GalaxyMC v2.0', body: '✨ Now with GitHub sync! Share your builds, resource packs, mod ideas, and Minecraft adventures with the community. Posts are now LIVE across all browsers!', author: 'GalaxyMC', username: 'galaxymc', created: new Date().toISOString(), reactions: [] },
  { id: 'showcase', title: 'Show off your latest build', body: 'What are you building this week? Drop a screenshot or tell us about your survival world.', author: 'AlexBlock', username: 'alexblock', created: new Date().toISOString(), reactions: [] },
]

export function read(key, fallback) { 
  if (typeof window === 'undefined') return fallback
  try { 
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback 
  } catch { 
    return fallback 
  } 
}

export function write(key, value) { 
  if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(value)) 
}

export function getUsers() { return read(USERS, []) }

// Fetch posts from GitHub Gist (shared across all browsers!)
export async function getPosts() {
  try {
    const gistId = process.env.NEXT_PUBLIC_GIST_ID
    if (gistId) {
      const res = await fetch(`https://gist.githubusercontent.com/Shahadah-studs/${gistId}/raw/posts.json?cache=${Date.now()}`)
      if (res.ok) {
        const data = await res.json()
        return Array.isArray(data) ? data : starterPosts
      }
    }
  } catch (e) {
    console.log('Failed to fetch from GitHub, using local fallback')
  }
  return read(POSTS, starterPosts)
}

// Save posts locally AND sync to GitHub Gist
export async function savePosts(posts) {
  write(POSTS, posts)
  syncToGithub(posts).catch(() => {})
}

async function syncToGithub(posts) {
  const token = process.env.NEXT_PUBLIC_GITHUB_TOKEN
  const gistId = process.env.NEXT_PUBLIC_GIST_ID
  
  if (!token || !gistId) return
  
  try {
    const response = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        files: {
          'galaxymc-posts.json': {
            content: JSON.stringify(posts, null, 2)
          }
        }
      })
    })
    
    if (!response.ok) {
      console.log('GitHub sync response:', response.status)
    }
  } catch (e) {
    console.log('GitHub sync error (this is ok, posts saved locally)')
  }
}

export function getCurrentUser() { return read(CURRENT, null) }

export function setCurrentUser(user) { 
  if (user) write(CURRENT, user)
  else localStorage.removeItem(CURRENT) 
}

export function createUser({ username, email, password }) { 
  const users = getUsers()
  if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    throw new Error('That username is already taken')
  }
  const newUser = { 
    id: `user-${Date.now()}`, 
    username, 
    email, 
    password, 
    author: username, 
    created: new Date().toISOString() 
  }
  write(USERS, [...users, newUser])
  return newUser 
}

export function login(email, password) { 
  const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
  if (!user) throw new Error('Email or password incorrect')
  setCurrentUser(user)
  return user 
}

export const initials = name => (name || 'G').slice(0, 1).toUpperCase()
