import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos", "gif"];
  const dispatch = useDispatch();
  const activeTab=useSelector(s=>s.search.activeTab)
  return (
    <div className="flex gap-10 p-10">
      {tabs.map((item, idx) => (
        <button
          onClick={() => dispatch(setActiveTabs(item))}
          className={`${(activeTab==item ? 'bg-rose-500' : 'bg-emerald-600')} transition  px-5 py-3 rounded-md uppercase text-white cursor-pointer active:scale-95`}
          key={idx}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
