import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function SignIn(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignIn(e){
    e.preventDefault()
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if(error) alert(error.message)
    else alert('Signed in')
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <h2 className="text-2xl font-bold mb-4">Sign in</h2>
      <form onSubmit={handleSignIn} className="space-y-3">
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-3 rounded-md" placeholder="Email" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full p-3 rounded-md" placeholder="Password" type="password" />
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-md">Sign in</button>
      </form>
    </div>
  )
}
