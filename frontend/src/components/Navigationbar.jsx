function Navigationbar({ addModalState, setAddModalState }) {
  return (
    <div className="fixed top-0 left-0 z-50 box-border flex w-full flex-row items-center justify-between border-b border-b-slate-200 bg-white px-10 py-5 select-none">
      <span className="cursor-pointer text-lg font-bold text-[#4338CA]">
        Student Grade Viewer
      </span>
      <button
        onClick={() => setAddModalState(!addModalState)}
        className="cursor-pointer rounded-md bg-[#4338CA] px-3 py-2 font-semibold text-white hover:bg-[#1E293B]"
      >
        Add Student
      </button>
    </div>
  );
}

export default Navigationbar;
