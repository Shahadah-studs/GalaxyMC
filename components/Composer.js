export default function Composer(){
  return (
    <div className="card-dark mb-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-green-500" />
        <div className="text-green-400 font-semibold">Shahadah_Studios</div>
      </div>
      <input className="w-full bg-[#0f1724] text-white rounded-md px-4 py-3 mb-3" placeholder="Post Title..." />
      <textarea className="w-full bg-[#0f1724] text-white rounded-md px-4 py-3 h-36" placeholder="what's happening?" />
      <div className="flex justify-end mt-3">
        <button className="bg-[#0ea5e9] text-white px-4 py-2 rounded-md">Post</button>
      </div>
    </div>
  )
}
