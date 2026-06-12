import { ApolloServer } from "@apollo/server";
import { typeDefs } from "@/graphql/schema";
import { resolvers } from "@/graphql/resolvers";
import { NextRequest, NextResponse } from "next/server";

const server = new ApolloServer({ typeDefs, resolvers });
await server.start();

export async function POST(req: NextRequest) {
  const body = await req.json();
  const response = await server.executeOperation(
    { query: body.query, variables: body.variables },
    { contextValue: { userId: req.headers.get("authorization")?.replace("Bearer ", "") } }
  );
  return NextResponse.json(
    "singleResult" in response.body ? response.body.singleResult : { errors: [{ message: "Unexpected response" }] }
  );
}

export async function GET() {
  return NextResponse.json({ message: "GraphQL endpoint. Use POST." });
}
