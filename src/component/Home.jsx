import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import link from '../assets/link.png'
import arrow from '../assets/arrow-square-up.png'
import add from '../assets/add-square.png'
import group from '../assets/group2.png'
import filter from '../assets/filter.png'
import today from '../assets/calendar.png'
import downArrow from '../assets/arrow-down.png'
import share from '../assets/profile-2user.png'
import menu from '../assets/menu.png'
import four from '../assets/four.png'
import group3 from '../assets/group3.png'
import files from '../assets/files.png'
import comment from '../assets/comment.png'

const sectionNames = ["To Do", "On Progress", "Done"];

// Dummy initial data for cards
const dummyTasks = {
  "To Do": [
    {
      id: 1,
      title: "Design Login Page",
      description: "Create a responsive login page for the app.",
      priority: "High",
      comments: 2,
      files: 1
    },
    {
      id: 2,
      title: "Setup Project Structure",
      description: "Organize folders and files for scalability.",
      priority: "Low",
      comments: 1,
      files: 0
    }
  ],
  "On Progress": [
    {
      id: 3,
      title: "Implement Redux",
      description: "Integrate Redux for state management.",
      priority: "High",
      comments: 3,
      files: 2
    }
  ],
  "Done": [
    {
      id: 4,
      title: "Install Dependencies",
      description: "Installed all required npm packages.",
      priority: "Low",
      status: "Completed",
      comments: 0,
      files: 0
    }
  ]
};

const priorityColor = (priority, status) => {
  if (status === "Completed") return "bg-green-200 text-green-700";
  if (priority === "High") return "bg-red-200 text-red-700";
  if (priority === "Low") return "bg-yellow-200 text-yellow-700";
  return "bg-gray-200 text-gray-700";
};

