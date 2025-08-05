import mongoose from "mongoose";

export const connectMongo = () => {
  mongoose
    .connect(process.env.DATABASE_URL)
    .then(() => {
      console.log("connected to the MongoDB ");
    })
    .catch((err) => {
      console.log(err);
    });
};
