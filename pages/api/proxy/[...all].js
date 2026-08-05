// Proxy /api/proxy/* to backend when needed (optional)
export default async function handler(req, res){
  res.status(501).json({ error: 'Use direct API endpoints or configure proxy' })
}
