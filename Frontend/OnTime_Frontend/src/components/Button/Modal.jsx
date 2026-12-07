import { useState } from "react";
import "./Modal.css";

    export const Modal = ({onSubmit, onCancel, onClose, children}) => {  // children makes so that you can write text inside the app.jsx

    const now = new Date();
        // 'new Date()' get the current date and time
    const currentDate = now.toLocaleDateString("en-CA");
        // gives the date formatted as YYYY-MM-DD
    const currentTime = now.toTimeString().slice(0, 5);
        // 'toTimeString().slice(0, 5)' extras the time as HH:MM

    const [mytxt, setMytxt] = useState("");
    const [myNewtxt, setMyNewtxt] = useState("");

    const [date, setDate] = useState(currentDate); // makes a time variable and imports the time function
    const [startTime, setStartTime] = useState(currentTime);
    const [endTime, setEndTime] = useState("");



    const handleChange = (e) => {
        setMytxt(e.target.value)
    };
    const handleNewChange = (e) => {
        setMyNewtxt(e.target.value)
    };

        return (
            <div className={"modal-container"}
                 onClick={e =>{
                     if(e.target.className === "modal-container") {  // this if-statement makes it so that when the background is clicked, and only the background that it will close the modal, instead of also closing hte modal, when modal clicked
                         onClose("Window was closed")}
                 }}>
                <div className={"modal"}>
                    <div className={"form-group"}>
                        <div className={"modal-header"}>
                            <p className={"modal-close"} onClick = {()=>onClose("Window was closed")}>&times;</p>
                            {/*    the '&times' creates an 'x' for modal, and 'onclick' and 'onClose' makes that something happens when the 'x' is clicked*/}
                        </div>
                        <div className={"modal-title"}>
                            <h3>Create task</h3>
                        </div>
                    </div>
                    <div className={"modal-content"}>
                        {children}

                        <div className="dropdown-row">
                            <div className={"form-group"}>
                                <label>Client</label>
                                <select>
                                    <option value={""}>Name of client or company</option>
                                    <option value={"Company1"}>Company 1</option>
                                    <option value={"Company2"}>Company 2</option>
                                    <option value={"Company3"}>Company 3</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Project</label>
                                <select>
                                    <option value={""}>Project-nr.</option>
                                    <option value={"Project1"}>Project 24245</option>
                                    <option value={"Project2"}>Project 29534</option>
                                    <option value={"Project3"}>Project 60432</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Case</label>
                                <select>
                                    <option value={""}>Case-nr.</option>
                                    <option value={"Case1"}>case 09754</option>
                                    <option value={"Case2"}>case 12982</option>
                                    <option value={"Case3"}>case 13256</option>
                                </select>
                            </div>
                        </div>
                        <div className="dropdown-row">
                            <div className={"form-group"}>
                                <label>Date</label>
                                <input
                                    type={"date"}
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}/>
                            </div>
                            <div className={"form-group"}>
                                <label>Start</label>
                                <input
                                    type={"time"}
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}/>
                            </div>
                            <div className={"form-group"}>
                                <label>End</label>
                                <label>End</label>
                                <input
                                    type={"time"}
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                />
                            </div>
                            <div className={"form-group"}>
                                <label>Work type</label>
                                <select>
                                    <option value={""}>Support</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Reminder</label>
                                <select>
                                    <option value={""}>Set Reminder</option>
                                    <option value={"Reminder1"}>1 week</option>
                                    <option value={"Reminder2"}>2 weeks</option>
                                    <option value={"Reminder3"}>3 weeks</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className={"surcharge"}>
                        <h3>Surcharge</h3>
                        <div className={"radio-options"}>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"surcharge"}
                                    value={"none"}
                                />
                                None
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"surcharge"}
                                    value={"aok 1-1/2"}
                                />AOK 1-1/2
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"surcharge"}
                                    value={"aol 1-1"}
                                />AOL 1-1
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"surcharge"}
                                    value={"aol 1-1/2"}
                                />AOL 1-1/2
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"surcharge"}
                                    value={"Standard"}
                                />Standard
                            </label>
                        </div>
                    </div>
                    <div className="dropdown-row">
                        <div className={"form-group"}>
                            <label>Milage allowance</label>
                            <select>
                                <option value={""}>Milage</option>
                            </select>
                        </div>
                    </div>
                    <div className={"external-description"}>
                        <form>
                            <label>External description:
                                <textarea
                                    value={mytxt}
                                    onChange={handleChange}/>
                            </label>
                        </form>
                    </div>
                    <div className={"internal-description"}>
                        <form>
                            <label>Internal description:
                                <textarea
                                    value={myNewtxt}
                                    onChange={handleNewChange}/>
                            </label>
                        </form>
                    </div>
                    <div className={"modal-footer"}>
                        <button className={"btn btn-submit"} onClick={() => onSubmit("Case was submitted")}>Submit</button>
                        <button className={"btn btn-cancel"} onClick={() => onCancel("Case was canceled")}>Cancel</button>
                    </div>
                </div>
            </div>
    );
};