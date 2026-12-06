#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const dir = path.join(__dirname, '.next');
console.log('Please run `npm run build && npm start` instead of this generated launcher.');
