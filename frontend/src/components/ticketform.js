import React, { useState } from "react";
import axios from "axios";
import "./form.css"

function TicketForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    createdBy: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tickets", form);
      alert("Ticket created");
      setForm({ title: "", description: "", priority: "", createdBy: "" });
      window.dispatchEvent(new Event("ticketCreated"));
    } catch (error) {
      alert("Error creating ticket");
      console.error(error);
    }
  };

  return (
    <div className="ticket-form">
      <h2>Ticket Tracker</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description:</label>
          <textarea
            name="description"
            id="description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="priority">Priority:</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label htmlFor="createdBy">Your name:</label>
          <input
            type="text"
            name="createdBy"
            id="createdBy"
            value={form.createdBy}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">
            Create Ticket
          </button>
        </div>
      </form>
    </div>
  );
}

export default TicketForm;
