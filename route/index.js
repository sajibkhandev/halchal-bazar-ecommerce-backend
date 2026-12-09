const express = require('express')
const _ = express.Router()
const Authentication = require('./api/index')
const Api = process.env.SECURE_API

_.use(Api,Authentication)

module.exports=_