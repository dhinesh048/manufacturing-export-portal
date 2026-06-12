export const typeDefs = `#graphql
  type User {
    id: ID
    name: String
    email: String
    role: String
  }
  type AuthResponse {
    token: String
    user: User
  }
  type Query {
    hello: String
    me: User
  }
  type Mutation {
    register(name: String!, email: String!, password: String!, role: String!): AuthResponse
    login(email: String!, password: String!): AuthResponse
  }
`