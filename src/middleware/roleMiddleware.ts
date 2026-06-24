import { APIGatewayProxyEvent } from "aws-lambda";
import jwt from "jsonwebtoken";

const JWT_SECRET = "my-secret-key";

export const authorizeRoles = (
  event: APIGatewayProxyEvent,
  allowedRoles: string[]
) => {
  const authHeader =
    event.headers.Authorization || event.headers.authorization;

  if (!authHeader) {
    throw new Error("Unauthorized");
  }

  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token, JWT_SECRET) as {
    employeeId: string;
    role: string;
  };

  if (!allowedRoles.includes(decoded.role)) {
    throw new Error("Access denied");
  }

  return decoded;
};