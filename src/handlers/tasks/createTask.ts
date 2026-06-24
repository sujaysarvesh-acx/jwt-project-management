import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { authorizeRoles } from "../../middleware/roleMiddleware";
import { createTask } from "../../repositories/taskRepository";
import { Task } from "../../models/Task";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const decoded = authorizeRoles(event, ["ADMIN", "MANAGER"]) as any;

    if (event.body === null) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing request body",
        }),
      };
    }

    const body = JSON.parse(event.body);

    const task: Task = {
      projectId: body.projectId,
      taskCode: body.taskCode,
      taskName: body.taskName,
      description: body.description,
      employeeId: decoded.employeeId,
    };

    await createTask(task);

    return {
      statusCode: 201,
      body: JSON.stringify({
        message: "Task created successfully",
      }),
    };
  } catch (error: any) {
    console.error(error);

    return {
      statusCode: 401,
      body: JSON.stringify({
        message: error.message || "Unauthorized",
      }),
    };
  }
};