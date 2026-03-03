import React, { useState } from 'react';
import ticketsData from './data/tickets';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import TicketCard from './components/TicketCard';
import TaskStatus from './components/TaskStatus';
import Footer from './components/Footer';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [tickets, setTickets] = useState(ticketsData);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  const addToProgress = (ticket) => {
    setInProgress((prev) => [...prev, ticket]);
    setTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    toast.info(`"${ticket.title}" added to In Progress`);
  };

  const completeTicket = (ticket) => {
    setInProgress((prev) => prev.filter((t) => t.id !== ticket.id));
    setResolved((prev) => [...prev, ticket]);
    toast.success(`"${ticket.title}" marked as resolved`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Banner inProgressCount={inProgress.length} resolvedCount={resolved.length} />
      <main className="flex flex-col md:flex-row flex-1 p-6 gap-6">
        <section className="md:w-2/3 bg-gray-100 p-4 rounded grid grid-cols-1 md:grid-cols-2 gap-4">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onClick={() => addToProgress(ticket)}
            />
          ))}
        </section>
        <aside className="md:w-1/3 space-y-6 bg-gray-50 p-4 rounded">
          <TaskStatus tickets={inProgress} onComplete={completeTicket} />
          {resolved.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Resolved Tickets</h3>
              {resolved.map((t) => (
                <div key={t.id} className="border p-2 mb-2 bg-white">
                  {t.title}
                </div>
              ))}
            </div>
          )}
        </aside>
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
