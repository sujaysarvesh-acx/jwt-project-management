import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { authenticate } from "../../middleware/authMiddleware";
import { updateTask } from "../../repositories/updateTask";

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

    if (event.body === null) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing request body",
        }),
      };
    }

    const body = JSON.parse(event.body);

    console.log(body);

    const updatedTask = await updateTask(
      taskCode,
      body.taskName || "",
      body.description || ""
    );

    return {
      statusCode: 200,
      body: JSON.stringify(updatedTask),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Update failed",
        error,
      }),
    };
  }
};