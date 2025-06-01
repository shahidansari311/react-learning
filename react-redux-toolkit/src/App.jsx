import React, { useState } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { increment, decrement, reset } from './counter/counterSlice';

const App = () => {

  const count=useSelector((state)=>state.counter.value);
  const dispatch=useDispatch();

  const handleinc=()=>{
    dispatch(increment());
  }

  const handledec=()=>{
    dispatch(decrement());
  }

  const handleres=()=>{
    dispatch(reset());
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-2xl p-6 w-64 text-center space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Simple Counter</h2>

        <div className="text-xl text-gray-700">Count: {count}</div>

        <div className="flex justify-between items-center space-x-3">
          <button
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl"
            onClick={handleinc}
          >
            +
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
            onClick={handledec}
            disabled={count==0}
          >
            -
          </button>
        </div>

        <button
          className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-xl mt-2"
          onClick={handleres}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
