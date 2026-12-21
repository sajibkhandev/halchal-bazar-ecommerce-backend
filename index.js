const dns= require('dns');
dns.setServers(["8.8.8.8","1.1.1.1"]);

require('dotenv').config()
const express = require('express');
const cors = require('cors');
const mongodbConfig = require('./dbConfig/mongodbConfig');
const  route = require('./route');
const app = express()
const port = 5000


mongodbConfig()

app.use(express.json())
app.use(cors())
app.use(route)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})