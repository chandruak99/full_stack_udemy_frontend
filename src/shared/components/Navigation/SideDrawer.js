import React from 'react'
import './SideDrawer.css'
import ReactDOM from 'react-dom'

const SideDrawer=props=>
{
   const content= props.show ? <aside className='side-drawer' onClick={props.onClick}>{props.children}</aside> : null;
   return ReactDOM.createPortal(content,document.getElementById('drawer-hook'))
}

export default SideDrawer;