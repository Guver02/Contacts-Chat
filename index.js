const config = require('./configuration/config')
const express = require('express')
const app = express()
const port = config.port
const routerApi = require('./routes/index')
const path = require('path')
const bodyParser = require('body-parser')
const SocketIO = require('socket.io')
const midd = require('./middlewares/middleware.handler')
const http = require('http')
const cors = require('cors');
const server = http.createServer(app)
const { models } = require('./db/connec')

var corsOptions = {
    origin: 'http://localhost:3701',
    optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

//middleaware not errors
app.use(cors(corsOptions));
//require('./utils/auth/index')
//const mainTask = require('./utils/tasks/notifications')
//mainTask.start()
app.use(express.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(express.static(path.join(__dirname, 'src/public')));

//middleware routes
routerApi(app)

//middleware errors
app.use(midd.logErrors)
app.use(midd.boomErrorHandler)
app.use(midd.errorHandler)

const io = SocketIO(server, {
    cors: {
        origin: 'http://localhost:3701',
        methods: ['GET', 'POST'],
        credentials: true,
    }
});


io.on('connection', async (socket) => {
    console.log('El socket es: ', socket.id)

    await models.sockets.update({
        socketid: socket.id
    }, {
        where: {
            userid: socket.handshake.auth.userId
        }
    })

    socket.on('sendMessage', async (mesagge) => {
        console.log('recibido en el server: ', mesagge)

        const socketSend = await models.sockets.findOne({
            where: {
                userid: mesagge.receiverid
            }
        })

        const sockets = await models.sockets.findAll({
            where: {
                userid: mesagge.receiverid,
            }
        });

        if (socketSend && sockets) {
            console.log('Sockets encontrados para receptor:', sockets.map(s => s.socketid));
            console.log('Enviando a socket ID:', socketSend.socketid);

            io.to(socketSend.socketid).emit('receiveMessage', mesagge)
        }

    })

    /*socket.on('refrescar', async(data)=>{
      const {origen, destino, todo, exclude} = data
      const tod = await models.todo.findByPk(todo)
      const resp = await tod.update({sectionid: destino})
      console.log('refrescar')
      console.log(exclude)
      socket.broadcast.emit('refrescar', data)
    })*/
})

server.listen(port, () => {
    console.log("conected in host:" + port + "/");
})
