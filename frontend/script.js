const BASE_URL = "https://support-crm-yo8j.onrender.com"

// ---------------- DARK MODE ----------------

function toggleTheme() {

    document.body.classList.toggle("dark-mode")

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light"
    )
}

window.onload = function () {

    const savedTheme = localStorage.getItem("theme")

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode")
    }

    loadPage()
}

// ---------------- PAGE ROUTING ----------------

function loadPage() {

    const path = window.location.pathname

    if (path.includes("index.html") || path === "/") {
        fetchTickets()
    }

    if (path.includes("create-ticket.html")) {
        createTicket()
    }

    if (path.includes("ticket-detail.html")) {
        fetchTicketDetails()
    }

    if (path.includes("update-ticket.html")) {
        updateTicket()
    }
}

// ---------------- FETCH ALL TICKETS ----------------

async function fetchTickets() {

    const search = document.getElementById("search").value

    const status = document.getElementById("status-filter").value

    let url = `${BASE_URL}/tickets?`

    if (search) {
        url += `search=${search}&`
    }

    if (status) {
        url += `status=${status}`
    }

    const response = await fetch(url)

    const tickets = await response.json()

    const ticketList = document.getElementById("ticket-list")

    ticketList.innerHTML = ""

    tickets.forEach(ticket => {

        ticketList.innerHTML += `
        
        
        <tr>

            <td class="${ticket.status === 'Open'
    ? 'status-open'
    : 'status-closed'}">

    ${ticket.status}

</td>

            <td>${ticket.customer_name}</td>

            <td>${ticket.customer_email}</td>

            <td>${ticket.subject}</td>

            <td>${ticket.status}</td>

            

            <td>
                <a href="ticket-detail.html?id=${ticket.id}">
                    <button>View</button>
                </a>
            </td>

            <td>
    ${new Date(ticket.created_at).toLocaleString()}
</td>

        </tr>
        `
    })
}

// ---------------- SEARCH + FILTER ----------------

if (document.getElementById("search")) {

    document.getElementById("search")
        .addEventListener("input", fetchTickets)

    document.getElementById("status-filter")
        .addEventListener("change", fetchTickets)
}

// ---------------- CREATE TICKET ----------------

function createTicket() {

    const form = document.getElementById("ticket-form")

    form.addEventListener("submit", async function (event) {

        event.preventDefault()

        const ticketData = {

            customer_name:
                document.getElementById("customer_name").value,

            customer_email:
                document.getElementById("customer_email").value,

            subject:
                document.getElementById("subject").value,

            description:
                document.getElementById("description").value
        }

        const response = await fetch(`${BASE_URL}/tickets`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(ticketData)
        })

        const result = await response.json()

        alert(result.message)

        window.location.href = "index.html"
    })
}

// ---------------- GET URL PARAM ----------------

function getTicketId() {

    const params = new URLSearchParams(window.location.search)

    return params.get("id")
}

// ---------------- FETCH TICKET DETAILS ----------------

async function fetchTicketDetails() {

    const ticketId = getTicketId()

    const response = await fetch(
        `${BASE_URL}/tickets/${ticketId}`
    )

    const ticket = await response.json()

    const ticketDetails =
        document.getElementById("ticket-details")

ticketDetails.innerHTML = `

    <div class="card">

        <h2>${ticket.subject}</h2>

        <p>
            <strong>Ticket ID:</strong>
            ${ticket.ticket_id}
        </p>

        <p>
            <strong>Name:</strong>
            ${ticket.customer_name}
        </p>

        <p>
            <strong>Email:</strong>
            ${ticket.customer_email}
        </p>

        <p>
            <strong>Description:</strong>
            ${ticket.description}
        </p>

        <p>
            <strong>Status:</strong>
            ${ticket.status}
        </p>

        <p>
            <strong>Created At:</strong>
            ${new Date(ticket.created_at).toLocaleString()}
        </p>

    </div>
`

    document.getElementById("update-link")
        .href = `update-ticket.html?id=${ticket.id}`
}

// ---------------- UPDATE TICKET ----------------

function updateTicket() {

    const form = document.getElementById("update-form")

    form.addEventListener("submit", async function (event) {

        event.preventDefault()

        const ticketId = getTicketId()

        const status =
            document.getElementById("status").value

        const response = await fetch(
            `${BASE_URL}/tickets/${ticketId}`,
            {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: status
                })
            }
        )

        const result = await response.json()

        alert(result.message)

        window.location.href =
            `ticket-detail.html?id=${ticketId}`
    })
}