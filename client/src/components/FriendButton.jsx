
function FriendButton({ userId, postAuthorId }) {
    const [status, setStatus] = useState("add"); // add | sent | accept | friends
  
    const sendRequest = async () => {
      await fetch(`/api/users/send-request/${postAuthorId}`, { method: "POST", credentials: "include" });
      setStatus("sent");
    };
  
    const acceptRequest = async () => {
      await fetch(`/api/users/accept-request/${postAuthorId}`, { method: "POST", credentials: "include" });
      setStatus("friends");
    };
  
    return (
      <div>
        {status === "add" && (
          <button onClick={sendRequest} className="btn btn-outline">Add Friend</button>
        )}
        {status === "sent" && (
          <button disabled className="btn btn-secondary">Req Sent</button>
        )}
        {status === "accept" && (
          <button onClick={acceptRequest} className="btn btn-success">Accept Req</button>
        )}
        {status === "friends" && (
          <button disabled className="btn btn-primary">Friends</button>
        )}
      </div>
    );
  }
  