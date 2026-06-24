import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";

const TABLE_NAME = "Tasks";

export const getTaskById = async (taskCode: string) => {
  const command = new GetCommand({
    TableName: TABLE_NAME,
    Key: {
      taskCode,
    },
  });

  const response = await dynamoDb.send(command);

  return response.Item;
};