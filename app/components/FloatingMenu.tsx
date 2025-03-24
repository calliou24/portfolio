export default function FloatingMenu() {
  return (
    <div className="fixed top-10 left-0 w-full bg-transparent flex justify-center items-center z-100 ">
      <nav className=" w-fit h-full shadow p-5 bg-white border border-neutral-100 rounded-full flex items-center gap-5">
        <button className="flex items-center gap-2">Home</button>
        <button className="flex items-center gap-2">Projects</button>
        <button className="flex items-center gap-2">Experience</button>
        <button className="flex items-center gap-2">Contact</button>
      </nav>
    </div>
  );
}
