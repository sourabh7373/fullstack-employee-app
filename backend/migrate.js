const knex = require('knex')(require('./knexfile').development);

async function migrate(){
  await knex.schema.hasTable('employees').then(async (exists)=>{
    if(!exists){
      await knex.schema.createTable('employees', table=>{
        table.increments('id').primary();
        table.string('name');
        table.integer('age');
        table.string('class');
        table.string('subjects');
        table.integer('attendance');
        table.string('role').defaultTo('employee');
      });
      console.log('created employees');
    }
  });
  await knex.schema.hasTable('users').then(async (exists)=>{
    if(!exists){
      await knex.schema.createTable('users', table=>{
        table.increments('id').primary();
        table.string('username').unique();
        table.string('password');
        table.string('role');
      });
      console.log('created users');
    }
  });
  process.exit(0);
}
migrate();
