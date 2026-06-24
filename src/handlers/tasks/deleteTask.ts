import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { authenticate } from "../../middleware/authMiddleware";
import { deleteTask } from "../../repositories/deleteTask";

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

    await deleteTask(taskCode);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Task deleted successfully",
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Delete failed",
        error,
      }),
    };
  }
};