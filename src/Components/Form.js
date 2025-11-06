import React from 'react'

export default function Form(props) {
  return (
    <>
    <div className="container my-5 d-flex justify-content-center">
    <div className="row">
  <div className="col">
    <input type="text" value={props.value} className="form-control" placeholder="Enter new Item" onChange={(event) => {
        props.changeFunction(event.target.value);
    }}/>
  </div>
  <div className="col">
    <button type="submit" className="btn btn-dark" onClick={() => {
        props.clickFunction();
    }}>Add</button>
  </div>
</div>
    </div>
    </>
  )
}
