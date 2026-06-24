import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";

const TABLE_NAME = "Tasks";

export const updateTask = async (
  taskCode: string,
  taskName: string,
  description: string
) => {
  const command = new UpdateCommand({
    TableName: TABLE_NAME,

    Key: {
      taskCode,
    },

    UpdateExpression:
      "SET #taskName = :taskName, #description = :description",

    ExpressionAttributeNames: {
      "#taskName": "taskName",
      "#description": "description",
    },

    ExpressionAttributeValues: {
      ":taskName": taskName,
      ":description": description,
    },

    ReturnValues: "ALL_NEW",
  });

  const response = await dynamoDb.send(command);

  return response.Attributes;
};