const Home = () => {
  const dispatch = useDispatch();
  // Use dummy data if Redux state is empty
  const tasks = useSelector(state => {
    const board = state?.tasks?.board;
    if (
      !board ||
      Object.values(board).every(arr => !arr || arr.length === 0)
    ) {
      return dummyTasks;
    }
    return board;
  });
  const [showAdd, setShowAdd] = useState({}); // { section: true/false }
  const [newTask, setNewTask] = useState({}); // { section: {title, description, priority} }
  const [filterPriority, setFilterPriority] = useState(""); // "", "Low", "High"

  // Add Task Handler
  const handleAddTask = (section) => {
    const { title, description, priority } = newTask[section] || {};
    if (!title || !description) return;
    dispatch({
      type: "tasks/addTask",
      payload: { section, title, description, priority: priority || "Low" }
    });
    setShowAdd({ ...showAdd, [section]: false });
    setNewTask({ ...newTask, [section]: {} });
  };

  // Move Task Handler
  const handleMoveTask = (fromSection, toSection, taskId) => {
    dispatch({
      type: "tasks/moveTask",
      payload: { fromSection, toSection, taskId }
    });
  };

  // Filtered tasks
  const getFilteredTasks = (section) => {
    let list = tasks[section] || [];
    if (filterPriority)
      list = list.filter(t => (t.priority === filterPriority) || (t.status === "Completed" && filterPriority === "Completed"));
    return list;
  };

  return (
    <div className='p-6 flex flex-col w-full gap-10'>
       <div className='flex justify-between items-center'>
         <div className='flex items-center gap-4'>
            <h1 className='font-bold text-2xl'>
                Mobile App
            </h1>
            <div className='flex items-center gap-4'>
                <img src={link} className='w-5 h-5'/>
                <img src={arrow} className='w-5 h-5'/>
            </div>
         </div>
         <div className='flex items-center gap-2'>
            <img src={add} className='w-3 h-3 bg-gray-200' />
            <p className='text-sm text-[#5030E5] font-medium'>Invite</p>
            <img src={group} />
         </div>
       </div>
       <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
              {/* Filter by priority */}
              <div className='flex items-center border-1 border-[#787486] rounded-md py-1 px-2 gap-1'>
                   <img src={filter} alt='filter' className='w-4 h-4' />
                   <select
                     className='text-[#787486] text-[12px] bg-transparent outline-none'
                     value={filterPriority}
                     onChange={e => setFilterPriority(e.target.value)}
                   >
                     <option value="">All</option>
                     <option value="Low">Low Priority</option>
                     <option value="High">High Priority</option>
                     <option value="Completed">Completed</option>
                   </select>
                   <img src={downArrow} alt='down-arrow' className='w-3 h-3' />
              </div>
              {/* ...existing Today filter... */}
              <div className='flex items-center border-1 border-[#787486] rounded-md py-1 px-2 gap-1'>
                   <img src={today} alt='today' className='w-4 h-4' />
                   <p className='text-[#787486] text-[12px]'>Today</p>
                   <img src={downArrow} alt='down-arrow' className='w-3 h-3' />
              </div>
          </div>
          <div className='flex items-center gap-4'>
             <div className='border-2 rounded-md border-gray-200 py-1 px-2 flex items-center gap-2'>
                <img src={share} alt='share' className='w-4 h-4' />
                <p className='text-[#787486] font-sm font-[500]'>Share</p>
             </div>
             <div className='h-8 border-2 border-[#787486]'></div>
             <img src={menu} alt='menu' className='w-6 h-6' />
             <img src={four} alt='four' className='w-6 h-6' />
          </div>
       </div>
       {/* Task Board */}
       <div className='grid grid-cols-3 gap-10'>
        {sectionNames.map((section, idx) => (
          <div key={section} className='bg-[#F5F5F5] flex flex-col gap-3 p-3 rounded-md'>
            <div className='flex justify-between items-center'>
              <div className='flex items-center gap-2'>
                <div className={`w-2 h-2 rounded-full ${
                  section === "To Do" ? "bg-[#5030E5]" :
                  section === "On Progress" ? "bg-[#FFA500]" :
                  "bg-[#76A5EA]"
                }`}></div>
                <h3 className='font-medium text-[#0D062D] text-md'>{section}</h3>
                <p className='rounded-full p-0.5 font-medium text-[#625F6D] bg-[#E0E0E0]'>{getFilteredTasks(section).length}</p>
              </div>
              <button onClick={() => setShowAdd({ ...showAdd, [section]: !showAdd[section] })}>
                <img src={add} alt='add' className='w-5 h-5' />
              </button>
            </div>
            <hr className={`h-1 border-0 ${
              section === "To Do" ? "bg-[#5030E5]" :
              section === "On Progress" ? "bg-[#FFA500]" :
              "bg-[#76A5EA]"
            }`} />
            {/* Add Task Form */}
            {showAdd[section] && (
              <div className='bg-white p-2 rounded flex flex-col gap-2'>
                <input
                  className='border p-1 rounded'
                  placeholder='Task Title'
                  value={newTask[section]?.title || ""}
                  onChange={e => setNewTask({ ...newTask, [section]: { ...newTask[section], title: e.target.value } })}
                />
                <input
                  className='border p-1 rounded'
                  placeholder='Description'
                  value={newTask[section]?.description || ""}
                  onChange={e => setNewTask({ ...newTask, [section]: { ...newTask[section], description: e.target.value } })}
                />
                <select
                  className='border p-1 rounded'
                  value={newTask[section]?.priority || "Low"}
                  onChange={e => setNewTask({ ...newTask, [section]: { ...newTask[section], priority: e.target.value } })}
                >
                  <option value="Low">Low</option>
                  <option value="High">High</option>
                </select>
                <div className='flex gap-2'>
                  <button className='bg-blue-500 text-white px-2 py-1 rounded' onClick={() => handleAddTask(section)}>Add</button>
                  <button className='bg-gray-300 px-2 py-1 rounded' onClick={() => setShowAdd({ ...showAdd, [section]: false })}>Cancel</button>
                </div>
              </div>
            )}
            {/* Task Cards */}
            {getFilteredTasks(section).map((data, i) => (
              <div key={data.id} className='w-full p-2 rounded flex flex-col gap-1 bg-white'>
                <div className='flex justify-between items-center'>
                  <p className={`font-medium text-sm py-1 px-2 rounded-md ${priorityColor(data.priority, data.status)}`}>
                    {data.status === "Completed" ? "Completed" : data.priority}
                  </p>
                  <div className='flex gap-1'>
                    {/* Move left */}
                    {idx > 0 && (
                      <button
                        className='text-xs text-gray-400'
                        title={`Move to ${sectionNames[idx-1]}`}
                        onClick={() => handleMoveTask(section, sectionNames[idx-1], data.id)}
                      >&lt;</button>
                    )}
                    {/* Move right */}
                    {idx < sectionNames.length-1 && (
                      <button
                        className='text-xs text-gray-400'
                        title={`Move to ${sectionNames[idx+1]}`}
                        onClick={() => handleMoveTask(section, sectionNames[idx+1], data.id)}
                      >&gt;</button>
                    )}
                  </div>
                </div>
                <h1 className='text-[#0D062D] text-md font-medium'>{data.title}</h1>
                <p className='text-[#787486] text-[13px]'>{data.description}</p>
                <div className='flex justify-between items-center'>
                  <img src={group3} alt='group-image' className='' />
                  <div className='flex items-center gap-1'>
                    <img src={comment} alt='comment' className='w-3 h-3' />
                    <p className='text-[#787486] font-medium text-[12px]'>{data.comments || 0} comments</p>
                  </div>
                  <div className='flex items-center gap-1'>
                    <img src={files} alt='files' className='w-3 h-3' />
                    <p className='text-[#787486] font-medium text-[12px]'>{data.files || 0} files</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home