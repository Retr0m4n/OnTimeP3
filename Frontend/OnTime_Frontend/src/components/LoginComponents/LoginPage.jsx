import './LoginPage.css'
import { useState } from 'react'

function LoginPage({ onLoginSuccess }) {
    const [ErrorMessage, SetErrorMessage] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        SetErrorMessage('')

        const data = new FormData(event.currentTarget)
        const username = data.get('username')
        const password = data.get('password')

        const LoginCredentials = {
            username: username,
            password: password
        }

        try {
            const response = await fetch('http://localhost:8080/employee/login', {
                method: 'POST',
                headers: new Headers({ 'Content-Type': 'application/json' }),
                body: JSON.stringify(LoginCredentials),
                credentials: 'include'
            })

            await response.text()

            if (response.status === 200) {
                if (onLoginSuccess) {
                    onLoginSuccess()
                } else {
                    window.location.assign('/')
                }
            }
            else if (response.status === 401) {
                SetErrorMessage('Username or password is incorrect')
            }
            else {
                SetErrorMessage('Oops, something went wrong. Please try again later.')
            }
        } catch {
            SetErrorMessage('Could not connect to the server. Please try again.')
        }
    }

    return (
        <main className="login-page">
            <aside className="login-brand" aria-label="OnTime">
                <span className="login-brand-name">OnTime</span>
                <div className="login-brand-logo">
                    <img src="/logo.png" alt="OnTime-logo" />
                </div>
            </aside>

            <section className="login-content" aria-labelledby="login-title">
                <div className="login-form-container">
                    <h1 id="login-title">Velkommen tilbage</h1>
                    <p className="login-subtitle">Log ind for at åbne din kalender.</p>

                    <form onSubmit={handleSubmit}>
                        <div className="login-field" id="login-username">
                            <label htmlFor="username">Username</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Dit brugernavn"
                                autoComplete="username"
                                aria-describedby={ErrorMessage ? 'login-error' : undefined}
                                required
                            />
                        </div>

                        <div className="login-field" id="login-password">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Dit password"
                                autoComplete="current-password"
                                aria-describedby={ErrorMessage ? 'login-error' : undefined}
                                required
                            />
                        </div>

                        <p className="Errormessage" id="login-error" role="alert">
                            {ErrorMessage}
                        </p>

                        <button className="login-submit" type="submit" id="Login-btn">
                            Log ind
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}

export default LoginPage
