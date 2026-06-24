import React from "react";
import "./App.css";
import TicketForm from "./components/ticketform";
import TicketList from "./components/ticketlist";

function App() {
  return (
    <div className="App">
    
      <marquee className="tilted-title" direction="left" scrollamount="20">
      Ticket Management System !!!!!!         Ticket Management System !!!!!!    
       Ticket Management System !!!!!!         Ticket Management System !!!!!!   
        Ticket Management System !!!!!!         Ticket Management System !!!!!!   
         Ticket Management System !!!!!!         Ticket Management System !!!!!!   
          Ticket Management System !!!!!!         Ticket Management System !!!!!!   
           Ticket Management System !!!!!!         Ticket Management System !!!!!!   
            Ticket Management System !!!!!!         Ticket Management System !!!!!!   
             Ticket Management System !!!!!!         Ticket Management System !!!!!!   
              Ticket Management System !!!!!!         Ticket Management System !!!!!!   
               Ticket Management System !!!!!!         Ticket Management System !!!!!!   
                Ticket Management System !!!!!!         Ticket Management System !!!!!!   
                 Ticket Management System !!!!!!         Ticket Management System !!!!!!   
                  Ticket Management System !!!!!!         Ticket Management System !!!!!!   
                   Ticket Management System !!!!!!         Ticket Management System !!!!!!   
                    Ticket Management System !!!!!!         Ticket Management System !!!!!!       
      </marquee>

      <div className="content-container">
      
        <div className="left-panel">
          <TicketForm />
        </div>

      
      
        <div className="right-panel">
          <TicketList />
        </div>
      </div>
    </div>
  );
}

export default App;
