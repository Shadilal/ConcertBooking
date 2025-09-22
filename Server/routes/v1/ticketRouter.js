const { bookTicket, cancelTicket } = require('../../Controlers/ticketControler')
const auth = require('../../middleware/isUser')

const TicketRouter = require('express').Router()

TicketRouter.post('/bookTickets/:id',auth,bookTicket)
TicketRouter.delete("/delete/ticket",cancelTicket)

module.exports = {
    TicketRouter
}