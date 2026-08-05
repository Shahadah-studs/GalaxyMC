export default function Sidebar(){
  return (
    <div className="card-dark">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Top Creators</h3>
        <a className="text-sm text-slate-400">Full Ranking</a>
      </div>
      <ul className="space-y-3">
        <li className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500" />
          <div>
            <div className="text-white">Ahmad.exe</div>
            <div className="text-sm text-slate-400">21,496</div>
          </div>
        </li>
        <li className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-400" />
          <div>
            <div className="text-white">Firelight_Starlight</div>
            <div className="text-sm text-slate-400">20,465</div>
          </div>
        </li>
      </ul>
    </div>
  )
}
