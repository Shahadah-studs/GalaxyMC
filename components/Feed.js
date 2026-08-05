import Composer from './Composer'

function PostCard(){
  return (
    <div className="card-dark mb-4">
      <div className="flex items-center gap-4 mb-3">
        <div className="w-10 h-10 rounded-full bg-green-500" />
        <div>
          <div className="text-white font-semibold">Shahadah_Studios</div>
          <div className="text-sm text-slate-400">2 hours ago</div>
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2">Example post title</h3>
      <p className="text-slate-300">This is a placeholder post body. The real feed will show posts saved by users.</p>
    </div>
  )
}

export default function Feed(){
  return (
    <div>
      <Composer />
      <PostCard />
      <PostCard />
      <PostCard />
    </div>
  )
}
