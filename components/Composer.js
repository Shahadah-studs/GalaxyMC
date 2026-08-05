// Add simple auth pages and wire Composer to call the backend and Supabase storage
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Composer(){
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [file, setFile] = useState(null)
  const [kind, setKind] = useState('post')
  const [loading, setLoading] = useState(false)

  async function handlePost(){
    setLoading(true)
    const { data: { session } } = await supabase.auth.getSession()
    const user = (await supabase.auth.getUser()).data.user
    if(!user){
      alert('Please sign in to post')
      setLoading(false)
      return
    }
    let attachment_url = ''
    try{
      if(file){
        const fileName = `${user.id}/${Date.now()}_${file.name}`
        const { data: uploadData, error: uploadError } = await supabase.storage.from('uploads').upload(fileName, file)
        if(uploadError){
          console.error(uploadError)
          alert('Upload failed')
        } else {
          const { data: publicData } = supabase.storage.from('uploads').getPublicUrl(fileName)
          attachment_url = publicData.publicUrl
        }
      }
      // send post to backend
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
      const token = session?.access_token
      const res = await fetch(`${apiUrl}/posts/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, body, kind, attachment_url })
      })
      if(!res.ok){
        const err = await res.json()
        console.error(err)
        alert('Failed to create post: ' + (err.detail || res.statusText))
      } else {
        setTitle('')
        setBody('')
        setFile(null)
        alert('Posted!')
        // TODO: refresh feed (emit event or use SWR)
      }
    } catch(e){
      console.error(e)
      alert('An error occurred')
    }
    setLoading(false)
  }

  return (
    <div className="card-dark mb-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-green-500" />
        <div className="text-green-400 font-semibold">You</div>
      </div>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full bg-[#0f1724] text-white rounded-md px-4 py-3 mb-3" placeholder="Post Title..." />
      <textarea value={body} onChange={(e)=>setBody(e.target.value)} className="w-full bg-[#0f1724] text-white rounded-md px-4 py-3 h-36" placeholder="what's happening?" />
      <div className="flex items-center gap-3 mt-3">
        <select value={kind} onChange={(e)=>setKind(e.target.value)} className="bg-[#0f1724] text-white rounded-md px-3 py-2">
          <option value="post">Post</option>
          <option value="schematic">Schematic</option>
          <option value="mod">Mod</option>
        </select>
        <input type="file" onChange={(e)=>setFile(e.target.files[0])} />
        <div className="flex-1" />
        <button disabled={loading} onClick={handlePost} className="bg-[#0ea5e9] text-white px-4 py-2 rounded-md">{loading ? 'Posting...' : 'Post'}</button>
      </div>
    </div>
  )
}
