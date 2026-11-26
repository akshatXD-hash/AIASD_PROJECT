import mongoose from "mongoose";

export async function connectDb() {
  await mongoose.connect(process.env.DATABASE_URL);
  const hello = await mongoose.connection.db.admin().command({ hello: 1 });
  if (!hello.setName && hello.msg !== "isdbgrid")
    throw new Error("MongoDB replica set or sharded cluster required.");
  await Promise.all(
    Object.values(mongoose.models).map((model) => model.createIndexes()),
  );
}
