const knex = require('knex')(require('./knexfile').development);
const bcrypt = require('bcrypt');

async function seed(){
  const sample = [];
  for(let i=1;i<=60;i++){
    sample.push({
      name: 'Employee ' + i,
      age: 20 + (i % 15),
      class: 'Class ' + ((i % 5)+1),
      subjects: ['Math','English','Science'].slice(0, (i%3)+1).join(', '),
      attendance: Math.floor(Math.random()*101),
      role: i%10===0 ? 'admin' : 'employee'
    });
  }
  await knex('employees').del();
  await knex('employees').insert(sample);
  await knex('users').del();
  const p1 = await bcrypt.hash('adminpass',10);
  const p2 = await bcrypt.hash('employeepass',10);
  await knex('users').insert([{username:'admin', password:p1, role:'admin'},{username:'employee', password:p2, role:'employee'}]);
  console.log('seeded');
  process.exit(0);
}
seed();
