import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";
import { Task } from "../models/Task";

const TABLE_NAME = "Tasks";

export const createTask = async (task: Task) => {
  const command = new PutCommand({
    TableName: TABLE_NAME,
    Item: task,
  });

  await dynamoDb.send(command);
};