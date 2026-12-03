import '/LoginPage.css'
import { useState } from 'react';

function LoginPage(){

    function handleSubmit(event) {
        event.preventDefault()
        console.log("Test formular bliver indsendt :)")

    }
    return (
    <>

        <h1> Login Page</h1>

        <form onSubmit={handleSubmit}>

        <div className="login-field" id="login-email">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" />
        </div>

        <div className="login-field" id="login-password">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" />
        </div>

        <div>
            <button type="submit" id="Login-btn">Log ind</button>
        </div>
            </form>

    </>
        )

}

export default LoginPage
