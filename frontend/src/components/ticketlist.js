
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./list.css";

function TicketList() {
  const [tickets, setTickets] = useState([]);

  
  
  const fetchTickets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets");

      console.log(res.data);

      setTickets(res.data);
    } catch (error) {
      console.log(error);
      alert("Error fetching tickets");
    }
  };


  
  const deleteTicket = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);

      setTickets((prevTickets) =>
        prevTickets.filter((ticket) => ticket._id !== id)
      );
    } catch (error) {
      console.log(error);
      alert("Error deleting ticket");
    }
  };


  
  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${id}`, {
        status: newStatus,
      });

      setTickets((prevTickets) =>
        prevTickets.map((ticket) =>
          ticket._id === id
            ? { ...ticket, status: newStatus }
            : ticket
        )
      );
    } catch (error) {
      console.log(error);
      alert("Error updating status");
    }
  };


  useEffect(() => {
    fetchTickets();
  }, []);


  return (
    <div className="ticket-list">
      <h2>Tickets</h2>

      {tickets.length === 0 ? (
        <p>No Tickets Found</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id} className="ticket-card">

            <h3>{ticket.title}</h3>

            <p>
              <strong>Description:</strong> {ticket.description}
            </p>

            <p>
              <strong>Priority:</strong> {ticket.priority}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span>
                {ticket.status}
              </span>
            </p>

            <p>
              <strong>Created By:</strong> {ticket.createdBy}
            </p>

            <p>
              <strong>Created At:</strong>{" "}
              {new Date(ticket.createdAt).toLocaleString()}
            </p>

            <div className="ticket-button">

              <button
                onClick={() =>
                  updateStatus(ticket._id, "In Progress")
                }
              >
                In Progress
              </button>

              <button
                onClick={() =>
                  updateStatus(ticket._id, "Resolved")
                }
              >
                Resolved
              </button>

              <button
                onClick={() => deleteTicket(ticket._id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default TicketList;