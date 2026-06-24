import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { authenticate } from "../../middleware/authMiddleware";
import { getTaskById } from "../../repositories/getTaskById";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    authenticate(event);

    const taskCode = event.pathParameters?.taskCode;

    if (!taskCode) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "taskCode is required",
        }),
      };
    }

    const task = await getTaskById(taskCode);

    if (!task) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: "Task not found",
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(task),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 401,
      body: JSON.stringify({
        message: "Unauthorized",
      }),
    };
  }
};