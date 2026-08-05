export default function Navbar(){
  return (
    <header className="bg-[#16213e] text-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-sm font-bold">G</div>
          <div className="text-xl font-semibold">GALAXYMC</div>
        </div>
        <nav className="flex items-center gap-4">
          <a className="text-sm opacity-90">Schematics</a>
          <a className="text-sm opacity-90">TPacks</a>
          <a className="text-sm opacity-90">Mods</a>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">Upload</button>
        </nav>
      </div>
    </header>
  )
}
