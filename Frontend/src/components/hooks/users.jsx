import { useEffect, useState } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [leftText, setLeftText] = useState('');
  const [rightText, setRightText] = useState('');
  const [leftMessages, setLeftMessages] = useState([]);
  const [rightMessages, setRightMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');

  useEffect(() => {
    let isActive = true;

    const getUsers = async () => {
      try {
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (isActive) {
          setUsers(response.data);
          setSelectedUser(response.data[0]?.name || '');
        }
      } catch {
        if (isActive) {
          setError('Unable to load users. Please try again later.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    getUsers();

    return () => {
      isActive = false;
    };
  }, []);

  function sendLeftMessage(event) {
    event.preventDefault();
    if (!leftText.trim()) return;
    setLeftMessages((messages) => [...messages, leftText.trim()]);
    setLeftText('');
  }

  function sendRightMessage(event) {
    event.preventDefault();
    if (!rightText.trim()) return;
    setRightMessages((messages) => [...messages, rightText.trim()]);
    setRightText('');
  }

  return (
    <section className="chat-page" aria-label="One-to-one chat">
      <div className="chat-grid">
        <article className="chat-panel">
          <h2>One-to-One Chat</h2>
          <p className="chat-status"><strong>Status:</strong> {isLoading ? 'Connecting' : error ? 'Disconnected' : 'Connected'}</p>

          <div className="chat-conversation">
            <label htmlFor="chat-user">Conversation: {selectedUser}</label>
            {isLoading && <p className="chat-loading">Loading conversations...</p>}
            {error && <p className="chat-error" role="alert">{error}</p>}
            {!isLoading && !error && (
              <select
                id="chat-user"
                value={selectedUser}
                onChange={(event) => setSelectedUser(event.target.value)}
              >
                {users.map((user) => (
                  <option key={user.id} value={user.name}>{user.name}</option>
                ))}
              </select>
            )}
          </div>

          <div className="chat-thread" aria-live="polite">
            {leftMessages.map((message, index) => (
              <p className="chat-bubble" key={`${message}-${index}`}>{message}</p>
            ))}
          </div>

          <form className="chat-composer" onSubmit={sendLeftMessage}>
            <label htmlFor="left-message">Text</label>
            <input
              id="left-message"
              value={leftText}
              onChange={(event) => setLeftText(event.target.value)}
              placeholder=""
              autoComplete="off"
            />
            <button type="submit">Send</button>
          </form>
        </article>

        <article className="chat-panel">
          <h2>One-to-One Chat</h2>
          <p className="chat-status"><strong>Status:</strong> {isLoading ? 'Connecting' : error ? 'Disconnected' : 'Connected'}</p>

          <div className="chat-conversation">
            <label>Conversation: {selectedUser}</label>
            <span className="chat-recipient">Message to: {selectedUser || 'Select a user'}</span>
          </div>

          <div className="chat-thread" aria-live="polite">
            {rightMessages.map((message, index) => (
              <p className="chat-bubble" key={`${message}-${index}`}>{message}</p>
            ))}
          </div>

          <form className="chat-composer" onSubmit={sendRightMessage}>
            <label htmlFor="right-message">Text</label>
            <input
              id="right-message"
              value={rightText}
              onChange={(event) => setRightText(event.target.value)}
              placeholder=""
              autoComplete="off"
            />
            <button type="submit">Send</button>
          </form>
        </article>
      </div>
    </section>
  );
};

export default Users;