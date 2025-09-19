"use client"
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [alltask,setAlltask] = useState([])
  const [name,setName] = useState('')
  const [task,setTask] = useState('')
  const [done,setDone] = useState(false)
  const [show,setShow] = useState(false)
  const [loading,setLoading] = useState(false)
  const [editId,setEditId] = useState(null)
  const [edit,setEdit] = useState(false)

  const fetchTask = async()=>{
    const res = await axios.get('/api/task')
    setAlltask(res.data)
  }

  useEffect(()=>{
    fetchTask()
  },[])

  const toggleShow = () => {
    setName('')
    setTask('')
    setEdit(false)
    setEditId(null)
    setShow(prev=>!prev)
  }

  const toggleEditShow = (id) => {
    const item = alltask.find(item=>item.id === id)
    if(item){
      setShow(true)
      setName(item.name)
      setTask(item.task)
      setEditId(id)
      setEdit(true)
    }
  }

  const addTask = async () => {
    setLoading(false)
    if(!name || !task){
      alert('Please enter task name and task')
      setLoading(false)
      return
    }
    try {
      let res 
      if(edit){
        res = await axios.patch('/api/task/'+editId,{name,task,done});
      } else{
        res = await axios.post('/api/task',{name,task});
      }
      if(res.status === 200){
        setShow(false)
        setName('')
        setTask('')
        fetchTask()
      }
    } catch (error) {
      
    }finally{
      setLoading(false)
    }
  }

  const deleteTask = async(id)=>{
    try {
      const res = await axios.delete(`/api/task/${id}`)
      if(res.status === 200){
        fetchTask()
      }
    } catch (error) {
      
    }
  }
  return (
    <div className=" lg:px-[100px] md:px-[50px] px-[10px] py-20">
        <h1 className="text-2xl font-bold text-center">Task Management</h1>
        <div className=" my-10 flex justify-end">
          <button onClick={toggleShow} className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Add Task</button>
        </div>

        <div className="overflow-x-auto">
        <table className="min-w-full bg-[#16181d] text-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className=" border-b">
            <tr>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Name</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Task</th>
              <th className="text-center py-3 px-4 uppercase font-semibold text-sm">Status</th>
              <th className="text-center py-3 px-4 uppercase font-semibold text-sm">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {
              alltask.length > 0 ? (
                alltask.map((a,index)=>(
                  <tr key={index} className="hover:bg-gray-800 transition-colors">
                    <td className="py-3 px-4 ">{a.name}</td>
                    <td className="py-3 px-4 ">{a.task}</td>
                    <td className="py-3 px-4 text-center">
                      {a.done === false ? (
                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold">Pending</span>
                      ):(
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">Done</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center space-x-2">
                      <button onClick={()=>toggleEditShow(a.id)} className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-sm transition-colors">
                        Edit
                      </button>
                      <button onClick={()=>deleteTask(a.id)} className="bg-red-500 cursor-pointer hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm transition-colors">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className=" text-center">No Task</td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>

      {
        show && (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/60 bg-opacity-50 z-50">
            <div className="bg-[#16181d] p-8 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-2xl font-bold ">{edit ? 'Edit' : 'Add'} Task</h2>
                <button onClick={toggleShow} className=" bg-red-600 cursor-pointer hover:bg-red-700 text-white font-bold p-1 rounded">X</button>
              </div>
              <div className="mb-4">
                <label className="block text-white mb-2">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-white mb-2">Task</label>
                <input
                  type="text"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              {edit && <div className="mb-4">
                <label className="block text-white mb-2">Task Status</label>
                <select value={done ? "1" : "0"} onChange={(e) => setDone(e.target.value === '1')}>
                  <option value="0">Pending</option>
                  <option value="1">Done</option>
                </select>
              </div>}
              <div className="flex justify-end">
                <button
                  onClick={addTask}
                  className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  {loading ? 'Loading...' : 'Submit'}
                </button>
              </div>
            </div>
          </div>
        )
      }
    </div>
  );
}
