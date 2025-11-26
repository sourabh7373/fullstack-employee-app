const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = {
  Query: {
    employees: async (_, args, ctx) => {
      const knex = ctx.knex;
      const page = Math.max(1, args.page || 1);
      const pageSize = Math.min(100, args.pageSize || 10);
      let q = knex('employees');
      if(args.filterName){
        q = q.where('name','like', '%' + args.filterName + '%');
      }
      if(args.sortBy){
        q = q.orderBy(args.sortBy, args.sortDir === 'DESC' ? 'desc' : 'asc');
      } else {
        q = q.orderBy('id','asc');
      }
      const totalObj = await q.clone().count({count:'id'}).first();
      const total = totalObj.count || totalObj['count(`id`)'] || 0;
      const items = await q.clone().offset((page-1)*pageSize).limit(pageSize).select();
      return { items, pageInfo: { total: Number(total), page, pageSize } };
    },
    employee: async (_, {id}, ctx) => {
      const knex = ctx.knex;
      return knex('employees').where({id}).first();
    },
    me: async (_,__, ctx) => {
      if(!ctx.user) return null;
      const knex = ctx.knex;
      return knex('users').where({id: ctx.user.id}).first();
    }
  },
  Mutation: {
    addEmployee: async (_, {input}, ctx) => {
      if(!ctx.user || ctx.user.role !== 'admin') throw new Error('Unauthorized');
      const knex = ctx.knex;
      const [id] = await knex('employees').insert(input);
      return knex('employees').where({id}).first();
    },
    updateEmployee: async (_, {id, input}, ctx) => {
      if(!ctx.user) throw new Error('Unauthorized');
      // employees can update their own if role employee and id matches? simplified: only admin
      if(ctx.user.role !== 'admin') throw new Error('Forbidden');
      const knex = ctx.knex;
      await knex('employees').where({id}).update(input);
      return knex('employees').where({id}).first();
    },
    deleteEmployee: async (_, {id}, ctx) => {
      if(!ctx.user || ctx.user.role !== 'admin') throw new Error('Unauthorized');
      const knex = ctx.knex;
      await knex('employees').where({id}).del();
      return true;
    },
    login: async (_, {username, password}, ctx) => {
      const knex = ctx.knex;
      const user = await knex('users').where({username}).first();
      if(!user) throw new Error('Invalid');
      const ok = await bcrypt.compare(password, user.password);
      if(!ok) throw new Error('Invalid');
      const token = jwt.sign({id: user.id, username: user.username, role: user.role}, ctx.SECRET || 'devsecret', {expiresIn:'8h'});
      return token;
    }
  }
};
