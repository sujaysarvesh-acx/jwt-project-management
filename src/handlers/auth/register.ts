import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import bcrypt from "bcryptjs";
import { createUser } from "../../repositories/userRepository";
import { User } from "../../models/User";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    if(event.body === null) {
      return {
        statusCode: 400, 
        body: JSON.stringify({ message: "Bad Request: missing request body"})
      }
    }
    const body = JSON.parse(event.body);

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user: User = {
      employeeId: body.employeeId,
      email: body.email,
      password: hashedPassword,
      firstName: body.firstName,
      lastName: body.lastName,
      role: body.role,
    };

     await createUser(user);

    return {
      statusCode: 201,
      body: JSON.stringify({
        message: "User registered successfully",
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Registration failed",
        error,
      }),
    };
  }
};