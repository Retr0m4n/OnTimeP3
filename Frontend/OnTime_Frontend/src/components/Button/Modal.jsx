import { useEffect, useState } from "react";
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
    const [contactPerson, setContactPerson] = useState("");

    const [date, setDate] = useState(currentDate); // makes a time variable and imports the time function
    const [startTime, setStartTime] = useState(currentTime);
    const [endTime, setEndTime] = useState("");
    const [clients, setClients] = useState([]);
    const [clientsLoading, setClientsLoading] = useState(false);
    const [clientsError, setClientsError] = useState("");
    const [submissionError, setSubmissionError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmissionError("");

        const formData = new FormData(event.currentTarget);
        const address1 = String(formData.get("address1") || "").trim();
        const address2 = String(formData.get("address2") || "").trim();
        const distanceKm = String(formData.get("distanceKm") || "").trim();
        const hasDrivingDetails = address1 || address2 || distanceKm;

        if (hasDrivingDetails && (!address1 || !address2 || !distanceKm)) {
            setSubmissionError("Fill in Address 1, Address 2 and Km to add mileage allowance.");
            return;
        }

        const payload = {
            start: `${formData.get("date")}T${formData.get("startTime")}:00`,
            finish: `${formData.get("date")}T${formData.get("endTime")}:00`,
            costType: formData.get("costType"),
            salarySupplement: formData.get("salarySupplement"),
            activity: formData.get("activity"),
            internText: formData.get("internText"),
            externText: formData.get("externText"),
            reminder: formData.get("reminder"),
            projectNumber: Number(formData.get("projectNumber")),
            caseNumber: Number(formData.get("caseNumber")),
            contactPerson: formData.get("contactPerson"),
            clientInfo: {
                clientID: Number(formData.get("clientID")),
            },
            ...(hasDrivingDetails && {
                driving: {
                    address1,
                    address2,
                    distanceKm: Number(distanceKm),
                },
            }),
        };

        setIsSubmitting(true);

        try {
            const response = await fetch("/time-registrations/addTimeregistration", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage || `Could not create task (HTTP ${response.status}).`);
            }

            onSubmit("Task created");
        } catch (error) {
            setSubmissionError(
                error instanceof Error ? error.message : "Could not create task."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        const loadClients = async () => {
            setClientsLoading(true);
            setClientsError("");

            try {
                const response = await fetch("http://localhost:8080/clients/getAllInfo", {
                    method: "GET",
                    credentials: "include",
                });

                if (!response.ok) {
                    throw new Error(`Could not load clients (HTTP ${response.status}).`);
                }

                const data = await response.json();
                const clientList = Array.isArray(data) ? data : [data];
                const hasValidClientData = clientList.every(
                    (client) =>
                        client &&
                        (typeof client.clientID === "number" || typeof client.clientID === "string") &&
                        typeof client.name === "string"
                );

                if (!hasValidClientData) {
                    throw new Error("The server returned client data in an unexpected format.");
                }

                setClients(clientList);
            } catch (error) {
                setClientsError(
                    error instanceof Error ? error.message : "Could not load clients."
                );
            } finally {
                setClientsLoading(false);
            }
        };

        loadClients();
    }, []);

    const handleChange = (e) => {
        setMytxt(e.target.value)
    };
    const handleNewChange = (e) => {
        setMyNewtxt(e.target.value)
    };
    const handleContactPersonChange = (e) => {
        setContactPerson(e.target.value)
    };

        return (
            <div className={"modal-container"}
                 onClick={e =>{
                     if(e.target.className === "modal-container") {  // this if-statement makes it so that when the background is clicked, and only the background that it will close the modal, instead of also closing hte modal, when modal clicked
                         onClose("Window was closed")}
                 }}>
                <form className={"modal"} onSubmit={handleSubmit}>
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
                                <label htmlFor="client-select">Client</label>
                                <select id="client-select" name="clientID" required disabled={clientsLoading}>
                                    <option value={""}>
                                        {clientsLoading ? "Loading clients..." : "Name of client or company"}
                                    </option>
                                    {clients.map((client) => (
                                        <option key={client.clientID} value={client.clientID}>
                                            {client.name}
                                        </option>
                                    ))}
                                </select>
                                {!clientsLoading && !clientsError && clients.length === 0 && (
                                    <span>No clients found.</span>
                                )}
                                {clientsError && <span role="alert">{clientsError}</span>}
                            </div>
                            <div className={"form-group"}>
                                <label>Project</label>
                                <select name="projectNumber" required>
                                    <option value={""}>Project-nr.</option>
                                    <option value={"24245"}>24245</option>
                                    <option value={"29534"}>29534</option>
                                    <option value={"60432"}>60432</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Case</label>
                                <select name="caseNumber" required>
                                    <option value={""}>Case-nr.</option>
                                    <option value={"09754"}>09754</option>
                                    <option value={"12982"}>12982</option>
                                    <option value={"13256"}>13256</option>
                                </select>
                            </div>
                        </div>
                        <div className="dropdown-row">
                            <div className={"form-group"}>
                                <label>Date</label>
                                <input
                                    type={"date"}
                                    name="date"
                                    required
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}/>
                                <label htmlFor="cost-type">Cost type</label>
                                <select id="cost-type" name="costType" required>
                                    <option value={""}>Select cost type</option>
                                    <option value={"FAK"}>FAK</option>
                                    <option value={"INT"}>INT</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Start</label>
                                <input
                                    type={"time"}
                                    name="startTime"
                                    required
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}/>
                            </div>
                            <div className={"form-group"}>
                                <label>End</label>
                                <input
                                    type={"time"}
                                    name="endTime"
                                    required
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                />
                            </div>
                            <div className={"form-group"}>
                                <label>Work type</label>
                                <select name="activity" required>
                                    <option value={"Support"}>Support</option>
                                </select>
                            </div>
                            <div className={"form-group"}>
                                <label>Reminder</label>
                                <select name="reminder" required>
                                    <option value={""}>Set Reminder</option>
                                    <option value={"1 week"}>1 week</option>
                                    <option value={"2 weeks"}>2 weeks</option>
                                    <option value={"3 weeks"}>3 weeks</option>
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
                                    name={"salarySupplement"}
                                    value={"NOTHING"}
                                    required
                                />
                                None
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"salarySupplement"}
                                    value={"AOK_1_1_5"}
                                />AOK 1-1/2
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"salarySupplement"}
                                    value={"AOL_1_1"}
                                />AOL 1-1
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"salarySupplement"}
                                    value={"AOL_1_1_5"}
                                />AOL 1-1/2
                            </label>
                            <label>
                                <input
                                    type={"radio"}
                                    name={"salarySupplement"}
                                    value={"NORMAL_PRICE"}
                                />Standard
                            </label>
                        </div>
                    </div>
                    <details className="mileage-allowance">
                        <summary>Milage allowance</summary>
                        <div className="dropdown-row">
                            <div className="form-group">
                                <label htmlFor="mileage-address-1">Address 1</label>
                                <input id="mileage-address-1" name="address1" type="text" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="mileage-address-2">Address 2</label>
                                <input id="mileage-address-2" name="address2" type="text" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="mileage-km">Km</label>
                                <input id="mileage-km" name="distanceKm" type="number" min="0" step="0.1" />
                            </div>
                        </div>
                    </details>
                    <div className={"contact-person"}>
                        <label htmlFor="contact-person">Contact person:
                            <textarea
                                id="contact-person"
                                name="contactPerson"
                                value={contactPerson}
                                onChange={handleContactPersonChange}
                                required
                            />
                        </label>
                    </div>
                    <div className={"external-description"}>
                        <label>External description:
                            <textarea
                                name="externText"
                                value={mytxt}
                                onChange={handleChange}/>
                        </label>
                    </div>
                    <div className={"internal-description"}>
                        <label>Internal description:
                            <textarea
                                name="internText"
                                value={myNewtxt}
                                onChange={handleNewChange}/>
                        </label>
                    </div>
                    <div className={"modal-footer"}>
                        {submissionError && <p role="alert">{submissionError}</p>}
                        <button className={"btn btn-submit"} type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                        <button className={"btn btn-cancel"} type="button" onClick={() => onCancel("Case was canceled")}>Cancel</button>
                    </div>
                </form>
            </div>
    );
};