import { APIGatewayProxyEvent } from "aws-lambda";
import { verifyToken } from "../utils/jwt";

export const authenticate = (
  event: APIGatewayProxyEvent
) => {
  const authHeader =
    event.headers.Authorization ||
    event.headers.authorization;

  if (!authHeader) {
    throw new Error("Missing authorization header");
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    throw new Error("Invalid token");
  }

  return verifyToken(token);
};