import React from 'react';

const priorityColor = (level) => {
    switch (level.toLowerCase()) {
        case 'high':
            return 'bg-red-200 text-red-800';
        case 'medium':
            return 'bg-yellow-200 text-yellow-800';
        case 'low':
        default:
            return 'bg-green-200 text-green-800';
    }
};

const statusColor = (status) => {
    switch (status) {
        case 'open':
            return 'bg-green-100 text-green-800';
        case 'in-progress':
            return 'bg-orange-100 text-orange-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const TicketCard = ({ ticket, onClick }) => {
    const dateStr = new Date(ticket.createdAt).toLocaleDateString();
    return (
        <div
            onClick={onClick}
            className="border rounded p-4 hover:shadow cursor-pointer bg-white"
        >
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold">#{1000 + ticket.id}</span>
                <span className={`text-xs px-2 py-1 rounded ${statusColor(ticket.status)}`}>
                    {ticket.status === 'in-progress'
                        ? 'In Progress'
                        : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </span>
            </div>
            <h4 className="font-bold text-lg mb-1">{ticket.title}</h4>
            <p className="text-sm mb-1">{ticket.description}</p>
            <div className="flex justify-between text-xs text-gray-600">
                <span>Customer: {ticket.customer}</span>
                <span>{dateStr}</span>
            </div>
            <div className="mt-2 flex justify-between items-center">
                <span className={`text-xs px-2 py-1 rounded ${priorityColor(ticket.priority)}`}> {ticket.priority} Priority</span>
            </div>
        </div>
    );
};

export default TicketCard;
