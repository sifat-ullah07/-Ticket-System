
// sample data matching screenshot
const tickets = [
    { id: 1001, title: "Login Issues - Can't Access Account", desc: 'Customer is unable to log in to their account.', customer: 'John Smith', date: '11/5/2024', priority: 'High', status: 'open' },
    { id: 1002, title: 'Payment Failed - Card Declined', desc: 'Customer attempted to pay using Visa ending 1234 but the payment keeps failing despite sufficient balance.', customer: 'Sarah Johnson', date: '11/5/2024', priority: 'High', status: 'open' },
    { id: 1003, title: 'Unable to Download Invoice', desc: 'Customer cannot download their January invoice from the billing section. The download button is unresponsive.', customer: 'Michael Brown', date: '11/7/2024', priority: 'Medium', status: 'in-progress' },
    { id: 1004, title: 'Incorrect Billing Address', desc: 'Customer billing address shows a different city. They updated but it still displays the old one.', customer: 'Emily Davis', date: '11/8/2024', priority: 'Low', status: 'open' },
    { id: 1005, title: 'App Crash on Launch', desc: 'Customer reports that the mobile app crashes immediately upon opening on Android 13.', customer: 'David Wilson', date: '11/9/2024', priority: 'High', status: 'open' },
    { id: 1006, title: 'Refund Not Processed', desc: 'Customer requested a refund two weeks ago but has not received the amount yet.', customer: 'Sophia Taylor', date: '11/20/2024', priority: 'Medium', status: 'in-progress' },
    { id: 1007, title: 'Two-Factor Authentication Issue', desc: 'Customer is not receiving 2FA codes on their registered phone number.', customer: 'James Anderson', date: '12/1/2024', priority: 'High', status: 'open' },
    { id: 1008, title: 'Unable to Update Profile Picture', desc: 'Customer tries to upload a new profile picture but gets "Upload failed" error.', customer: 'Olivia Martinez', date: '12/2/2024', priority: 'Low', status: 'open' },
    { id: 1009, title: 'Subscription Auto-Renewal', desc: 'Customer wants to disable auto-renewal for their subscription but the toggle is disabled.', customer: 'Liam Thomas', date: '12/3/2024', priority: 'Medium', status: 'in-progress' },
    { id: 1010, title: 'Missing Order Confirmation Email', desc: 'Customer placed an order but didn’t receive a confirmation email even though payment succeeded.', customer: 'Isabella Garcia', date: '12/4/2024', priority: 'Medium', status: 'open' },
];

const bannerIn = document.querySelector('p.text-4xl.font-bold');
const bannerResolvedArr = document.querySelectorAll('p.text-4xl.font-bold')[1];
const inProgressList = document.getElementById('inProgressList');
const resolvedList = document.getElementById('resolvedList');
const ticketGrid = document.getElementById('ticketGrid');

function renderTickets() {
    ticketGrid.innerHTML = '';
    tickets.forEach(t => {
        const card = document.createElement('div');
        card.className = 'border rounded p-4 bg-white shadow cursor-pointer';
        card.innerHTML = `
          <div class="flex justify-between items-center mb-2">
            <span class="text-sm font-semibold">#${t.id}</span>
            <span class="text-xs px-2 py-1 rounded ${t.status === 'in-progress' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}">${t.status === 'in-progress' ? 'In-Progress' : 'Open'}</span>
          </div>
          <h4 class="font-bold text-lg mb-1">${t.title}</h4>
          <p class="text-sm mb-1">${t.desc}</p>
          <div class="flex justify-between text-xs text-gray-600">
            <span>${t.customer}</span>
            <span>${t.date}</span>
          </div>
          <div class="mt-2 flex justify-between items-center">
            <span class="text-xs px-2 py-1 rounded ${t.priority === 'High' ? 'bg-red-200 text-red-800' : t.priority === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}">${t.priority} Priority</span>
          </div>
        `;
        card.addEventListener('click', () => addToProgress(t));
        ticketGrid.appendChild(card);
    });
    updateBanner();
}

function addToProgress(ticket) {
    if (ticket.status === 'open') {
        ticket.status = 'in-progress';
        renderTickets();
        renderLists();
    }
}

function completeTicket(ticket) {
    ticket.status = 'resolved';
    renderLists();
}

function renderLists() {
    inProgressList.innerHTML = '';
    resolvedList.innerHTML = '';
    tickets.forEach(t => {
        if (t.status === 'in-progress') {
            const div = document.createElement('div');
            div.className = 'border p-2 mb-2 flex justify-between items-center bg-white';
            div.innerHTML = `<span class="text-sm">${t.title}</span><button class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">Complete</button>`;
            div.querySelector('button').addEventListener('click', () => { completeTicket(t); renderTickets(); });
            inProgressList.appendChild(div);
        } else if (t.status === 'resolved') {
            const div = document.createElement('div');
            div.className = 'border p-2 mb-2 bg-white';
            div.textContent = t.title;
            resolvedList.appendChild(div);
        }
    });
    updateBanner();
}

function updateBanner() {
    const inCount = tickets.filter(t => t.status === 'in-progress').length;
    const resCount = tickets.filter(t => t.status === 'resolved').length;
    document.querySelectorAll('p.text-4xl.font-bold')[0].textContent = inCount;
    document.querySelectorAll('p.text-4xl.font-bold')[1].textContent = resCount;
}

renderTickets();
renderLists();

