import React from 'react';

const TaskStatus = ({ tickets, onComplete }) => {
    return (
        <div>
            <h3 className="text-xl font-semibold mb-2">Task status</h3>
            {tickets.length === 0 ? (
                <p className="text-gray-600">Select a ticket to add to Task Status</p>
            ) : (
                tickets.map((t) => (
                    <div
                        key={t.id}
                        className="border p-2 mb-2 flex justify-between items-center bg-white"
                    >
                        <span className="text-sm">{t.title}</span>
                        <button
                            onClick={() => onComplete(t)}
                            className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                        >
                            Complete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default TaskStatus;
