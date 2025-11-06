import { useState } from 'react';
import './App.css';
import Form from './Components/Form';
import Titlebar from './Components/Titlebar';
import ToDoList from './Components/ToDoList';
import DoneList from './Components/DoneList';

function App() {

  const [input, setInput] = useState('');
  const [itemList, setItemList] = useState([]);
  const [deletedItemList, setDeleteItemList] = useState([]);

  const changeFunction = (inputValue) => {
    setInput(inputValue);
  }

  const clickFunction = () =>{
    setItemList((oldItems) => {
      return [...oldItems,input];
    });
    setInput('');
  }

  const deleteFunction = (id) => {
    let response = window.confirm("Are you sure you want to delete the item?");
    let element = itemList[id];
    if(response){
      setItemList((oldItems)=>{
        return oldItems.filter((arrElem, index) => {
          return index !== id;
        });
      });
      setDeleteItemList((oldItems) => {
        return [...oldItems,element];
      });
    }
  }
  const undoFunction = (id) => {
    let response = window.confirm("Are you sure you want to undo the item?");
    let element = deletedItemList[id];
    if(response){
      setDeleteItemList((oldItems) => {
        return oldItems.filter((arrElem,index) => {
          return index !== id;
        });
      });
      setItemList((oldItems) => {
        return [...oldItems,element];
      });
    }
  }
  return (
    <>
    <Titlebar/>
    <Form value={input} changeFunction={changeFunction} clickFunction={clickFunction}/>
    <ToDoList itemList={itemList} deleteFunction={deleteFunction}/>
    <br/>
    <br/>
    <DoneList itemList={deletedItemList} undoFunction={undoFunction}/>
    </>
  );
}

export default App;
