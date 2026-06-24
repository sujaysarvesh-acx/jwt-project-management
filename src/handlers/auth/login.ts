import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "../../repositories/findUserByEmail";
import { generateToken } from "../../utils/jwt";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    if (event.body === null) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing request body",
        }),
      };
    }

    const body = JSON.parse(event.body);

    const user = await findUserByEmail(body.email);

    if (!user) {
      return {
        statusCode: 401,
        body: JSON.stringify({
          message: "Invalid credentials",
        }),
      };
    }

    const isPasswordValid = await bcrypt.compare(
      body.password,
      user.password
    );

    if (!isPasswordValid) {
      return {
        statusCode: 401,
        body: JSON.stringify({
          message: "Invalid credentials",
        }),
      };
    }

    const token = generateToken({
      employeeId: user.employeeId,
      email: user.email,
      role: user.role,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        token,
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Login failed",
      }),
    };
  }
};