
const express = require('express')
const app = express()
const path = require('path')
const router = express.Router()

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
]


/* EJS */

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))


/* ROUTE */

router.get('/', (req, res) => {
  res.render('index', { title: "Mini Messageboard", messages: messages })
})

router.get('/new', (req,res) => {
  res.render('form', { title: "New Message" })
})

router.post('/new', (req, res) => {
  console.log(req.body)
  const { messageText, messageUser } = req.body
  messages.push({ text: messageText, user: messageUser, added: new Date() });
  res.redirect('/')
})

router.get('/message/:index', (req,res) => {
  const index = Number(req.params.index)
  const message = messages[index]
  res.render('message', { title: "Message", message: message })
})

app.use('/', router);


/* LISTEN */

const PORT = 3000

app.listen(PORT, (error) => {
  if(error){
    console.log(error);
    throw error
  }
  console.log(`App running on the port: 3000`);
})
