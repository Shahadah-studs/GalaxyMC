import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function SignUp(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignUp(e){
    e.preventDefault()
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({ email, password })
    if(error){
      alert(error.message)
      setLoading(false)
      return
    }
    // create profile via API
    const token = data?.session?.access_token
    if(token){
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/profiles/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ username, display_name: username, email })
      })
      if(!res.ok){
        const err = await res.json()
        console.error(err)
      }
    }
    alert('Check your email to confirm sign up (if required)')
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <h2 className="text-2xl font-bold mb-4">Sign up</h2>
      <form onSubmit={handleSignUp} className="space-y-3">
        <input value={username} onChange={(e)=>setUsername(e.target.value)} className="w-full p-3 rounded-md" placeholder="Username" />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-3 rounded-md" placeholder="Email" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full p-3 rounded-md" placeholder="Password" type="password" />
        <button disabled={loading} className="bg-green-600 text-white px-4 py-2 rounded-md">Create account</button>
      </form>
    </div>
  )
}
