import React from 'react'

export default function Titlebar() {
  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid justify-content-center" style={{backgroundColor : '#e6e6e6'}}>
        <img src="./todoIcon.ico" alt="Bootstrap" width="35" height="35"/>
        <h1>TodoList</h1>
        </div>
      </nav>
    </>
  )
}
