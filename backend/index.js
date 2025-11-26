const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const knexCfg = require('./knexfile').development;
const knex = require('knex')(knexCfg);
const jwt = require('jsonwebtoken');
const cors = require('cors');

const SECRET = process.env.JWT_SECRET || 'devsecret';

async function start(){
  const app = express();
  app.use(cors());
  app.use(express.json());

  // simple auth middleware to attach user if token present
  app.use(async (req,res,next)=>{
    const auth = req.headers.authorization || '';
    if(auth.startsWith('Bearer ')){
      const token = auth.slice(7);
      try{
        const payload = jwt.verify(token, SECRET);
        req.user = payload;
      }catch(e){}
    }
    next();
  });

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({req})=>{
      return { knex: require('knex')(knexCfg), user: req.user, SECRET };
    }
  });

  await server.start();
  server.applyMiddleware({app, path:'/graphql'});

  const port = process.env.PORT || 4000;
  app.listen(port, ()=> console.log('Server started on', port));
}

start();
