import React from 'react'

export default function DoneList(props) {
  return (
    <>
    <div className="container">
        <ul className="list-group">
            <li className="list-group-item"><h2 className='center'>Done Items</h2></li>
            {props.itemList.map((itemVal, index) => {
                return <li className="list-group-item" key={index} id={index}>{itemVal}<i className="fa-solid fa-rotate-right float-end"
                onClick={() => {
                    props.undoFunction(index);
                }}></i></li>;
            })}
        </ul>
    </div>
    </>
  )
}