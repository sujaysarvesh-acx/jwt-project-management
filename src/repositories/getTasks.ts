import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";

const TABLE_NAME = "Tasks";

export const getTasks = async () => {
  const command = new ScanCommand({
    TableName: TABLE_NAME,
  });

  const response = await dynamoDb.send(command);

  return response.Items || [];
};