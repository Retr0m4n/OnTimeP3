import React from 'react'
import './NavBar.css'
import { NavBarData, NavBottomData } from './NavBarData'

const Navbar = ({ onSelectPage }) => {
    return (
        <div className="NavBar">
            <ul className="NavLogo">
                <li className="row" onClick={() => onSelectPage?.('Dashboard')}>
                    <img id="icon" src="/placeholder.jpg" alt="" />
                    <div id="title">OnTime</div>
                </li>
            </ul>
            <ul className="NavBarList">
                {NavBarData.map((val, key) => {
                    return (
                        <li key={key} className="row" onClick={() => onSelectPage?.(val.title)}>
                            <img id="icon" src={val.icon} alt="" />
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
                        <li key={key} className="row" onClick={() => onSelectPage?.(val.title)}>
                            <img id="icon" src={val.icon} alt="" />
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