import React from 'react'
import './NavBar.css'
import {NavBarData} from './NavBarData'
import {NavBottomData} from './NavBarData'
import {createRoot} from "react-dom/client";

const Navbar = () => {
    return (
        <div className="NavBar">
            <ul className="NavLogo">
                <li className="row">
                    <img id ="icon" src='/public/placeholder.jpg'></img>
                    <div id = "title">OnTime</div>
                </li>
            </ul>
            <ul className="NavBarList">
                {NavBarData.map((val, key) => {
                    return (
                        <li key={key} className="row">
                            <img id="icon" src = {val.icon}></img>
                            <div id="title">
                                {val.title}
                            </div>
                        </li>
                    );
                })}
            </ul>
            <ul className="NavBarBottomList">
                {NavBottomData.map((val, key) => {
                    return (
                        <li key={key} className="row">
                            <img id="icon" src = {val.icon}></img>
                            <div id="title">
                                {val.title}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>



    )
}

export default Navbar;