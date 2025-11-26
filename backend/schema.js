const { gql } = require('apollo-server-express');

const typeDefs = gql`
  enum Role { admin employee }

  type Employee {
    id: ID!
    name: String!
    age: Int
    class: String
    subjects: String
    attendance: Int
    role: String
  }

  type PageInfo {
    total: Int
    page: Int
    pageSize: Int
  }

  type EmployeePage {
    items: [Employee]
    pageInfo: PageInfo
  }

  type Query {
    employees(page: Int, pageSize: Int, sortBy: String, sortDir: String, filterName: String): EmployeePage
    employee(id: ID!): Employee
    me: User
  }

  input EmployeeInput {
    name: String!
    age: Int
    class: String
    subjects: String
    attendance: Int
  }

  type Mutation {
    addEmployee(input: EmployeeInput!): Employee
    updateEmployee(id: ID!, input: EmployeeInput!): Employee
    deleteEmployee(id: ID!): Boolean
    login(username: String!, password: String!): String
  }

  type User {
    id: ID!
    username: String!
    role: String
  }
`;

module.exports = typeDefs;
