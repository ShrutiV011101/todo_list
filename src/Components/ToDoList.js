import React from 'react'

export default function ToDoList(props) {
  return (
    <>
    <div className="container">
        <ul className="list-group">
            <li className="list-group-item"><h2 className='center'>Item List</h2></li>
            {props.itemList.map((itemVal, index) => {
                return <li className="list-group-item" key={index} id={index}>{itemVal}<i className="fa-solid fa-trash float-end"
                onClick={() => {
                    props.deleteFunction(index);
                }}></i></li>;
            })}
        </ul>
    </div>
    </>
  )
}
