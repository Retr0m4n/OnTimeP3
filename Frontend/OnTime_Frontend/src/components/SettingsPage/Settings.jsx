import { useState } from 'react';
import './Settings.css';

const Setting = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="settings-page">
      <form onSubmit={handleSave} className="settings-form">
        <section className="settings-card">
          <h2>Profil</h2>
          <label>
            Navn
            <input
              type="text"
              placeholder="Dit navn"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              placeholder="din@mail.dk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </section>

        <section className="settings-card">
          <h2>Præferencer</h2>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            Modtag påmindelser og notifikationer
          </label>
        </section>

        <button type="submit" className="save-btn">
          Gem indstillinger
        </button>

        {savedMessage && <p className="saved-text">Indstillingerne er gemt!</p>}
      </form>
    </div>
  );
};

export default Setting;